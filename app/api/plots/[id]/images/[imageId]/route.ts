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

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB limit

// GET /api/plots/[id]/images/[imageId]: Stream/serve binary image with MIME type and cache headers
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; imageId: string }> }
) {
  const { id: plotId, imageId } = await params;

  try {
    // Check if user is authenticated (supports cookie auth from <img> tags)
    const user = authenticateRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const image = await prisma.plotImage.findFirst({
      where: {
        id: imageId,
        plotId,
      },
      select: {
        data: true,
        mimeType: true,
        fileName: true,
        fileSize: true,
        createdAt: true,
      },
    });

    if (!image) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    // Stream binary buffer to browser with appropriate cache and MIME headers
    return new NextResponse(image.data, {
      status: 200,
      headers: {
        'Content-Type': image.mimeType,
        'Content-Length': String(image.fileSize || image.data.length),
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        'Content-Disposition': `inline; filename="${encodeURIComponent(image.fileName)}"`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Image retrieval error:', error);
    return NextResponse.json({ error: 'Internal server error retrieving image' }, { status: 500 });
  }
}

// DELETE /api/plots/[id]/images/[imageId]: Remove image from PostgreSQL
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; imageId: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId, imageId } = await params;

  try {
    const existing = await prisma.plotImage.findFirst({
      where: { id: imageId, plotId },
      select: { id: true, fileName: true, mimeType: true, fileSize: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    await prisma.plotImage.delete({
      where: { id: imageId },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'DELETE_IMAGE',
      tableName: 'plot_images',
      recordId: plotId,
      details: {
        imageId,
        fileName: existing.fileName,
        fileSize: existing.fileSize,
      },
    });

    return NextResponse.json({ success: true, message: 'Image deleted' });
  } catch (error) {
    console.error('Image delete error:', error);
    return NextResponse.json({ error: 'Internal server error deleting image' }, { status: 500 });
  }
}

// PUT /api/plots/[id]/images/[imageId]: Replace existing image
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; imageId: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId, imageId } = await params;

  try {
    const existing = await prisma.plotImage.findFirst({
      where: { id: imageId, plotId },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file || typeof file !== 'object' || !('arrayBuffer' in file)) {
      return NextResponse.json({ error: 'No replacement file provided' }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
      return NextResponse.json({ error: `Invalid image type: ${file.type}` }, { status: 400 });
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `File exceeds maximum allowed size of 5MB.` },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const updated = await prisma.plotImage.update({
      where: { id: imageId },
      data: {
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
      action: 'REPLACE_IMAGE',
      tableName: 'plot_images',
      recordId: plotId,
      details: {
        imageId,
        fileName: updated.fileName,
        fileSize: updated.fileSize,
      },
    });

    return NextResponse.json({
      success: true,
      image: {
        ...updated,
        url: `/api/plots/${plotId}/images/${updated.id}`,
      },
    });
  } catch (error) {
    console.error('Image replace error:', error);
    return NextResponse.json({ error: 'Internal server error replacing image' }, { status: 500 });
  }
}
