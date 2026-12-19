import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { press, showProsecutionArchive } from '../content/site'
import type { PressArticle } from '../content/site'
import { green, greenSoft, card, cream, lineC, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import camera from '../assets/press-camera-v3.jpg'

/* the type scale of this page, in one place. Desktop is `md`, mobile is `xs`. */
const titleFeatured = { xs: '1.4375rem', md: '1.6875rem' } // 23 / 27
const titleCurrent = { xs: '1.375rem', md: '1.5625rem' } //  22 / 25
const titleArchive = { xs: '1.25rem', md: '1.4375rem' } //   20 / 23
const bodySize = { xs: '1.0625rem', md: '1.125rem' } //      17 / 18
const outletSize = { xs: '1.0625rem', md: '1.125rem' } //    17 / 18
const metaSize = { xs: '0.875rem', md: '0.9375rem' } //      14 / 15

/** the kicker a newspaper sets above a headline: what the piece is about */
function Category({ text }: { text: string }) {
  return (
    <Typography
      component="p"
      sx={{ color: greenSoft, fontSize: metaSize, letterSpacing: '0.06em', mb: { xs: 1, md: 1.25 } }}
    >
      {text}
    </Typography>
  )
}

/** publication and date. <time> carries the machine-readable date, because the
 *  Hebrew reading of it is not a date format the element accepts. */
function Masthead({ a, compact = false }: { a: PressArticle; compact?: boolean }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        flexWrap: 'wrap',
        gap: { xs: 1, md: 1.25 },
        mb: compact ? { xs: 1.5, md: 2 } : { xs: 2, md: 2.5 },
      }}
    >
      <Typography component="span" sx={{ color: green, fontWeight: 700, fontSize: outletSize }}>
        {a.outlet}
      </Typography>
      <Box aria-hidden component="span" sx={{ color: greenSoft, opacity: 0.45 }}>
        ·
      </Box>
      <Typography
        component="time"
        dateTime={a.iso}
        sx={{ color: 'text.secondary', fontSize: metaSize, opacity: 0.85 }}
      >
        {a.date}
      </Typography>
    </Box>
  )
}

/** every link out of this page: new tab, and the title spoken with the label so
 *  the destination is clear out of context */
