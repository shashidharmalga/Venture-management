import { prisma } from './prisma';
import { Prisma } from '../generated/prisma';

export interface AuditLogParams {
  userId?: string | null;
  action: string;
  tableName: string;
  recordId: string;
  details?: Record<string, unknown> | null;
}

export async function createAuditLog({
  userId,
  action,
  tableName,
  recordId,
  details,
}: AuditLogParams): Promise<void> {
  try {
    // Sanitize details to never include sensitive fields
    const safeDetails: Record<string, unknown> = details ? { ...details } : {};
    delete safeDetails.password;
    delete safeDetails.passwordHash;
    delete safeDetails.data; // never log raw image bytes
    delete safeDetails.buffer;

    await prisma.auditLog.create({
      data: {
        userId: userId || null,
        action,
        tableName,
        recordId,
        details: safeDetails as Prisma.InputJsonValue,
      },
    });
  } catch (err) {
    // Audit log failures should not block the main transaction
    console.error('Audit logging error:', err);
  }
}
