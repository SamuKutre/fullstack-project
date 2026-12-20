
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

export const getBooks = () => API.get('/books');
export const addBook = (book) => API.post('/books', book);
