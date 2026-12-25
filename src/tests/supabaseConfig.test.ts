import { describe, expect, it } from 'vitest';
import { validateSupabaseConfig } from '../lib/supabaseConfig';

const validKey = 'sb_publishable_test_key';

describe('validateSupabaseConfig', () => {
  it('requires a Supabase URL', () => {
    expect(validateSupabaseConfig(undefined, validKey)).toEqual({
      isValid: false,
      issue: 'missing_url',
    });
  });

  it('requires a publishable or anon key', () => {
    expect(validateSupabaseConfig('https://project.supabase.co', '  ')).toEqual({
      isValid: false,
      issue: 'missing_key',
    });
  });

  it('accepts a valid HTTPS URL and trims configuration values', () => {
    expect(
      validateSupabaseConfig(
        '  https://project.supabase.co/  ',
        ' ' + validKey + ' '
      )
    ).toEqual({
      isValid: true,
      url: 'https://project.supabase.co',
      publishableKey: validKey,
      issue: null,
    });
  });

  it('rejects malformed URLs without throwing', () => {
    expect(validateSupabaseConfig('not-a-url', validKey)).toEqual({
      isValid: false,
      issue: 'invalid_url',
    });
  });

  it('rejects HTTP URLs in deployed builds', () => {
    expect(validateSupabaseConfig('http://project.supabase.co', validKey)).toEqual({
      isValid: false,
      issue: 'insecure_url',
    });
  });

  it('allows HTTP only for local development hosts when explicitly enabled', () => {
    expect(
      validateSupabaseConfig('http://127.0.0.1:54321', validKey, {
        allowLocalHttp: true,
      }).isValid
    ).toBe(true);

    expect(
      validateSupabaseConfig('http://project.supabase.co', validKey, {
        allowLocalHttp: true,
      })
    ).toEqual({
      isValid: false,
      issue: 'insecure_url',
    });
  });

  it('rejects placeholder URLs and keys', () => {
    expect(
      validateSupabaseConfig('https://your-project-id.supabase.co', validKey)
    ).toEqual({
      isValid: false,
      issue: 'placeholder_url',
    });

    expect(
      validateSupabaseConfig('https://project.supabase.co', 'your-anon-key-here')
    ).toEqual({
      isValid: false,
      issue: 'placeholder_key',
    });
  });

  it('rejects URLs with credentials, paths, queries, or fragments', () => {
    const invalidUrls = [
      'https://user:password@project.supabase.co',
      'https://project.supabase.co/rest/v1',
      'https://project.supabase.co?apikey=example',
      'https://project.supabase.co#fragment',
    ];

    for (const url of invalidUrls) {
      expect(validateSupabaseConfig(url, validKey)).toEqual({
        isValid: false,
        issue: 'unsupported_url_shape',
      });
    }
  });
});
