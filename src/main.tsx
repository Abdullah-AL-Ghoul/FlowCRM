import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppErrorBoundary } from './components/common/AppErrorBoundary';
import { SupabaseConfigurationScreen } from './components/common/SupabaseConfigurationScreen';
import {
  isDemoModeEnabled,
  isSupabaseConfigured,
  supabaseConfigIssue,
} from './lib/supabase';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('FlowCRM root element was not found.');
}

const application =
  !isSupabaseConfigured && !isDemoModeEnabled ? (
    <SupabaseConfigurationScreen issue={supabaseConfigIssue} />
  ) : (
    <App />
  );

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AppErrorBoundary>{application}</AppErrorBoundary>
  </React.StrictMode>
);
