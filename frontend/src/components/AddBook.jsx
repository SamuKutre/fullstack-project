import { useState } from 'react';
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from '@mui/material';
import { addBook } from '../services/api';

const emptyForm = { title: '', author: '', isbn: '' };

export default function AddBook({ open, onClose, onAdded }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const handleClose = () => { if (!submitting) { setError(''); setForm(emptyForm); onClose(); } };
  const handleSubmit = async (event) => {
    event.preventDefault(); setSubmitting(true); setError('');
    try { await addBook({ ...form, available: true }); setForm(emptyForm); await onAdded(); }
    catch (err) { setError('Could not add this book. Check the server and try again.'); console.error(err); }
    finally { setSubmitting(false); }
  };
  return <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm"><form onSubmit={handleSubmit}><DialogTitle sx={{ fontWeight: 750 }}>Add a book</DialogTitle><DialogContent><Stack spacing={2} sx={{ pt: 1 }}>{error && <Alert severity="error">{error}</Alert>}<TextField autoFocus required label="Book title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /><TextField required label="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /><TextField label="ISBN (optional)" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} /></Stack></DialogContent><DialogActions sx={{ px: 3, pb: 2.5 }}><Button onClick={handleClose} color="inherit" sx={{ textTransform: 'none' }}>Cancel</Button><Button type="submit" variant="contained" disabled={submitting} sx={{ textTransform: 'none' }}>{submitting ? 'Adding…' : 'Add to library'}</Button></DialogActions></form></Dialog>;
}
