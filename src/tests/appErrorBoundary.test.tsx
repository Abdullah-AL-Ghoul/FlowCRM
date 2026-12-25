import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppErrorBoundary } from '../components/common/AppErrorBoundary';

const ThrowingComponent = (): never => {
  throw new Error('render failure');
};

describe('AppErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders its children when no error occurs', () => {
    render(
      <AppErrorBoundary>
        <p>Application content</p>
      </AppErrorBoundary>
    );

    expect(screen.getByText('Application content')).toBeTruthy();
  });

  it('renders the recovery screen when a child throws while rendering', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(
      <AppErrorBoundary>
        <ThrowingComponent />
      </AppErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByRole('button', { name: /إعادة التحميل/i })).toBeTruthy();
  });
});
