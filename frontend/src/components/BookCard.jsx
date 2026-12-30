import { Box, Chip, Paper, Typography } from '@mui/material';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';

const palettes = [ ['#dce8df', '#315947'], ['#eee1d3', '#754d34'], ['#dce4ef', '#344c68'], ['#eee0e2', '#774c55'], ['#e8e7d4', '#626342'], ['#e0e6e2', '#476253'] ];

export default function BookCard({ book, index = 0 }) {
  const [background, ink] = palettes[index % palettes.length];
  return <Paper variant="outlined" sx={{ p: 1.15, borderColor: '#e8ece9', borderRadius: 3, bgcolor: 'background.paper', transition: 'transform .18s ease, box-shadow .18s ease', '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 28px rgba(31,53,41,.09)' } }}>
    <Box sx={{ aspectRatio: '0.72', bgcolor: background, borderRadius: 2, p: 1.3, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', boxShadow: 'inset 5px 0 8px rgba(0,0,0,.08)' }}>
      <Box sx={{ position: 'absolute', inset: '9px auto 9px 8px', width: 1, bgcolor: ink, opacity: .22 }} />
      <Box sx={{ textAlign: 'center', color: ink, px: .5 }}><MenuBookOutlinedIcon sx={{ fontSize: 26, opacity: .75, mb: 1 }} /><Typography sx={{ fontSize: { xs: 12, sm: 13 }, fontWeight: 800, lineHeight: 1.25, textTransform: 'uppercase', overflowWrap: 'anywhere' }}>{book.title || 'Untitled'}</Typography><Box sx={{ width: 28, height: 2, bgcolor: ink, opacity: .45, mx: 'auto', my: 1 }} /><Typography sx={{ fontSize: 9, letterSpacing: '.06em', textTransform: 'uppercase', opacity: .8 }}>Library edition</Typography></Box>
      <Box sx={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,.35)', borderRadius: 2, pointerEvents: 'none' }} />
    </Box>
    <Typography sx={{ mt: 1.2, fontWeight: 700, fontSize: 13, lineHeight: 1.35 }} noWrap title={book.title}>{book.title}</Typography>
    <Typography color="text.secondary" sx={{ mt: .35, fontSize: 11.5 }} noWrap title={book.author}>{book.author}</Typography>
    <Chip size="small" label={book.available ? 'Available' : 'Issued'} sx={{ mt: 1, height: 21, fontSize: 10, fontWeight: 650, bgcolor: book.available ? '#e8f4ec' : '#f1f0ee', color: book.available ? '#27734c' : '#74716b' }} />
  </Paper>;
}
