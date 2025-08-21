export default function PollsPage() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['polls'], queryFn: getPolls });

  const mutation = useMutation({
    // TODO: implement vote mutation
    mutationFn: ({ pollId, optionId }: { pollId: string; optionId: string }) => vote(pollId, optionId),
    // TODO: onMutate optimistic increment; store prev for rollback
    onMutate: async ({ pollId, optionId }) => {
      await queryClient.cancelQueries({ queryKey: ['polls'] });
      const prev = queryClient.getQueryData<Poll[]>(['polls']);
      // TODO: setQueryData with incremented option votes for pollId
      return { prev };
    },
    // TODO: onError rollback to ctx.prev
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(['polls'], ctx.prev);
    },
    // TODO: onSuccess replace updated poll in cache and mark poll as voted (local state)
    onSuccess: (updated) => {
      queryClient.setQueryData<Poll[]>(['polls'], (old) => {
        if (!old) return [updated];
        return old.map(p => p.id === updated.id ? updated : p);
      });
      // TODO: persist voted status locally (e.g., localStorage)
    }
  });

  if (isLoading) return <CircularProgress role="progressbar" />;
  if (isError) return <Alert severity="error">{(error as Error)?.message || 'Failed to load'}</Alert>;
  if (!data?.length) return <Alert severity="info">No polls yet.</Alert>;

  const votedSet = new Set<string>(JSON.parse(localStorage.getItem('qp.voted') ?? '[]'));

  return (
    <Stack>
      {data.map(p => (
        <PollCard
          key={p.id}
          poll={p}
          voted={votedSet.has(p.id)}
          onVote={async (optionId) => {
            await mutation.mutateAsync({ pollId: p.id, optionId });
          }}
        />
      ))}
    </Stack>
  );
}