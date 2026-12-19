import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { home } from '../content/site'
import { green, greenSoft, cream, sectionPy, textMax } from '../theme/theme'
import PracticePreview from '../components/PracticePreview'
import MediaPreview from '../components/MediaPreview'
import FaqSection from '../components/FaqSection'
import CtaBand from '../components/CtaBand'
import boardroom from '../assets/hero-boardroom-v2.webp'
import gabi from '../assets/gabi.webp'

// the home hero stands on its own and is taller than the inner pages' band:
// it is the first thing on the site, so the photograph gets room. minHeight
// only - the band grows if the type needs more.
const HOME_HERO = { xs: 460, sm: 480, md: 520 }

export default function Home() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          minHeight: HOME_HERO,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#fff',
          overflow: 'hidden',
          py: { xs: 7, md: 9 },
        }}
      >
        <Box
          aria-hidden
          sx={{
            // the wall above the windows is cropped out of the file itself, so
            // the band simply shows the photograph as it is
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${boardroom})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* green wash over the top and the middle only, so white type reads
            against the lit tabletop while the lower photograph keeps its colour */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 85% 70% at 50% 46%, rgba(10,44,37,0.58) 0%, rgba(10,44,37,0.28) 56%, rgba(10,44,37,0) 100%), ' +
              'linear-gradient(to bottom, rgba(14,59,50,0.58) 0%, rgba(14,59,50,0.32) 46%, rgba(14,59,50,0.06) 78%, rgba(14,59,50,0) 100%)',
          }}
        />
        <Container sx={{ position: 'relative' }}>
          <Typography variant="h1" sx={{ whiteSpace: 'pre-line', maxWidth: 900, mx: 'auto' }}>
            {home.heroTitle}
          </Typography>
          <Typography
            component="p"
            sx={{
              mt: { xs: 3, md: 3.5 },
              fontSize: { xs: '1.25rem', md: '1.625rem' },
              fontWeight: 700,
              lineHeight: 1.3,
            }}
          >
            {home.heroName}
          </Typography>
          <Typography
            component="p"
            sx={{
              mt: { xs: 1.5, md: 2 },
              maxWidth: textMax,
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.7,
              opacity: 0.92,
            }}
          >
            {home.heroCredential.map((line, j, all) => (
              <Box
                key={line}
                component="span"
                sx={{ display: 'block', mb: j < all.length - 1 ? { xs: 0.5, md: 0.75 } : 0 }}
              >
                {line}
              </Box>
            ))}
          </Typography>
          <Typography
            sx={{
              mt: { xs: 2.5, md: 3 },
              maxWidth: textMax,
              mx: 'auto',
              fontSize: { xs: '1.0625rem', md: '1.25rem' },
              fontWeight: 600,
            }}
          >
            {home.heroClosing}
          </Typography>
        </Container>
      </Box>

      {/* ---------------- personal introduction ---------------- */}
      <Box component="section" aria-labelledby="intro-title" sx={{ bgcolor: cream, overflow: 'hidden' }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr' },
              // the text column's own pb already supplies the mobile step down to
              // the portrait, so only the desktop column gap is set here
              gap: { xs: 2, md: 7 },
              // the two columns are centred against each other: the text group
              // sits level with the portrait rather than riding above it
              alignItems: 'center',
            }}
          >
            {/* ---- text: the right column in RTL ---- */}
            <Box
              sx={{
                // equal top and bottom, so 'centred' really is centred
                pt: sectionPy,
                pb: { xs: 2, md: 11 },
                alignSelf: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                // the green brushstroke of the design: a rule inset top and
                // bottom, on the inline-end (left) edge of the text column
                position: 'relative',
                '&::before': {
                  content: '""',
                  display: { xs: 'none', md: 'block' },
                  position: 'absolute',
                  insetInlineEnd: 0,
                  top: '15%',
                  bottom: '15%',
                  width: '2px',
                  bgcolor: greenSoft,
                },
              }}
            >
              <Box sx={{ paddingInlineEnd: { md: 5 } }}>
                <Typography id="intro-title" variant="h2" sx={{ color: green, mb: 1 }}>
                  {home.introName}
                </Typography>
                <Typography
                  sx={{
                    letterSpacing: '0.3em',
                    fontWeight: 600,
                    color: greenSoft,
                    fontSize: '1rem',
                    mb: { xs: 3.5, md: 5 },
                  }}
                >
                  {home.introRole}
                </Typography>
                {home.introBody.map((p, i) => (
                  <Typography
                    key={p}
                    sx={{
                      color: 'text.secondary',
                      maxWidth: textMax,
                      mb: i < home.introBody.length - 1 ? { xs: 2, md: 2.5 } : 0,
                    }}
                  >
                    {p}
                  </Typography>
                ))}

                <Box
                  component={RouterLink}
                  to={home.introLink.to}
                  sx={{
                    mt: { xs: 3.5, md: 4.5 },
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    minHeight: 44,
                    color: green,
                    fontWeight: 600,
                    '&:hover': { color: greenSoft },
                  }}
                >
                  {home.introLink.label}
                  <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
                </Box>
              </Box>
            </Box>

            {/* ---- portrait: the left column, standing on the band's foot ---- */}
            <Box
              sx={{
                position: 'relative',
                minHeight: { xs: 320, md: 430 },
                display: 'flex',
                // the text column is the taller of the two, so centring it does
                // nothing on its own - it is the portrait that has to move.
                // She now sits level with the middle of the text instead of
                // standing on the foot of the band.
                alignItems: { xs: 'flex-end', md: 'center' },
                // in RTL flex-end resolves to the LEFT edge, where the design puts her
                justifyContent: { xs: 'center', md: 'flex-end' },
              }}
            >
              <Box
                component="img"
                src={gabi}
                alt="עו״ד גבריאלה ליברמן"
                loading="lazy"
                width={1100}
                height={904}
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'block',
                  width: { xs: 'min(300px, 100%)', md: '122%' },
                  height: 'auto',
                  maxWidth: { md: 'none' },
                  // in RTL the page's left edge is inline-END
                  marginInlineEnd: { md: '-22%' },
                  marginBottom: { xs: '-8px', md: 0 },
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      <PracticePreview />
      <MediaPreview />
      <FaqSection title={home.faqTitle} />
      <CtaBand text={home.closing.title} supporting={home.closing.body} />
    </>
  )
}
