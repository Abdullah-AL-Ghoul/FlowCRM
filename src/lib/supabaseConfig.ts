export type SupabaseConfigIssue =
  | 'missing_url'
  | 'missing_key'
  | 'placeholder_url'
  | 'placeholder_key'
  | 'invalid_url'
  | 'insecure_url'
  | 'unsupported_url_shape';

export type SupabaseConfigValidation =
  | { isValid: true; url: string; publishableKey: string; issue: null }
  | { isValid: false; issue: SupabaseConfigIssue };

interface ValidationOptions {
  allowLocalHttp?: boolean;
}

/**
 * Validate the public Supabase browser configuration before SDK initialization.
 * Plain HTTP is accepted only for loopback hosts during local development.
 * Raw values are never included in validation errors.
 */
export function validateSupabaseConfig(
  urlValue: unknown,
  keyValue: unknown,
  options: ValidationOptions = {}
): SupabaseConfigValidation {
  const urlInput = typeof urlValue === 'string' ? urlValue.trim() : '';
  const keyInput = typeof keyValue === 'string' ? keyValue.trim() : '';

  if (!urlInput) {
    return { isValid: false, issue: 'missing_url' };
  }
  if (!keyInput) {
    return { isValid: false, issue: 'missing_key' };
  }

  if (/placeholder|your-project-id/i.test(urlInput)) {
    return { isValid: false, issue: 'placeholder_url' };
  }
  if (/placeholder|your-anon-key-here/i.test(keyInput)) {
    return { isValid: false, issue: 'placeholder_key' };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(urlInput);
  } catch {
    return { isValid: false, issue: 'invalid_url' };
  }

  const hostname = parsedUrl.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  const isLocalHost =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname.endsWith('.localhost');

  const isSecureProtocol = parsedUrl.protocol === 'https:';
  const isAllowedLocalHttp =
    options.allowLocalHttp === true &&
    parsedUrl.protocol === 'http:' &&
    isLocalHost;

  if (!isSecureProtocol && !isAllowedLocalHttp) {
    return { isValid: false, issue: 'insecure_url' };
  }

  if (
    !hostname ||
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.pathname !== '/' ||
    parsedUrl.search ||
    parsedUrl.hash
  ) {
    return { isValid: false, issue: 'unsupported_url_shape' };
  }

  return {
    isValid: true,
    url: parsedUrl.origin,
    publishableKey: keyInput,
    issue: null,
  };
}
