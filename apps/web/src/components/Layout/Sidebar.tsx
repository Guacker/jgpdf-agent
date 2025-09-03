import React from 'react';
import { ConversationList } from '../Conversation/ConversationList';

export const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>极光Agent</h2>
        <button className="new-chat-button">
          新建对话
        </button>
      </div>
      
      <div className="sidebar-content">
        <ConversationList />
      </div>
      
      <div className="sidebar-footer"></div>
    </div>
  );
};
