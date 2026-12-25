import React from 'react';
import type { SupabaseConfigIssue } from '../../lib/supabaseConfig';

interface SupabaseConfigurationScreenProps {
  issue: SupabaseConfigIssue | null;
}

export const SupabaseConfigurationScreen: React.FC<
  SupabaseConfigurationScreenProps
> = ({ issue }) => {
  const hasMissingValue =
    issue === 'missing_url' || issue === 'missing_key';

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-12 text-white"
      dir="rtl"
    >
      <section className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl sm:p-9">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300/10 text-xl text-amber-300">
            !
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              FlowCRM · Configuration
            </p>
            <p className="mt-1 text-sm text-slate-400">
              تعذّر بدء التطبيق بسبب إعدادات الاتصال
            </p>
          </div>
        </div>

        <h1 className="mt-7 text-2xl font-bold sm:text-3xl">
          إعدادات Supabase غير مكتملة أو غير صالحة
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          لم يبدأ FlowCRM حتى لا يستخدم اتصالاً خاطئاً أو بيانات تجريبية بدلاً
          من بيانات العمل الحقيقية.
        </p>

        <div className="my-7 h-px bg-white/10" />

        <h2 className="text-lg font-semibold" dir="ltr">
          Supabase configuration needs attention
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-400" dir="ltr">
          {hasMissingValue
            ? 'One or more required Supabase environment variables are missing.'
            : 'The Supabase URL or key format is invalid for this deployment.'}
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
          <p className="text-sm font-semibold text-white">
            تحقّق من متغيرات البيئة التالية في Vercel:
          </p>
          <ul className="mt-3 space-y-2 text-sm text-amber-200" dir="ltr">
            <li><code>VITE_SUPABASE_URL</code></li>
            <li><code>VITE_SUPABASE_PUBLISHABLE_KEY</code></li>
            <li>
              <code>VITE_SUPABASE_ANON_KEY</code>
              <span className="text-slate-400"> (fallback only)</span>
            </li>
          </ul>
          <p className="mt-4 text-xs leading-6 text-slate-400">
            افتح Project Settings ثم Environment Variables، وتحقق من إعدادات
            Preview وProduction كلٌّ على حدة. يجب أن يكون رابط المشروع صحيحاً
            ويستخدم HTTPS في النشر، ثم أعد إنشاء عملية النشر.
          </p>
          <p className="mt-3 text-xs leading-6 text-slate-500" dir="ltr">
            Check Preview and Production targets separately. Do not paste environment values or keys into chat, screenshots, or public issue reports.
          </p>
          <p className="mt-3 text-xs leading-6 text-slate-500" dir="ltr">
            VITE_ENABLE_DEMO_MODE=true is an optional explicit opt-in for isolated demo deployments only.
          </p>
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          لا يتم عرض قيم المتغيرات أو مفاتيح الاتصال على هذه الشاشة.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            إعادة المحاولة · Retry
          </button>
        </div>
      </section>
    </main>
  );
};
