import { useState } from 'react';
import { Card, CardContent, Typography, Stack, Button, Alert } from '@mui/material';
import type { Poll, PollOption } from '../types';

export default function PollCard({ poll, voted, onVote }: {
  poll: Poll;
  voted: boolean;
  onVote: (optionId: string) => Promise<void>;
}) {
  const [error, setError] = useState<string | null>(null);

  async function handleVote(optionId: string) {
    setError(null);
    try { await onVote(optionId); }
    catch (e: any) { setError(e?.message ?? 'Vote failed'); }
  }

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>{poll.question}</Typography>
        {error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>}
        {/* TODO: When voted === false show buttons; when true show results (percent bars) */}
        {!voted ? (
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {poll.options.map((o: PollOption) => (
              <Button key={o.id} variant="contained" onClick={() => handleVote(o.id)}>
                {o.text}
              </Button>
            ))}
          </Stack>
        ) : (
          // TODO: render results with percentages and total votes
          <Typography variant="body2">TODO: show results</Typography>
        )}
      </CardContent>
    </Card>
  );
}