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
      // flexShrink:0 - without it the header's flex row squashes the artwork
      // horizontally on a narrow phone instead of leaving it alone
      sx={{ display: 'block', flexShrink: 0, height: { xs: 36, md: 48 }, width: 'auto' }}
    />
  )
}
