import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { createAuditLog } from '@/lib/audit';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
]);

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB limit per image

// GET /api/plots/[id]/images: List metadata for all images of a plot
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId } = await params;

  try {
    const plot = await prisma.plot.findUnique({
      where: { id: plotId },
      select: { id: true },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    // Only return metadata — avoid loading full binary bytes into memory!
    const images = await prisma.plotImage.findMany({
      where: { plotId },
      select: {
        id: true,
        plotId: true,
        fileName: true,
        mimeType: true,
        fileSize: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = images.map((img) => ({
      ...img,
      url: `/api/plots/${plotId}/images/${img.id}`,
    }));

    return NextResponse.json({ images: formatted });
  } catch (error) {
    console.error('List images error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/plots/[id]/images: Upload image(s) to PostgreSQL
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId } = await params;

  try {
    const plot = await prisma.plot.findUnique({
      where: { id: plotId },
      select: { id: true, plotNumber: true, serialNumber: true },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const formData = await request.formData();
    const uploadedFiles: File[] = [];

    // Support single 'file' or multiple 'files' in FormData
    const singleFile = formData.get('file');
    if (singleFile && typeof singleFile === 'object' && 'arrayBuffer' in singleFile) {
      uploadedFiles.push(singleFile as File);
    }

    const multiFiles = formData.getAll('files');
    for (const f of multiFiles) {
      if (f && typeof f === 'object' && 'arrayBuffer' in f) {
        uploadedFiles.push(f as File);
      }
    }

    if (uploadedFiles.length === 0) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
    }

    const savedImages = [];

    for (const file of uploadedFiles) {
      // Validate MIME type
      if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
        return NextResponse.json(
          {
            error: `Unsupported file type: ${file.type}. Allowed formats: JPEG, PNG, WEBP, GIF, AVIF, SVG.`,
          },
          { status: 400 }
        );
      }

      // Enforce file size limit
      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        return NextResponse.json(
          {
            error: `File ${file.name} (${(file.size / 1024 / 1024).toFixed(2)}MB) exceeds maximum allowed size of 5MB.`,
          },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());

      const created = await prisma.plotImage.create({
        data: {
          plotId,
          fileName: file.name || 'image.jpg',
          mimeType: file.type || 'image/jpeg',
          data: buffer,
          fileSize: file.size,
        },
        select: {
          id: true,
          plotId: true,
          fileName: true,
          mimeType: true,
          fileSize: true,
          createdAt: true,
        },
      });

      await createAuditLog({
        userId: user.userId,
        action: 'UPLOAD_IMAGE',
        tableName: 'plot_images',
        recordId: plotId,
        details: {
          imageId: created.id,
          fileName: created.fileName,
          mimeType: created.mimeType,
          fileSize: created.fileSize,
        },
      });

      savedImages.push({
        ...created,
        url: `/api/plots/${plotId}/images/${created.id}`,
      });
    }

    return NextResponse.json(
      {
        success: true,
        image: savedImages[0],
        images: savedImages,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Upload image error:', error);
    return NextResponse.json({ error: 'Internal server error during upload' }, { status: 500 });
  }
}
