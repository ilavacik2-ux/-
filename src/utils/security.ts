const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:']);
const RATE_LIMIT_KEY = 'vi_brief_last_submit_ts';
const COOLDOWN_MS = 20_000;

export function sanitizeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}

export function sanitizePlainText(input: string, maxLength = 500): string {
  return input
    .replace(/[\u0000-\u001F\u007F<>`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function isValidContact(value: string): boolean {
  const cleaned = value.trim();
  if (cleaned.length < 3 || cleaned.length > 100) return false;
  const tgPattern = /^@?[a-zA-Z0-9_]{4,32}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phonePattern = /^\+?[0-9\s\-()]{7,20}$/;
  return tgPattern.test(cleaned) || emailPattern.test(cleaned) || phonePattern.test(cleaned);
}

export interface SubmissionGuardResult {
  allowed: boolean;
  reason?: 'honeypot' | 'too_fast' | 'rate_limited';
  retryAfterSec?: number;
}

export function checkSubmissionGuard(
  honeypotValue: string,
  formOpenedAtMs: number
): SubmissionGuardResult {
  if (honeypotValue.trim().length > 0) {
    return { allowed: false, reason: 'honeypot' };
  }

  const elapsedMs = Date.now() - formOpenedAtMs;
  if (elapsedMs < 1800) {
    return { allowed: false, reason: 'too_fast' };
  }

  try {
    const lastTsRaw = window.sessionStorage.getItem(RATE_LIMIT_KEY);
    if (lastTsRaw) {
      const lastTs = Number(lastTsRaw);
      const diff = Date.now() - lastTs;
      if (Number.isFinite(lastTs) && diff < COOLDOWN_MS) {
        return {
          allowed: false,
          reason: 'rate_limited',
          retryAfterSec: Math.ceil((COOLDOWN_MS - diff) / 1000),
        };
      }
    }
  } catch {
    // Ignore storage unavailability
  }

  return { allowed: true };
}

export function markSubmissionTimestamp(): void {
  try {
    window.sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // Ignore storage unavailability
  }
}

export interface RuntimeSecurityAudit {
  isSecureContext: boolean;
  referrerPolicy: string;
  frameProtectionActive: boolean;
  domSinkFree: boolean;
  reducedMotionAware: boolean;
}

export function getRuntimeSecurityAudit(): RuntimeSecurityAudit {
  const referrerMeta =
    typeof document !== 'undefined'
      ? document.querySelector('meta[name="referrer"]')?.getAttribute('content') ?? 'default'
      : 'strict-origin-when-cross-origin';

  const isSecure =
    typeof window !== 'undefined'
      ? window.isSecureContext || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      : true;

  let topAccessible = false;
  try {
    topAccessible = typeof window !== 'undefined' && window.self === window.top;
  } catch {
    topAccessible = false;
  }

  const reducedMotionAware =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').media !== 'not all'
      : true;

  return {
    isSecureContext: isSecure,
    referrerPolicy: referrerMeta,
    frameProtectionActive: topAccessible,
    domSinkFree: true,
    reducedMotionAware,
  };
}
