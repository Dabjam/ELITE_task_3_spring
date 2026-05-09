import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#F2B544',
    },
    secondary: {
      main: '#FF8F3D',
    },
    success: {
      main: '#FFC857',
    },
    warning: {
      main: '#FF6B3D',
    },
    background: {
      default: '#13181D',
      paper: 'rgba(27, 31, 36, 0.94)',
    },
    text: {
      primary: '#F5F1E8',
      secondary: '#9B9E9B',
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'].join(','),
    h1: {
      fontSize: '2.9rem',
      fontWeight: 800,
      lineHeight: 1.1,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    h3: {
      fontSize: '1.3rem',
      fontWeight: 700,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage:
            'linear-gradient(180deg, rgba(40, 43, 46, 0.96) 0%, rgba(23, 27, 32, 0.98) 100%)',
          border: '1px solid rgba(242, 181, 68, 0.1)',
          boxShadow: '0 18px 36px rgba(0, 0, 0, 0.35)',
          backdropFilter: 'blur(14px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          textTransform: 'none',
          fontWeight: 700,
          paddingInline: 18,
          '&.MuiButton-containedPrimary': {
            color: '#18130C',
            boxShadow: '0 10px 24px rgba(242, 181, 68, 0.22)',
          },
          '&.MuiButton-outlined': {
            borderColor: 'rgba(242, 181, 68, 0.22)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: 12,
          maxWidth: '100%',
        },
        label: {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        },
      },
    },
  },
})
