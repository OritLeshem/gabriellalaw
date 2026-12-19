import { createTheme } from '@mui/material/styles'

// ---- palette ----
export const green = '#0E3B32' // deep forest green: headings, nav, footer, bands
export const greenDeep = '#0A2C25'
export const greenMid = '#1C5A4B'
export const greenSoft = '#276A57' // links and eyebrows on light backgrounds

export const cream = '#F8F4ED' // page background
export const card = '#FFFCF7' // card surface, a shade lighter than the page

export const mint = '#B8DDCC' // interactive: buttons, footer links
export const mintDark = '#A2CFBA' // the same, hovered

export const gold = '#B49A6A' // existing decorative accents only
/** running paragraphs on light backgrounds */
export const bodyText = '#263B35'

export const lineC = 'rgba(14,59,50,0.12)'
export const lineLight = 'rgba(255,255,255,0.20)'

/* Three distinct bands, so the sticky navbar, the closing banner and the
 * footer never read as one dark mass when they meet on screen:
 * navbar `green` -> banner light sage -> footer darker than either. */
export const bannerBg = '#E2EDE6'
export const bannerText = '#0E3B32'
export const footerBg = '#102622'
export const footerText = '#FFFFFF'
export const footerSecondary = '#CEDBD5'

const sans = ['Heebo', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(',')
const serif = ['"Frank Ruhl Libre"', 'Georgia', '"Times New Roman"', 'serif'].join(',')
export const fonts = { sans, serif }

// px -> rem at the 16px root, so the scale below can be read in the same
// units the design spec is written in
const rem = (px: number) => px / 16
/** fluid type: `min` px on the smallest screen, `max` px from the desktop
 *  breakpoint up, interpolated on viewport width in between */
const fluid = (min: number, vw: number, max: number) =>
  `clamp(${rem(min)}rem, ${vw}vw, ${rem(max)}rem)`

/** section rhythm: 48 / 64 / 88px, the spec's vertical padding */
export const sectionPy = { xs: 6, sm: 8, md: 11 }
/** comfortable Hebrew measure for running text */
export const textMax = 720

const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'light',
    primary: { main: green, dark: greenDeep, light: greenMid, contrastText: '#fff' },
    secondary: { main: mint, dark: mintDark, contrastText: green },
    background: { default: cream, paper: card },
    // every running paragraph asks for text.secondary, so bodyText reaches
    // them all from here
    text: { primary: green, secondary: bodyText },
    divider: lineC,
  },
  typography: {
    fontFamily: sans,
    // mobile -> desktop: h1 36/60, h2 30/40, h3 22/26, h4 20/22, body 17/19
    h1: { fontWeight: 700, fontSize: fluid(36, 4.6, 60), lineHeight: 1.2, letterSpacing: '-0.01em' },
    h2: { fontWeight: 600, fontSize: fluid(30, 3.2, 40), lineHeight: 1.3 },
    h3: { fontWeight: 600, fontSize: fluid(22, 2, 26), lineHeight: 1.4 },
    h4: { fontWeight: 500, fontSize: fluid(20, 1.7, 22), lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: fluid(18, 1.5, 21), lineHeight: 1.35 },
    h6: { fontWeight: 600, fontSize: fluid(17, 1.3, 19), lineHeight: 1.35 },
    subtitle1: { fontSize: fluid(17, 1.5, 21), lineHeight: 1.7, fontWeight: 400 },
    body1: { fontWeight: 400, fontSize: fluid(17, 1.3, 19), lineHeight: 1.8 },
    body2: { fontWeight: 400, fontSize: fluid(15, 1.1, 16), lineHeight: 1.8 },
    button: { fontWeight: 600 },
  },
  shape: { borderRadius: 6 },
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
          borderRadius: 6,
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
          // WCAG 2.5.8 - comfortable target on touch
          minHeight: 48,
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
          // 1200px of content on desktop, 20px gutters on a phone
          maxWidth: 1200,
          paddingInline: 'clamp(1.25rem, 4vw, 3rem)',
          '@media (min-width:600px)': { paddingInline: 'clamp(1.25rem, 4vw, 3rem)' },
        },
      },
    },
    MuiLink: { defaultProps: { underline: 'none' } },
  },
})

export default theme
