import { createTheme } from '@mui/material/styles'

// ---- palette taken from the approved design ----
export const green = '#0E3B32' // deep forest green: nav, hero panels, bands
export const greenDeep = '#0A2C25'
export const greenMid = '#1C5A4B'
export const greenSoft = '#276A57' // secondary text / links on cream
export const mint = '#A9E8C1' // CTA buttons
export const mintDark = '#8FD9AC'
export const cream = '#F4DEC6' // page background - the beige sampled from the design
export const card = '#FDF4E7' // card surface - a shade lighter than the beige
export const gold = '#C9A227'
export const lineC = 'rgba(14,59,50,0.14)'
export const lineLight = 'rgba(250,241,230,0.22)'

const sans = ['Heebo', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(',')
const serif = ['"Frank Ruhl Libre"', 'Georgia', '"Times New Roman"', 'serif'].join(',')
export const fonts = { sans, serif }

const fluid = (min: number, vw: number, max: number) => `clamp(${min}rem, ${vw}vw, ${max}rem)`

const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'light',
    primary: { main: green, dark: greenDeep, light: greenMid, contrastText: '#fff' },
    secondary: { main: mint, dark: mintDark, contrastText: green },
    background: { default: cream, paper: card },
    text: { primary: green, secondary: 'rgba(14,59,50,0.72)' },
    divider: lineC,
  },
  typography: {
    fontFamily: sans,
    h1: { fontWeight: 800, fontSize: fluid(1.9, 4.2, 3.3), lineHeight: 1.18, letterSpacing: '-0.01em' },
    h2: { fontWeight: 800, fontSize: fluid(1.6, 3.2, 2.5), lineHeight: 1.22 },
    h3: { fontWeight: 700, fontSize: fluid(1.35, 2.4, 1.9), lineHeight: 1.3 },
    h4: { fontWeight: 700, fontSize: fluid(1.2, 1.9, 1.5), lineHeight: 1.35 },
    h5: { fontWeight: 700, fontSize: '1.25rem' },
    h6: { fontWeight: 700, fontSize: '1.05rem' },
    subtitle1: { fontSize: fluid(1, 1.35, 1.2), lineHeight: 1.65, fontWeight: 400 },
    body1: { fontSize: '1.02rem', lineHeight: 1.85 },
    body2: { fontSize: '0.95rem', lineHeight: 1.8 },
    button: { fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth', WebkitFontSmoothing: 'antialiased' },
        body: { backgroundColor: cream, overflowX: 'hidden' },
        '::selection': { background: mint, color: green },
        img: { maxWidth: '100%' },
        a: { textDecoration: 'none', color: 'inherit' },
        // WCAG 2.4.7 Focus Visible (AA) - currentColor keeps the ring legible
        // on every background we use: white on the green header, dark on cream.
        '*:focus-visible': {
          outline: '3px solid currentColor',
          outlineOffset: '2px',
        },
        // the header is sticky, so anything scrolled to needs to clear it
        '[id]': { scrollMarginTop: '96px' },
        // WCAG 2.4.1 Bypass Blocks (A) - visible only once it takes focus
        '.skip-link': {
          position: 'absolute',
          insetInlineStart: 16,
          top: -200,
          zIndex: 2000,
          backgroundColor: mint,
          color: green,
          fontWeight: 700,
          padding: '12px 22px',
          borderRadius: 999,
          boxShadow: '0 8px 24px rgba(10,44,37,0.35)',
          transition: 'top .2s ease',
          '&:focus': { top: 14 },
        },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
        },
      },
    },
    // MUI clears the outline on every button base; put it back for keyboard users
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&:focus-visible, &.Mui-focusVisible': {
            outline: '3px solid currentColor',
            outlineOffset: '2px',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: 'none',
          paddingInline: 30,
          paddingBlock: 13,
          fontSize: '1rem',
          transition: 'background-color .3s, color .3s, transform .25s',
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'secondary' },
          style: {
            backgroundColor: mint,
            color: green,
            '&:hover': { backgroundColor: mintDark },
          },
        },
        {
          props: { variant: 'contained', color: 'primary' },
          style: { backgroundColor: green, color: '#fff', '&:hover': { backgroundColor: greenMid } },
        },
      ],
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiContainer: {
      defaultProps: { maxWidth: false },
      styleOverrides: {
        root: {
          maxWidth: 1280,
          paddingInline: 'clamp(1rem, 4vw, 3rem)',
          '@media (min-width:600px)': { paddingInline: 'clamp(1rem, 4vw, 3rem)' },
        },
      },
    },
    MuiLink: { defaultProps: { underline: 'none' } },
  },
})

export default theme
