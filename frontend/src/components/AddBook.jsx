import { useState } from 'react';
import { addBook } from '../services/api';

export default function AddBook() {
  const [form, setForm] = useState({ title: '', author: '', isbn: '' });
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      await addBook({ ...form, available: true });
      setMessage({ type: 'success', text: 'Book added successfully!' });
      setForm({ title: '', author: '', isbn: '' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add book. Is the backend running?' });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h2>➕ Add New Book</h2>
      {message && (
        <p className={message.type === 'success' ? 'success' : 'error'}>
          {message.text}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="author"
          placeholder="Author Name"
          value={form.author}
          onChange={handleChange}
          required
        />
        <input
          name="isbn"
          placeholder="ISBN (optional)"
          value={form.isbn}
          onChange={handleChange}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Book'}
        </button>
      </form>
    </>
  );
}