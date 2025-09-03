import React from 'react';

export const Header: React.FC = () => {
  const models = [
    { id: 'model1', name: '模型 1' },
    { id: 'model2', name: '模型 2' },
  ];

  return (
    <header className="app-header">
      <div className="model-selector">
        <label>选择模型：</label>
        <select>
          {models.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}
        </select>
      </div>
    </header>
  );
};
