import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6750A4', // M3 Primary
      container: '#EADDFF',
    },
    secondary: {
      main: '#625B71',
      container: '#E8DEF8',
    },
    background: {
      default: '#FEF7FF', // M3 Surface
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1D1B20',
      secondary: '#49454F',
    },
  },
  typography: {
    fontFamily: '"Urbanist", "Manrope", "Roboto", sans-serif',
    h1: { fontWeight: 700 },
    h4: { fontWeight: 600, letterSpacing: '0.5px' },
    body1: { letterSpacing: '0.25px' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '24px', // M3 Extra Large Corner
          boxShadow: '0px 1px 3px 1px rgba(0,0,0,0.15), 0px 1px 2px 0px rgba(0,0,0,0.30)',
          padding: '20px',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '28px', // M3 Full rounding for search bars
        },
      },
    },
  },
});