import React, { useState } from 'react';

export const MessageArea: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const messages: any[] = []; // 空消息列表

  return (
    <div className="message-area">
      <div className="messages-container">
        {messages.length === 0 && <div className="no-messages">开始新的对话</div>}
      </div>
      
      <div className="input-area">
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="输入消息..." />
        <button disabled={!inputValue.trim()}>发送</button>
      </div>
    </div>
  );
};
