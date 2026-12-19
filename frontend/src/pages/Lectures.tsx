import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { lectures, contact } from '../content/site'
import { green, cream, greenSoft, lineC, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import lectureHall from '../assets/lecture-hall.jpg'
import party from '../assets/party.jpg'

export default function Lectures() {
  return (
    <>
      <PageHero
        image={lectureHall}
        imagePosition="center 85%"
        title={lectures.heroTitle}
        lead={lectures.heroLead}
        scrim
      />

      {/* ---- the lecture itself: photograph beside the description ---- */}
      <Box component="section" aria-labelledby="featured-title" sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: { xs: 3.5, md: 7 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography id="featured-title" variant="h2" sx={{ color: green, mb: 1.5 }}>
                {lectures.featured.title}
              </Typography>
              <Typography
                sx={{
                  color: greenSoft,
                  fontSize: { xs: '1.0625rem', md: '1.25rem' },
                  fontWeight: 600,
                  mb: { xs: 3, md: 3.5 },
                }}
              >
                {lectures.featured.subtitle}
              </Typography>
              {lectures.featured.paras.map((p) => (
                <Typography key={p} sx={{ color: 'text.secondary', mb: 2.5, maxWidth: textMax }}>
                  {p}
                </Typography>
              ))}
            </Box>
            <Box
              component="img"
              src={party}
              alt={lectures.featured.imageAlt}
              loading="lazy"
              width={1200}
              height={800}
              sx={{
                width: '100%',
                height: 'auto',
                aspectRatio: '3 / 2',
                objectFit: 'cover',
                borderRadius: '6px',
                display: 'block',
              }}
            />
          </Box>
        </Container>
      </Box>

      {/* ---- the two audiences ---- */}
      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: { xs: 4, md: 7 },
            }}
          >
            {lectures.cards.map((c) => (
              <Box key={c.title}>
                <Typography variant="h3" component="h2" sx={{ color: green, mb: 2 }}>
                  {c.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', maxWidth: textMax }}>{c.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- what the lecture covers: a plain numbered list ---- */}
      <Box component="section" aria-labelledby="topics-title" sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 900, mx: 'auto' }}>
            <Typography id="topics-title" variant="h2" sx={{ color: green, mb: { xs: 3.5, md: 5 } }}>
              {lectures.topicsTitle}
            </Typography>
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: { xs: 2.5, md: 3 } }}>
              {lectures.topics.map((t, i) => (
                <Box
                  key={t}
                  component="li"
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr',
                    gap: { xs: 2, md: 3 },
                    alignItems: 'baseline',
                    borderBottom: `1px solid ${lineC}`,
                    pb: { xs: 2.5, md: 3 },
                    '&:last-of-type': { borderBottom: 0, pb: 0 },
                  }}
                >
                  <Typography aria-hidden sx={{ color: greenSoft, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                    {String(i + 1).padStart(2, '0')}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary' }}>{t}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ---- the experience behind the lecture ---- */}
      <Box component="section" aria-labelledby="credentials-title" sx={{ py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 900, mx: 'auto' }}>
            <Typography id="credentials-title" variant="h2" sx={{ color: green, mb: 3 }}>
              {lectures.credentials.title}
            </Typography>
            {lectures.credentials.paras.map((p) => (
              <Typography key={p} sx={{ color: 'text.secondary', mb: 2.5, maxWidth: textMax }}>
                {p}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- practical information, and the booking call ---- */}
      <Box component="section" aria-labelledby="practical-title" sx={{ bgcolor: green, color: '#fff', py: sectionPy }}>
        <Container>
          <Typography id="practical-title" variant="h2" sx={{ mb: { xs: 4, md: 6 } }}>
            {lectures.practical.title}
          </Typography>
          <Box
            component="dl"
            sx={{
              m: 0,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 3.5, md: 6 },
            }}
          >
            {lectures.practical.items.map((it) => (
              <Box key={it.term}>
                <Box component="dt" sx={{ fontWeight: 600, fontSize: '1rem', opacity: 0.75, mb: 1 }}>
                  {it.term}
                </Box>
                <Box component="dd" sx={{ m: 0, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, lineHeight: 1.6 }}>
                  {it.detail}
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: { xs: 5, md: 7 } }}>
            <Button variant="contained" color="secondary" href={contact.phoneHref}>
              {lectures.cta}
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  )
}
