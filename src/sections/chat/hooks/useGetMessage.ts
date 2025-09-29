// ----------------------------------------------------------------------

interface Participant {
  id: string;
  name: string;
  avatarUrl?: string;
}

interface Message {
  senderId: string;
  contentType: 'text' | 'image' | string;
}

export function useGetMessage({
  message,
  participants,
  currentUserId,
}: {
  message: Message;
  participants: Participant[];
  currentUserId: string;
}) {
  const sender = participants.find((participant) => participant.id === message.senderId);

  const senderDetails: { type: 'me' } | { avatarUrl?: string; firstName?: string } =
    message.senderId === currentUserId
      ? { type: 'me' }
      : {
          avatarUrl: sender?.avatarUrl,
          firstName: sender?.name.split(' ')[0],
        };

  const me = 'type' in senderDetails && senderDetails.type === 'me';

  const hasImage = message.contentType === 'image';

  return {
    hasImage,
    me,
    senderDetails,
  };
}
