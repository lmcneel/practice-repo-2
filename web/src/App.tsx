import { Container, Typography, Box } from '@mui/material';
import PollsPage from './pages/PollsPage';

export default function App() {
  return (
    <Container maxWidth="md">
      <Box mt={4} mb={2}>
        <Typography variant="h4" component="h1">Quick Polls</Typography>
        <Typography variant="body1" color="text.secondary">
          One vote per poll. Pick an option to reveal results.
        </Typography>
      </Box>
      <PollsPage />
    </Container>
  );
}