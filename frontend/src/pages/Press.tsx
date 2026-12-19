import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { press } from '../content/site'
import { green, greenSoft, lineC, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import camera from '../assets/press-camera-v3.jpg'

export default function Press() {
  return (
    <>
      <PageHero image={camera} title={press.heroTitle} lead={press.heroLead} scrim />

      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, maxWidth: 940, mx: 'auto' }}>
            {press.items.map((p) => (
              <Box
                component="li"
                key={p.title}
                sx={{
                  borderBottom: `1px solid ${lineC}`,
                  py: { xs: 4, md: 5 },
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '160px 1fr' },
                  gap: { xs: 1.25, md: 4 },
                  alignItems: 'baseline',
                  '&:first-of-type': { pt: 0 },
                }}
              >
                <Box>
                  <Typography sx={{ color: greenSoft, fontWeight: 600, letterSpacing: '0.08em' }}>
                    {p.outlet}
                  </Typography>
                  {/* the date element only exists when there is a verified date */}
                  {'date' in p && (p as { date?: string }).date && (
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      {(p as { date?: string }).date}
                    </Typography>
                  )}
                </Box>
                <Box>
                  <Typography variant="h3" component="h2" sx={{ color: green, mb: 1.5 }}>
                    {p.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2.25, maxWidth: textMax }}>{p.body}</Typography>
                  <Box
                    component="a"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.linkLabel} - ${p.title} (נפתח בחלון חדש)`}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      minHeight: 44,
                      color: greenSoft,
                      fontWeight: 600,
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
        </Container>
      </Box>
    </>
  )
}
