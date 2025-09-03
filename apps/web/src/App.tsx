import React from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Content } from './components/Layout/Content';
import './styles/global.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="main-container">
        <Sidebar />
        <Content />
      </div>
    </div>
  );
}

export default App;