function OutLink({
  href,
  label,
  title,
  strong = false,
}: {
  href: string
  label: string
  title: string
  strong?: boolean
}) {
  return (
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} - ${title} (נפתח בחלון חדש)`}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        minHeight: 44,
        color: greenSoft,
        fontWeight: strong ? 600 : 500,
        fontSize: strong ? undefined : metaSize,
        '&:hover': { color: green },
      }}
    >
      {label}
      <ArrowBackIcon sx={{ fontSize: strong ? 17 : 15 }} aria-hidden />
    </Box>
  )
}

/** the links of one article, all starting at the same edge */
function Links({ a }: { a: PressArticle }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: { xs: 2.5, md: 3.5 } }}>
      <OutLink href={a.href} label={a.linkLabel} title={a.title} strong />
      {a.secondaryLink && <OutLink href={a.secondaryLink.href} label={a.secondaryLink.label} title={a.title} />}
      {a.videoLink && <OutLink href={a.videoLink.href} label={a.videoLink.label} title={a.title} />}
    </Box>
  )
}

function Body({ a, compact = false }: { a: PressArticle; compact?: boolean }) {
  return (
    <Box sx={{ mb: compact ? { xs: 2, md: 2.5 } : { xs: 2.5, md: 3 } }}>
      {a.body.map((para, i, all) => (
        <Typography
          key={para}
          sx={{
            color: 'text.secondary',
            fontSize: bodySize,
            maxWidth: textMax,
            mb: i < all.length - 1 ? { xs: 1.5, md: 2 } : 0,
          }}
        >
          {para}
        </Typography>
      ))}
    </Box>
  )
}

/** a publication from the current practice: a sheet of paper on the page.
 *  The one Gabi is named in sits on a slightly larger sheet, in slightly
 *  larger type - the only difference between them. */
function CurrentArticle({ a }: { a: PressArticle }) {
  const lead = a.featured === true
  return (
    <Box
      component="article"
      sx={{
        bgcolor: card,
        border: `1px solid ${lead ? 'rgba(14,59,50,0.2)' : lineC}`,
        borderRadius: 1,
        p: lead ? { xs: 3, sm: 4, md: 5.5 } : { xs: 2.5, sm: 3.5, md: 4.5 },
      }}
    >
      <Category text={a.category} />
      <Typography
        variant="h3"
        component="h3"
        sx={{ color: green, fontSize: lead ? titleFeatured : titleCurrent, mb: { xs: 1.5, md: 2 } }}
      >
        {a.title}
      </Typography>
      <Masthead a={a} />
      <Body a={a} />
      <Links a={a} />
    </Box>
  )
}

/** a publication from the prosecution years: no sheet, a hairline above it,
 *  and smaller type - plainly the record behind the current work, not it */
function ArchiveArticle({ a }: { a: PressArticle }) {
  return (
    <Box component="article" sx={{ borderTop: `1px solid ${lineC}`, pt: { xs: 3, md: 3.5 } }}>
      <Category text={a.category} />
      <Typography
        variant="h4"
        component="h4"
        sx={{ color: green, fontSize: titleArchive, mb: { xs: 1.5, md: 1.75 } }}
      >
        {a.title}
      </Typography>
      <Masthead a={a} compact />
      <Body a={a} compact />
      <Links a={a} />
    </Box>
  )
}

/** the paragraphs that open a section */
function Intro({ lines }: { lines: string[] }) {
  return (
    <Box sx={{ mb: { xs: 4.5, md: 6 } }}>
      {lines.map((para, i, all) => (
        <Typography
          key={para}
          sx={{
            color: 'text.secondary',
            fontSize: bodySize,
            maxWidth: textMax,
            mb: i < all.length - 1 ? { xs: 2, md: 2.5 } : 0,
          }}
        >
          {para}
        </Typography>
      ))}
    </Box>
  )
}

export default function Press() {
  const { heroTitle, heroLead, currentPractice, prosecutionArchive, closing } = press
  return (
    <>
      <PageHero image={camera} title={heroTitle} lead={heroLead} scrim="full" />

      <Box component="section" aria-labelledby="press-current" sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 940, mx: 'auto' }}>
            <Typography id="press-current" variant="h2" sx={{ color: green, mb: { xs: 2.5, md: 3 } }}>
              {currentPractice.title}
            </Typography>
            <Intro lines={currentPractice.introduction} />
            <Box sx={{ display: 'grid', gap: { xs: 3, md: 4 } }}>
              {currentPractice.articles.map((a) => (
                <CurrentArticle key={a.id} a={a} />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* held back until the historical surname and her part in these files are
          confirmed - flip showProsecutionArchive in site.ts to publish it */}
      {showProsecutionArchive && (
        <Box
          component="section"
          aria-labelledby="press-archive"
          sx={{ bgcolor: cream, pt: 0, pb: sectionPy, borderTop: `1px solid ${lineC}` }}
        >
          <Container>
            <Box sx={{ maxWidth: 940, mx: 'auto', pt: sectionPy }}>
              <Typography id="press-archive" variant="h2" sx={{ color: green, mb: { xs: 2.5, md: 3 } }}>
                {prosecutionArchive.title}
              </Typography>
              <Intro lines={prosecutionArchive.introduction} />
              <Typography
                variant="h3"
                component="h3"
                sx={{ color: green, fontSize: titleCurrent, mb: { xs: 3, md: 3.5 } }}
              >
                {prosecutionArchive.subtitle}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  columnGap: { md: 6 },
                  rowGap: { xs: 3.5, md: 5 },
                }}
              >
                {prosecutionArchive.articles.map((a) => (
                  <ArchiveArticle key={a.id} a={a} />
                ))}
              </Box>
            </Box>
          </Container>
        </Box>
      )}

      <CtaBand text={closing.title} supporting={closing.body} />
    </>
  )
}
