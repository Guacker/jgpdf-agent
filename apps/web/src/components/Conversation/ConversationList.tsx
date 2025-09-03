import React from 'react';

export const ConversationList: React.FC = () => {
  const conversations: any[] = []; // 空会话列表

  return (
    <div className="conversation-list">
      {conversations.length === 0 ? (
        <div className="empty-list">没有会话记录</div>
      ) : (
        conversations.map(conversation => <div key={conversation.id}>会话项</div>)
      )}
    </div>
  );
};
