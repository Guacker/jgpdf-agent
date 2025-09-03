import React from 'react';

export const EmptyState: React.FC = () => {
  return (
    <div className="empty-state">
      <div className="empty-state-content">
        <h2>欢迎使用极光Agent</h2>
        <p>点击左侧"新建对话"按钮开始对话</p>
        <p>或选择左侧已有的会话继续交流</p>
      </div>
    </div>
  );
};
