// theme.js - Material-UI theme with custom colors
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#DE262A',
      dark: '#BC2123',
      contrastText: '#fff',
    },
    secondary: {
      main: '#77B1B5',
      contrastText: '#17252F',
    },
    warning: {
      main: '#E3BC22',
    },
    text: {
      primary: '#17252F',
      secondary: '#777777',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    grey: {
      100: '#e0e0e0',
      300: '#bdbdbd',
      500: '#9e9e9e',
      700: '#616161',
      900: '#212121',
    },
  },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
  },
});

export default theme;