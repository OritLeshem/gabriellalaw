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
      width={163}
      height={50}
      /* flexShrink:0 - without it the header's flex row squashes the artwork
       * horizontally instead of leaving it alone. The width is set rather
       * than the height so the artwork scales with the viewport: on a 320px
       * phone the logo, the phone number and the menu button have to share
       * one line, and a fixed 180px logo cannot leave room for them.
       * Height follows from the 5:1 artwork, so desktop is unchanged at 48px. */
      /* sized by height, not width: the height is what the eye reads as the
       * logo's size, and setting it this way keeps the lockup the same size
       * on screen whatever the artwork's proportions are. It scales with the
       * viewport so the logo, the phone number and the menu button still
       * share one line on a 320px phone. */
      sx={{
        display: 'block',
        flexShrink: 0,
        height: { xs: 'clamp(23px, 7.2vw, 36px)', md: 48 },
        width: 'auto',
      }}
    />
  )
}
