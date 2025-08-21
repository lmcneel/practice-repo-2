import express from 'express';
import { nanoid } from 'nanoid';

const app = express();
app.use(express.json());

// --- In-memory seed data ---
const polls = [
  {
    id: 'p1',
    question: "What's your favorite JS runtime?",
    options: [
      { id: 'o1', text: 'Node.js', votes: 12 },
      { id: 'o2', text: 'Deno', votes: 3 },
      { id: 'o3', text: 'Bun', votes: 5 },
    ],
  },
  {
    id: 'p2',
    question: 'Preferred UI library?',
    options: [
      { id: 'o1', text: 'Material UI (MUI)', votes: 10 },
      { id: 'o2', text: 'Chakra UI', votes: 7 },
      { id: 'o3', text: 'Ant Design', votes: 4 },
    ],
  },
];

// PollId -> Set(sessionIds who voted)
const votedByPoll = new Map(polls.map(p => [p.id, new Set()]));

app.get('/api/polls', (req, res) => {
  // Return shallow copy to discourage direct mutation by clients
  res.json(polls.map(p => ({ ...p, options: p.options.map(o => ({ ...o })) })));
});

// TODO (Stretch): Implement single‑vote POST with x-session-id
// Requirements:
// - Read header: x-session-id (400 if missing)
// - Find poll and option; increment votes; remember session has voted for this poll
// - If session already voted for this poll, respond 409 { message: 'Already voted for this poll' }
// - Respond with updated poll object
app.post('/polls/:id/vote', (_req, res) => {
  res.status(501).json({ message: 'TODO: Implement vote endpoint' });
});

app.post('/api/polls', (req, res) => {
  const { question, options } = req.body || {};
  if (!question || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ message: 'question and >=2 options required' });
  }
  const poll = {
    id: nanoid(8),
    question,
    options: options.map(t => ({ id: nanoid(6), text: String(t), votes: 0 })),
  };
  polls.push(poll);
  votedByPoll.set(poll.id, new Set());
  res.status(201).json(poll);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Quick Polls server on http://localhost:${PORT}`));