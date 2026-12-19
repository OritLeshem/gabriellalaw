import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { bannerBg, bannerText } from '../theme/theme'

/** closing statement band - words only, no form and no new contact route.
 *  Light sage, so it separates the dark navbar above from the dark footer
 *  below instead of merging with them. `supporting` is optional, so the
 *  existing single-line usages keep working. */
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
    <Box
      component="section"
      sx={{ bgcolor: bannerBg, color: bannerText, textAlign: 'center', py: { xs: 6, md: 9 } }}
    >
      <Container>
        <Typography
          component="p"
          sx={{
            fontSize: { xs: '26px', md: '36px' },
            fontWeight: 600,
            lineHeight: 1.35,
            maxWidth: '850px',
            mx: 'auto',
          }}
        >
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
          <Typography
            sx={{
              fontSize: { xs: '17px', md: '19px' },
              fontWeight: 400,
              lineHeight: 1.75,
              maxWidth: '720px',
              mx: 'auto',
              mt: 2,
            }}
          >
            {supporting}
          </Typography>
        )}
        {attribution && (
          <Typography sx={{ mt: 3, fontSize: '16px', fontWeight: 600, opacity: 0.72 }}>
            {attribution}
          </Typography>
        )}
      </Container>
    </Box>
  )
}
