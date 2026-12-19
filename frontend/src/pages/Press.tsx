import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { press } from '../content/site'
import { green, card, mint, lineC } from '../theme/theme'
import PageHero from '../components/PageHero'
import camera from '../assets/press-camera-v3.jpg'

export default function Press() {
  return (
    <>
      <PageHero image={camera} title={press.heroTitle} lead={press.heroLead} scrim />

      <Box sx={{ py: { xs: 5, md: 8 } }}>
        <Container>
          <Box sx={{ display: 'grid', gap: 2.5, maxWidth: 940, mx: 'auto' }}>
            {press.items.map((p) => {
              const inner = (
                <>
                  <Typography sx={{ color: '#E4002B', fontWeight: 800, fontSize: '1.3rem', mb: 1.25 }}>
                    {p.outlet}
                  </Typography>
                  <Typography
                    variant="h4"
                    component="h2"
                    sx={{ color: green, lineHeight: 1.4, mb: 2.5, fontSize: { xs: '1.2rem', md: '1.5rem' } }}
                  >
                    {p.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2.5 }}>
                    {p.body}
                  </Typography>
                  {p.href && (
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: green, fontWeight: 700 }}>
                      לכתבה המלאה
                      <ArrowBackIcon sx={{ fontSize: 17 }} />
                    </Box>
                  )}
                </>
              )
              const sx = {
                bgcolor: card,
                borderRadius: 4,
                p: { xs: 3, md: 4 },
                border: `1px solid ${lineC}`,
                display: 'block',
                transition: 'transform .25s, box-shadow .25s',
                ...(p.href && {
                  '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 14px 34px rgba(14,59,50,0.1)' },
                }),
              }
              return p.href ? (
                <Link key={p.title} href={p.href} target="_blank" rel="noopener" sx={sx}>
                  {inner}
                </Link>
              ) : (
                <Box key={p.title} sx={sx}>
                  {inner}
                </Box>
              )
            })}

            {/* video card */}
            <Box
              component={press.video.href ? 'a' : 'div'}
              {...(press.video.href
                ? { href: press.video.href, target: '_blank', rel: 'noopener' }
                : {})}
              sx={{
                bgcolor: green,
                color: '#fff',
                borderRadius: 4,
                p: { xs: 2.5, md: 3.5 },
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 2, md: 3 },
                textDecoration: 'none',
              }}
            >
              <Box
                sx={{
                  width: { xs: 54, md: 64 },
                  height: { xs: 54, md: 64 },
                  borderRadius: '50%',
                  bgcolor: mint,
                  color: green,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <PlayArrowIcon sx={{ fontSize: 32, transform: 'scaleX(-1)' }} />
              </Box>
              <Box>
                <Typography sx={{ opacity: 0.75, fontSize: '0.88rem', mb: 0.5 }}>
                  {press.video.outlet}
                </Typography>
                <Typography variant="h5" component="h2" sx={{ lineHeight: 1.4 }}>
                  {press.video.title}
                </Typography>
                <Typography sx={{ mt: 1.25, opacity: 0.88, lineHeight: 1.8, fontSize: '0.97rem' }}>
                  {press.video.body}
                </Typography>
                {press.video.href && (
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, mt: 1, color: mint, fontWeight: 700 }}>
                    לצפייה בסרטון
                    <ArrowBackIcon sx={{ fontSize: 16 }} />
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

    </>
  )
}
