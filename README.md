# Quick Polls

# Features

- Show polls (GET /api/polls).
- Cast vote (POST /api/polls/:id/vote) once per poll (server enforces; use simple session token).
- Show results (percent bars) after vote; optimistic bump with rollback on 409.

# Suggested timeline (≈45–53 min)

- List + options + disabled logic after vote: 12 min
- Vote mutation + optimistic update + rollback on 409: 12 min
- Results view (MUI LinearProgress/Stack): 8 min
- Error/empty states + tiny refactor for clarity: 6 min
- RTL test (vote → button disabled → results visible): 7–10 min
- Stretch: prefetch results on hover; add “create poll”
