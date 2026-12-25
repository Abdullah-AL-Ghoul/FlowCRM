import React from 'react';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, info: React.ErrorInfo): void {
    // Keep diagnostics in the browser console without exposing internals in UI.
    console.error('FlowCRM rendering error occurred.', info.componentStack);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <main
          className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-12 text-center text-white"
          role="alert"
          aria-live="assertive"
        >
          <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">
              FlowCRM
            </p>
            <h1 className="mt-4 text-2xl font-bold">حدث خطأ غير متوقع</h1>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              تعذّر عرض هذه الصفحة. أعد تحميل التطبيق للمحاولة مجدداً.
            </p>
            <h2 className="mt-6 text-lg font-semibold">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              FlowCRM could not render this view. Reload the application to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              إعادة التحميل · Reload
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
