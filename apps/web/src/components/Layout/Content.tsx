import React from 'react';
import { MessageArea } from '../Conversation/MessageArea';
import { EmptyState } from '../Conversation/EmptyState';

export const Content: React.FC = () => {
  const hasActiveConversation = false; // 这里将来根据状态判断

  return (
    <div className="content">
      {hasActiveConversation ? <MessageArea /> : <EmptyState />}
    </div>
  );
};
