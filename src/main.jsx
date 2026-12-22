import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import './styles/global.css';
import './styles/animations.css';
import './styles/responsive.css';

const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#a78bfa' }, secondary: { main: '#72d8f2' }, background: { default: '#080910', paper: '#111321' }, text: { primary: '#f4f1ff', secondary: '#b7bacb' } },
  shape: { borderRadius: 16 }, typography: { fontFamily: 'Inter, Manrope, system-ui, sans-serif', button: { textTransform: 'none', fontWeight: 700 } },
  components: { MuiCard: { styleOverrides: { root: { background: 'rgba(18,20,34,.82)', border: '1px solid rgba(173,165,226,.13)', backgroundImage: 'none' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 12, padding: '10px 18px' } } } }
});

createRoot(document.getElementById('root')).render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider></React.StrictMode>);
