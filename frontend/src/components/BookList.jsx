import { useState, useEffect } from 'react';
import { getBooks } from '../services/api';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const response = await getBooks();
      setBooks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load books. Make sure the backend is running on port 8080.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="empty">Loading books...</p>;
  if (error) return <p className="error">{error}</p>;
  if (books.length === 0) return <p className="empty">No books found. Add your first book!</p>;

  return (
    <>
      <h2>📖 All Books ({books.length})</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.isbn || '—'}</td>
              <td>
                <span className={`badge ${book.available ? 'available' : 'unavailable'}`}>
                  {book.available ? 'Available' : 'Issued'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}