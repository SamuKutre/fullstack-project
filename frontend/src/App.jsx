import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, AppBar, Box, CircularProgress, CssBaseline, Drawer, IconButton, InputAdornment, Snackbar, TextField, Toolbar, Typography, Button, ThemeProvider, createTheme } from '@mui/material';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import libraryLogo from './components/assets/Sam’s Cozy Reading Corner Logo.png';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import { getBooks } from './services/api';

const drawerWidth = 238;
const theme = createTheme({ palette: { primary: { main: '#16875d' }, background: { default: '#f6f7f5', paper: '#fff' }, text: { primary: '#202923', secondary: '#77817b' } }, typography: { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', h5: { fontWeight: 750, letterSpacing: '-.04em' } }, shape: { borderRadius: 12 } });

export default function App() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retrying, setRetrying] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [notice, setNotice] = useState('');


  const loadBooks = useCallback(async () => {
    const MAX_RETRIES = 12;
    const RETRY_DELAY = 5000;

    setLoading(true);
    setError('');
    setRetrying(false);

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        const response = await getBooks();

        setBooks(Array.isArray(response.data) ? response.data : []);
        setError('');
        setRetrying(false);
        setLoading(false);

        return;
      } catch (err) {
        console.error(`API attempt ${attempt + 1} failed:`, err);

        const status = err.response?.status;

        // Don't retry client-side errors such as 400 or 404.
        const shouldRetry = !status || status >= 500;

        if (!shouldRetry || attempt === MAX_RETRIES) {
          setError(
            'Could not load books. Please check your connection and try again.'
          );
          break;
        }

        setRetrying(true);

        // Wait 5 seconds before trying again.
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      }
    }

    setLoading(false);
    setRetrying(false);
  }, []);

  useEffect(() => { loadBooks(); }, [loadBooks]);
  const filteredBooks = useMemo(() => {
    const term = query.trim().toLowerCase();
    return books.filter(({ title = '', author = '', isbn = '' }) => `${title} ${author} ${isbn}`.toLowerCase().includes(term));
  }, [books, query]);

  return <ThemeProvider theme={theme}><CssBaseline />
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="fixed" elevation={0} color="inherit" sx={{ zIndex: (t) => t.zIndex.drawer + 1, borderBottom: '1px solid #e9ece9' }}>
        <Toolbar sx={{ minHeight: '72px !important', px: { xs: 2, md: 4 }, gap: 2 }}>
          <Box sx={{ width: { xs: 112, sm: 150, md: drawerWidth - 32 }, display: 'flex', alignItems: 'center', flexShrink: 0 }}><Box component="img" src={libraryLogo} alt="Library logo" sx={{ display: 'block', width: '100%', maxWidth: 145, maxHeight: 90, objectFit: 'contain', objectPosition: 'left center' }} /></Box>
          <TextField value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search books or authors" size="small" sx={{ maxWidth: 460, flex: 1, '& .MuiOutlinedInput-root': { bgcolor: '#f6f7f5', borderRadius: 3, '& fieldset': { border: 0 } } }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon fontSize="small" color="action" /></InputAdornment> }} />
          <Button onClick={() => setAddOpen(true)} variant="contained" disableElevation startIcon={<AddRoundedIcon />} sx={{ ml: 'auto', borderRadius: 2.5, px: 2, textTransform: 'none', fontWeight: 700, whiteSpace: 'nowrap' }}><Box sx={{ display: { xs: 'none', sm: 'block' } }}>Add a book</Box></Button>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, display: { xs: 'none', md: 'block' }, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', border: 0, borderRight: '1px solid #e9ece9', bgcolor: '#fbfcfb' } }}>
        <Toolbar sx={{ minHeight: '72px !important' }} />
        <Box sx={{ px: 2, pt: 4 }}><Typography variant="overline" color="text.secondary" sx={{ px: 1.5, letterSpacing: '.12em', fontSize: 10 }}>YOUR LIBRARY</Typography>
          <Button fullWidth startIcon={<MenuBookRoundedIcon />} sx={{ justifyContent: 'flex-start', mt: 1, py: 1.2, px: 1.5, bgcolor: '#eaf4ef', color: 'primary.main', fontWeight: 700, textTransform: 'none', borderRadius: 2 }}>My books <Box component="span" sx={{ ml: 'auto', bgcolor: '#d7eadd', px: 1, py: .15, borderRadius: 5, fontSize: 12 }}>{books.length}</Box></Button>
        </Box>
        <Box sx={{ mt: 'auto', p: 3 }}><Box sx={{ borderRadius: 3, bgcolor: '#edf5ef', p: 2.2 }}><Typography fontSize={14} fontWeight={700}>A little reading goes a long way.</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .6, lineHeight: 1.6 }}>Keep your favorite books close and discover your next read.</Typography></Box></Box>
      </Drawer>
      <Box component="main" sx={{ ml: { md: `${drawerWidth}px` }, pt: '72px', px: { xs: 2, sm: 3, lg: 5 }, pb: 6 }}>
        <Box sx={{ maxWidth: 1440, mx: 'auto' }}>
          <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'end' }, justifyContent: 'space-between', mt: { xs: 4, md: 5 }, mb: 3, gap: 2, flexWrap: 'wrap' }}><Box><Typography color="text.secondary" variant="body2" sx={{ mb: .8 }}>YOUR PERSONAL COLLECTION</Typography><Typography variant="h5">My books</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: .7 }}>{books.length} {books.length === 1 ? 'book' : 'books'} in your library</Typography></Box><IconButton aria-label="Add a book" onClick={() => setAddOpen(true)} sx={{ display: { xs: 'flex', sm: 'none' }, bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: '#116f4c' } }}><AddRoundedIcon /></IconButton></Box>

          {loading ? (
            <Box
              sx={{
                display: 'grid',
                placeItems: 'center',
                minHeight: 260,
                gap: 2
              }}
            >
              <CircularProgress size={35} />

              <Typography color="text.secondary" variant="body2">
                {retrying
                  ? 'Waking up your library server... Please wait.'
                  : 'Loading your books...'}
              </Typography>
            </Box>
          ) : error ? (
            <Alert
              severity="error"
              sx={{ mt: 3 }}
              action={
                <Button color="inherit" size="small" onClick={loadBooks}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          ) : (
            <BookList
              books={filteredBooks}
              hasBooks={books.length > 0}
              query={query}
            />
          )}
        </Box>
      </Box>
      <AddBook open={addOpen} onClose={() => setAddOpen(false)} onAdded={async () => { await loadBooks(); setAddOpen(false); setNotice('Book added to your library'); }} />
      <Snackbar open={Boolean(notice)} autoHideDuration={3000} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}><Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert></Snackbar>
    </Box>
  </ThemeProvider>;
}
