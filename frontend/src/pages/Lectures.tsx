import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { lectures, contact } from '../content/site'
import { green, cream, greenSoft, lineC, fonts, sectionPy, textMax, bannerBg, bannerText } from '../theme/theme'
import PageHero from '../components/PageHero'
import lectureHall from '../assets/gabi-lecture.webp'

export default function Lectures() {
  return (
    <>
      <PageHero
        image={lectureHall}
        /* the photograph is nearly square while the hero band is wide, so the
           band's height is what decides how much of it survives the crop: at
           440px only a third showed. 680px shows about three fifths, which is
           what it takes to hold her and the audience in the same frame, and
           5% keeps the top of that slice on her rather than above her. */
        height={780}
        imageY="2%"
        title={lectures.heroTitle}
        lead={lectures.heroLead}
        scrim="strong"
      />

      {/* ---- the lecture itself: the title carries it, set as display type ---- */}
      <Box component="section" aria-labelledby="featured-title" sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' },
              gap: { xs: 4, md: 7 },
              alignItems: 'start',
            }}
          >
            <Box>
              <Typography
                id="featured-title"
                variant="h2"
                sx={{
                  color: green,
                  fontFamily: fonts.serif,
                  fontWeight: 700,
                  fontSize: 'clamp(3.25rem, 9vw, 5.5rem)',
                  lineHeight: 1,
                  mb: { xs: 2.5, md: 3 },
                }}
              >
                {lectures.featured.title}
              </Typography>
              <Box aria-hidden sx={{ width: 72, height: '2px', bgcolor: greenSoft, opacity: 0.5, mb: { xs: 2.5, md: 3 } }} />
              <Typography
                sx={{
                  color: greenSoft,
                  fontSize: { xs: '1.0625rem', md: '1.25rem' },
                  fontWeight: 600,
                  maxWidth: 340,
                }}
              >
                {lectures.featured.subtitle}
              </Typography>
            </Box>
            <Box>
              {lectures.featured.paras.map((p, i) => (
                <Typography
                  key={p}
                  sx={{
                    color: 'text.secondary',
                    maxWidth: textMax,
                    mb: i < lectures.featured.paras.length - 1 ? { xs: 2, md: 2.5 } : 0,
                    // the opening lines are the hook of the talk
                    ...(i === 0 && {
                      color: green,
                      fontSize: { xs: '1.125rem', md: '1.3125rem' },
                      lineHeight: 1.7,
                    }),
                  }}
                >
                  {p}
                </Typography>
              ))}
            </Box>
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
                <Typography variant="h3" component="h2" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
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
            <Typography id="credentials-title" variant="h2" sx={{ color: green, mb: { xs: 3.5, md: 5 } }}>
              {lectures.credentials.title}
            </Typography>
            {lectures.credentials.paras.map((p) => (
              <Typography key={p} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 }, maxWidth: textMax }}>
                {p}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---- practical information, and the booking call ---- */}
      {/* the page's closing band: light sage, so it does not merge with the
          dark footer directly beneath it */}
      <Box
        component="section"
        aria-labelledby="practical-title"
        sx={{ bgcolor: bannerBg, color: bannerText, py: sectionPy }}
      >
        <Container>
          <Typography id="practical-title" variant="h2" sx={{ mb: { xs: 3.5, md: 5 } }}>
            {lectures.practical.title}
          </Typography>
          <Box
            component="dl"
            sx={{
              m: 0,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 4, md: 7 },
            }}
          >
            {lectures.practical.items.map((it) => (
              <Box key={it.term}>
                <Box component="dt" sx={{ fontWeight: 600, fontSize: '1rem', color: greenSoft, mb: 1 }}>
                  {it.term}
                </Box>
                <Box component="dd" sx={{ m: 0, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, lineHeight: 1.6 }}>
                  {it.detail}
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: { xs: 5, md: 7 } }}>
            {/* solid green on the sage ground - mint would all but vanish here */}
            <Button variant="contained" color="primary" href={contact.phoneHref}>
              {lectures.cta}
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  )
}
