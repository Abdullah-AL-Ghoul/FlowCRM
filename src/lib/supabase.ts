import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database.types';
import { validateSupabaseConfig } from './supabaseConfig';

const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const supabaseConfig = validateSupabaseConfig(
  import.meta.env.VITE_SUPABASE_URL,
  supabasePublishableKey,
  { allowLocalHttp: import.meta.env.DEV }
);

export const isSupabaseConfigured = supabaseConfig.isValid;
export const supabaseConfigIssue = supabaseConfig.isValid
  ? null
  : supabaseConfig.issue;

/**
 * Demo mode is intentionally opt-in for deployed builds. Vite's DEV flag
 * preserves the local development experience without weakening Production.
 */
export const isDemoModeEnabled =
  import.meta.env.DEV ||
  import.meta.env.VITE_ENABLE_DEMO_MODE?.trim().toLowerCase() === 'true';

// This valid, inert fallback prevents SDK initialization from throwing while
// configuration is unavailable. App and service guards prevent its use.
const clientUrl = supabaseConfig.isValid
  ? supabaseConfig.url
  : 'https://placeholder.supabase.co';
const clientKey = supabaseConfig.isValid
  ? supabaseConfig.publishableKey
  : 'flowcrm-unconfigured-placeholder-key';

export const supabase = createClient<Database>(clientUrl, clientKey, {
  auth: {
    persistSession: supabaseConfig.isValid,
    autoRefreshToken: supabaseConfig.isValid,
  },
});
