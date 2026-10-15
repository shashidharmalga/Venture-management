import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const authPayload = authenticateRequest(request);
  if (!authPayload) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // The JWT token already contains verified userId, username, and role
  // Returning directly avoids a remote DB roundtrip on every screen transition
  return NextResponse.json(
    {
      user: {
        id: authPayload.userId,
        username: authPayload.username,
        role: authPayload.role,
      },
    },
    {
      headers: {
        'Cache-Control': 'private, max-age=120, stale-while-revalidate=300',
      },
    }
  );
}
