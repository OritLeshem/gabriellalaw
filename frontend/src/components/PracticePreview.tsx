import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { home } from '../content/site'
import { green, greenSoft, cream, fonts, sectionPy, textMax } from '../theme/theme'

/** the three practice areas, set in type alone: an understated serif numeral,
 *  the heading and the link. No photographs - the images used here were already
 *  working elsewhere on the site, and repeating them made the page look stock. */
export default function PracticePreview() {
  const { title, lead, items, linkLabel } = home.practicePreview
  return (
    <Box
      component="section"
      aria-labelledby="practice-preview-title"
      // the introduction above ends on its own full section padding, and both
      // bands are the same cream, so a second full padding here only opened a
      // dead stretch of background. The top is trimmed; the foot is not.
      sx={{ bgcolor: cream, pt: { xs: 7, md: 2.5 }, pb: sectionPy }}
    >
      <Container>
        <Typography id="practice-preview-title" variant="h2" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: textMax, mb: { xs: 3.5, md: 5 } }}>
          {lead}
        </Typography>

        <Box
          component="ol"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            // the whitespace is the design here: nothing else separates the columns
            columnGap: { md: 7 },
            rowGap: { xs: 4, md: 0 },
          }}
        >
          {items.map((it, i) => (
            <Box component="li" key={it.title}>
              <Box
                component={RouterLink}
                to={it.to}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  color: 'inherit',
                  '&:hover .preview-link': { color: green },
                  '&:hover .preview-numeral': { opacity: 0.85 },
                }}
              >
                <Box
                  className="preview-numeral"
                  aria-hidden
                  sx={{
                    fontFamily: fonts.serif,
                    fontWeight: 400,
                    fontSize: 'clamp(2.5rem, 4.4vw, 3.5rem)',
                    lineHeight: 1,
                    color: greenSoft,
                    opacity: 0.55,
                    fontVariantNumeric: 'tabular-nums',
                    mb: { xs: 2, md: 2.5 },
                    transition: 'opacity .25s',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </Box>
                <Typography
                  variant="h3"
                  component="h3"
                  sx={{ color: green, mb: { xs: 2, md: 2.5 }, fontSize: { xs: '1.3rem', md: '1.5rem' } }}
                >
                  {it.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 } }}>{it.body}</Typography>
                {/* pushed to the foot so the three links sit on one line */}
                <Box
                  className="preview-link"
                  sx={{
                    mt: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    minHeight: 44,
                    color: greenSoft,
                    fontWeight: 600,
                    transition: 'color .25s',
                  }}
                >
                  {linkLabel}
                  <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
