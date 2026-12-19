import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { home, press } from '../content/site'
import { green, greenSoft, cream, lineC, sectionPy, textMax } from '../theme/theme'

/** the publications, read straight off press.items - no second copy of the data */
export default function MediaPreview() {
  const { title, lead, linkLabel, to } = home.mediaPreview
  return (
    <Box component="section" aria-labelledby="media-preview-title" sx={{ bgcolor: cream, py: sectionPy }}>
      <Container>
        <Typography id="media-preview-title" variant="h2" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: textMax, mb: { xs: 3.5, md: 5 } }}>{lead}</Typography>

        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: { xs: 3.5, md: 4 } }}>
          {press.items.map((p) => (
            <Box
              key={p.title}
              component="li"
              sx={{
                borderTop: `1px solid ${lineC}`,
                pt: { xs: 3, md: 3.5 },
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '160px 1fr' },
                gap: { xs: 1, md: 4 },
                alignItems: 'baseline',
              }}
            >
              <Box>
                <Typography sx={{ color: greenSoft, fontWeight: 600, letterSpacing: '0.08em' }}>
                  {p.outlet}
                </Typography>
                {p.date && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                    {p.date}
                  </Typography>
                )}
              </Box>
              <Box>
                <Typography variant="h3" component="h3" sx={{ color: green, fontSize: { xs: '1.25rem', md: '1.4rem' }, mb: { xs: 2, md: 2.5 } }}>
                  {p.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 }, maxWidth: textMax }}>{p.body}</Typography>
                <Box
                  component="a"
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    color: greenSoft,
                    fontWeight: 600,
                    minHeight: 44,
                    '&:hover': { color: green },
                  }}
                >
                  {p.linkLabel}
                  <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          component={RouterLink}
          to={to}
          sx={{
            mt: { xs: 4, md: 5 },
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            color: green,
            fontWeight: 600,
            minHeight: 44,
            '&:hover': { color: greenSoft },
          }}
        >
          {linkLabel}
          <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
        </Box>
      </Container>
    </Box>
  )
}
