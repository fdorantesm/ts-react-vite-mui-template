// ----------------------------------------------------------------------

export function useGetNavItem({
  currentUserId,
  conversation,
}: {
  currentUserId: string;
  conversation: {
    messages: { senderId: string; contentType: string; body: string; createdAt: string }[];
    participants: { id: string; name: string; status: string }[];
  };
}) {
  const { messages, participants } = conversation;

  const participantsInConversation = participants.filter(
    (participant: { id: string }) => participant.id !== currentUserId
  );

  const lastMessage = messages[messages.length - 1];

  const group = participantsInConversation.length > 1;

  const displayName = participantsInConversation
    .map((participant: { name: string }) => participant.name)
    .join(', ');

  const hasOnlineInGroup = group
    ? participantsInConversation.map((item: { status: string }) => item.status).includes('online')
    : false;

  let displayText = '';

  if (lastMessage) {
    const sender = lastMessage.senderId === currentUserId ? 'You: ' : '';

    const message = lastMessage.contentType === 'image' ? 'Sent a photo' : lastMessage.body;

    displayText = `${sender}${message}`;
  }

  return {
    group,
    displayName,
    displayText,
    participants: participantsInConversation,
    lastActivity: lastMessage.createdAt,
    hasOnlineInGroup,
  };
}
