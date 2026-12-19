import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { press } from '../content/site'
import type { PressItem } from '../content/site'
import { green, greenSoft, lineC, fonts, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import camera from '../assets/press-camera-v3.jpg'

/** outlet and date, the masthead line of a publication */
function Masthead({ item, size }: { item: PressItem; size: 'lead' | 'rest' }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        flexWrap: 'wrap',
        gap: { xs: 1, md: 1.5 },
        mb: size === 'lead' ? 2 : 1.5,
      }}
    >
      <Typography
        component="span"
        sx={{
          color: greenSoft,
          fontWeight: 600,
          letterSpacing: '0.08em',
          fontSize: size === 'lead' ? '1.0625rem' : '1rem',
        }}
      >
        {item.outlet}
      </Typography>
      {item.date && (
        <>
          <Box aria-hidden component="span" sx={{ color: greenSoft, opacity: 0.5 }}>
            ·
          </Box>
          <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
            {item.date}
          </Typography>
        </>
      )}
    </Box>
  )
}

/** the original headline, as the publication ran it. Set apart by a rule and
 *  the serif face rather than quotation marks - the headlines carry their own. */
function Headline({ text }: { text: string }) {
  return (
    <Typography
      sx={{
        color: green,
        fontFamily: fonts.serif,
        fontSize: { xs: '1.0625rem', md: '1.1875rem' },
        lineHeight: 1.6,
        maxWidth: textMax,
        mb: 2.25,
        borderInlineStart: `2px solid ${lineC}`,
        paddingInlineStart: { xs: 2, md: 2.5 },
      }}
    >
      {text}
    </Typography>
  )
}

function SourceLink({ item }: { item: PressItem }) {
  return (
    <Box
      component="a"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.linkLabel} - ${item.title} (נפתח בחלון חדש)`}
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
      {item.linkLabel}
      <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
    </Box>
  )
}

export default function Press() {
  const [lead, ...rest] = press.items
  return (
    <>
      <PageHero image={camera} title={press.heroTitle} lead={press.heroLead} scrim />

      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 940, mx: 'auto' }}>
            {/* the first publication runs as the lead story */}
            <Box component="article" sx={{ pb: { xs: 6, md: 8 }, borderBottom: `1px solid ${lineC}` }}>
              <Masthead item={lead} size="lead" />
              <Typography
                variant="h2"
                component="h2"
                sx={{ color: green, mb: 2, fontSize: { xs: '1.75rem', md: '2.375rem' } }}
              >
                {lead.title}
              </Typography>
              {lead.headline && <Headline text={lead.headline} />}
              <Typography
                sx={{
                  color: 'text.secondary',
                  maxWidth: textMax,
                  mb: 3,
                  fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                }}
              >
                {lead.body}
              </Typography>
              <SourceLink item={lead} />
            </Box>

            {/* the rest, one under the other */}
            <Box sx={{ pt: { xs: 5, md: 7 } }}>
              {rest.map((p, i) => (
                <Box
                  component="article"
                  key={p.title}
                  sx={{
                    ...(i > 0 && {
                      borderTop: `1px solid ${lineC}`,
                      pt: { xs: 5, md: 6 },
                      mt: { xs: 5, md: 6 },
                    }),
                  }}
                >
                  <Masthead item={p} size="rest" />
                  <Typography variant="h3" component="h2" sx={{ color: green, mb: 1.5, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
                    {p.title}
                  </Typography>
                  {p.headline && <Headline text={p.headline} />}
                  <Typography sx={{ color: 'text.secondary', mb: 2.25, maxWidth: textMax }}>{p.body}</Typography>
                  <SourceLink item={p} />
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}
