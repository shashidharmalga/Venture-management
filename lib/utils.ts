import { NextRequest } from 'next/server';
import { verifyToken, JWTPayload } from './auth';

export function getTokenFromRequest(request: NextRequest): string | null {
  // Check cookie first
  const cookieToken = request.cookies.get('auth_token')?.value;
  if (cookieToken) return cookieToken;

  // Then Authorization header
  const authHeader = request.headers.get('Authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  return null;
}

export function authenticateRequest(request: NextRequest): JWTPayload | null {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  return verifyToken(token);
}

export function requireAdmin(payload: JWTPayload | null): boolean {
  return payload?.role === 'ADMIN';
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return '—';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatCurrency(amount: number | string | null | undefined): string {
  if (!amount && amount !== 0) return '—';
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(num);
}

export function extractPlotNumber(serialNumber: string): string {
  // Extract numeric part from serial like "NM-RP-584-"
  const match = serialNumber.match(/\d+/);
  return match ? match[0] : serialNumber;
}

export function getStatusColor(status: string | null | undefined): string {
  if (!status) return 'bg-gray-100 text-gray-600';
  const s = status.toLowerCase();
  if (s.includes('encroach') || s.includes('reject') || s.includes('collapse') || s.includes('damage')) return 'bg-red-100 text-red-700';
  if (s.includes('pending') || s.includes('not')) return 'bg-yellow-100 text-yellow-700';
  if (s.includes('clear') || s.includes('safe') || s.includes('paid') || s.includes('approved')) return 'bg-green-100 text-green-700';
  if (s.includes('vacant') || s.includes('applied') || s.includes('fenced')) return 'bg-blue-100 text-blue-700';
  if (s.includes('cut') || s.includes('dispute')) return 'bg-orange-100 text-orange-700';
  return 'bg-gray-100 text-gray-600';
}
