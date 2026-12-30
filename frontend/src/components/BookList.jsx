import { Box, Typography } from '@mui/material';
import BookCard from './BookCard';

export default function BookList({ books, hasBooks, query }) {
  if (!hasBooks) return <Box sx={{ mt: 5, py: 9, textAlign: 'center', border: '1px dashed #d9e1db', borderRadius: 4, bgcolor: 'background.paper' }}><Typography fontSize={42} sx={{ mb: 1 }}>📚</Typography><Typography fontWeight={700}>Your shelves are ready</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .5 }}>Add a book to start building your collection.</Typography></Box>;
  if (!books.length) return <Box sx={{ py: 8, textAlign: 'center' }}><Typography fontWeight={650}>No books match “{query}”</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .6 }}>Try a different title, author, or ISBN.</Typography></Box>;
  return <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: { xs: 2, sm: 2.5, lg: 3 }, alignItems: 'start' }}>{books.map((book, index) => <BookCard book={book} index={index} key={book.id ?? `${book.title}-${book.author}`} />)}</Box>;
}
