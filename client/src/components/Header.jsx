import React from 'react';
import './Header.css'; 

const Header = () => {
  return (
    <header className="header">
      <h1><a href="/">ZooDB</a></h1>
      <a href="/employeers">Працівники</a>
      <a href="/animals">Тварини</a>
      <a href="/visitor">Відвідувачі</a>
      <a href="/events">Події</a>
    </header>
  );
};

export default Header;
