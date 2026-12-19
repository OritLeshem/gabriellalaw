import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { green, sectionPy } from '../theme/theme'

/** closing statement band - words only, no form and no new contact route.
 *  `supporting` is optional, so the existing single-line usages keep working. */
export default function CtaBand({
  text,
  supporting,
  attribution,
}: {
  /** one string, or one entry per line when the breaks have to hold */
  text: string | string[]
  /** a quieter line under the statement */
  supporting?: string
  /** a name under a quote */
  attribution?: string
}) {
  return (
    <Box component="section" sx={{ bgcolor: green, color: '#fff', py: sectionPy }}>
      <Container>
        <Box sx={{ maxWidth: 820, mx: 'auto', textAlign: 'center' }}>
          <Typography variant="h3" component="p">
            {(Array.isArray(text) ? text : [text]).map((line, j, all) => (
              // each line is its own block, so it always starts on a new row
              <Box
                key={line}
                component="span"
                sx={{ display: 'block', mb: j < all.length - 1 ? { xs: 0.5, md: 0.75 } : 0 }}
              >
                {line}
              </Box>
            ))}
          </Typography>
          {supporting && (
            <Typography sx={{ mt: 2.5, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, lineHeight: 1.8, opacity: 0.9 }}>
              {supporting}
            </Typography>
          )}
          {attribution && (
            <Typography sx={{ mt: 3, fontSize: '1rem', fontWeight: 600, opacity: 0.8 }}>
              {attribution}
            </Typography>
          )}
        </Box>
      </Container>
    </Box>
  )
}
