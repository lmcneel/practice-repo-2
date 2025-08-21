import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClientProvider } from '@tanstack/react-query';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { queryClient as qc } from '../lib/queryClient';
import PollsPage from '../pages/PollsPage';

const theme = createTheme();
function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider theme={theme}><CssBaseline />{children}</ThemeProvider>
    </QueryClientProvider>
  );
}

const POLLS = [
  { id: 'p1', question: 'Q1?', options: [ { id: 'o1', text: 'A', votes: 1 }, { id: 'o2', text: 'B', votes: 0 } ] },
];

let fetchMock: any;

beforeEach(() => {
  // Mock API: list + successful vote returning incremented tally
  fetchMock = vi.spyOn(global, 'fetch' as any).mockImplementation(async (url: string, init?: RequestInit) => {
    if (url.endsWith('/polls') && (!init || init.method === 'GET')) {
      return new Response(JSON.stringify(POLLS), { status: 200 });
    }
    if (url.includes('/polls/') && init?.method === 'POST') {
      const updated = { ...POLLS[0], options: [ { ...POLLS[0].options[0], votes: 2 }, POLLS[0].options[1] ] };
      return new Response(JSON.stringify(updated), { status: 200 });
    }
    return new Response('Not found', { status: 404 });
  });
});

afterEach(() => fetchMock.mockRestore());

describe('Vote flow', () => {
  it('allows voting and then shows results', async () => {
    render(<PollsPage />, { wrapper: Wrapper });

    // See poll
    await waitFor(() => expect(screen.getByText('Q1?')).toBeInTheDocument());

    // Click option A
    await userEvent.click(screen.getByRole('button', { name: 'A' }));

    // EXPECTATION (initially failing): results appear with 2 votes total and 100% for A
    const results = await screen.findByText(/Total votes:/i);
    expect(results.textContent).toMatch(/2/);

    const card = screen.getByText('Q1?').closest('[role="region"],[class]') as HTMLElement;
    const pctText = within(card).getByText(/100%/i);
    expect(pctText).toBeInTheDocument();
  });
});