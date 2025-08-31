import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Dashboard } from './Dashboard';
import { AuthProvider } from '@project/login';

const renderWithAuth = (component: React.ReactElement) => {
  return render(<AuthProvider>{component}</AuthProvider>);
};

describe('Dashboard', () => {
  it('shows access denied for non-admin users', () => {
    renderWithAuth(<Dashboard />);
    expect(screen.getByText(/access denied/i)).toBeInTheDocument();
  });
});
