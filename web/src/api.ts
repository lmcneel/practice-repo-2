import type { Poll } from './types';

const SESSION_KEY = 'qp.sessionId';
const VOTED_KEY = 'qp.voted';

export function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function getVoted(): string[] {
  try { return JSON.parse(localStorage.getItem(VOTED_KEY) ?? '[]'); }
  catch { return []; }
}

export function setVoted(ids: string[]): void {
  localStorage.setItem(VOTED_KEY, JSON.stringify(ids));
}

export async function getPolls(): Promise<Poll[]> {
  const res = await fetch(`/api/polls`);
  if (!res.ok) throw new Error('Failed to load polls');
  return res.json();
}

export async function vote(pollId: string, optionId: string): Promise<Poll> {
  const res = await fetch(`/api/polls/${pollId}/vote`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': getSessionId(),
    },
    body: JSON.stringify({ optionId }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const msg = data?.message || 'Vote failed';
    throw new Error(msg);
  }
  return res.json();
}