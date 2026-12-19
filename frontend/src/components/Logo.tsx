import Box from '@mui/material/Box'
import { contact } from '../content/site'
import logo from '../assets/logo.svg'

/** The supplied logotype: the name, a hairline, then the GL monogram at the
 *  right. It is one piece of artwork, so the lockup never reflows.
 *  The artwork is white - for a light background, change the SVG's `fill`.
 *  `alt` carries the name, so it also names the link that wraps this. */
export default function Logo() {
  return (
    <Box
      component="img"
      src={logo}
      alt={`${contact.name}, ${contact.role}`}
      width={250}
      height={50}
      /* flexShrink:0 - without it the header's flex row squashes the artwork
       * horizontally instead of leaving it alone. The width is set rather
       * than the height so the artwork scales with the viewport: on a 320px
       * phone the logo, the phone number and the menu button have to share
       * one line, and a fixed 180px logo cannot leave room for them.
       * Height follows from the 5:1 artwork, so desktop is unchanged at 48px. */
      sx={{
        display: 'block',
        flexShrink: 0,
        width: { xs: 'clamp(115px, 36vw, 180px)', md: 240 },
        height: 'auto',
      }}
    />
  )
}
