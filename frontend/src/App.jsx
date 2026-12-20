import { useState, useEffect } from 'react';
import BookList from './components/BookList';
import AddBook from './components/AddBook';

function App() {
  return (
    <div className="container">
      <header>
        <h1>📚 Library Management System</h1>
      </header>

      <div className="card">
        <AddBook />
      </div>

      <div className="card">
        <BookList />
      </div>
    </div>
  );
}

export default App;