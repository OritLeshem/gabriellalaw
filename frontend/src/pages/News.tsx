import { useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Collapse from '@mui/material/Collapse'
import ButtonBase from '@mui/material/ButtonBase'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { news, newsTags, newsFilterAll } from '../content/site'
import type { NewsItem } from '../content/site'
import { green, greenSoft, lineC, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import courtroom from '../assets/news-courtroom.webp'

/** a case number mixes Hebrew letters with digits and a separator. <bdi>
 *  isolates it, so the surrounding RTL text cannot reorder its parts. */
function CaseNumber({ value }: { value: string }) {
  return (
    <Box component="bdi" sx={{ unicodeBidi: 'isolate' }}>
      {value}
    </Box>
  )
}

/** one ruling. Collapsed: topic, headline, court, case number and date,
 *  summary, outcome. Expanded: the rest of the text, what can be learned
 *  from it, and the source. */
function Case({ item }: { item: NewsItem }) {
  const [open, setOpen] = useState(false)
  const [lead, ...rest] = item.paras
  const panelId = `case-${item.id}-body`
  // only metadata that exists, so no stray separators appear
  const meta = [item.court, item.date].filter(Boolean)
  // nothing to reveal means no control to reveal it with
  const hasMore = rest.length > 0 || Boolean(item.commentary) || Boolean(item.sourceUrl)

  return (
    <Box component="article" sx={{ borderBottom: `1px solid ${lineC}`, py: { xs: 4, md: 5 }, '&:first-of-type': { pt: 0 } }}>
      <Typography sx={{ color: greenSoft, fontWeight: 600, letterSpacing: '0.06em', mb: 1.25 }}>
        {item.kind}
      </Typography>

      <Typography variant="h3" component="h2" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
        {item.title}
      </Typography>

      {(meta.length > 0 || item.caseNumber) && (
        <Typography variant="body2" component="p" sx={{ color: 'text.secondary', mb: 1.5 }}>
          {item.court}
          {item.court && item.caseNumber && ' · '}
          {item.caseNumber && <CaseNumber value={item.caseNumber} />}
          {(item.court || item.caseNumber) && item.date && ' · '}
          {item.date}
        </Typography>
      )}

      <Typography sx={{ color: 'text.secondary', maxWidth: textMax }}>{lead}</Typography>

      {/* the outcome is a fact about the case, not a headline */}
      <Typography variant="body2" sx={{ color: green, fontWeight: 600, mt: 2 }}>
        {item.outcome}
      </Typography>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box id={panelId} sx={{ pt: 2.5 }}>
          {rest.map((t) => (
            <Typography key={t} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 }, maxWidth: textMax }}>
              {t}
            </Typography>
          ))}

          {item.commentary && (
            <Box sx={{ mt: { xs: 1, md: 1.5 } }}>
              <Typography component="h3" sx={{ color: green, fontWeight: 600, fontSize: '1.0625rem', mb: 1 }}>
                {news.commentaryTitle}
              </Typography>
              <Typography sx={{ color: 'text.secondary', maxWidth: textMax }}>{item.commentary}</Typography>
            </Box>
          )}

          {/* the link lives outside every button, never nested in one */}
          {item.sourceUrl && (
            <Box
              component="a"
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.sourceLabel ?? news.sourceLabel} - ${item.title} (נפתח בחלון חדש)`}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                minHeight: 44,
                mt: { xs: 2, md: 2.5 },
                color: greenSoft,
                fontWeight: 600,
                '&:hover': { color: green },
              }}
            >
              {item.sourceLabel ?? news.sourceLabel}
              <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
            </Box>
          )}
        </Box>
      </Collapse>

      {hasMore && (
        <Box sx={{ mt: 2 }}>
          <ButtonBase
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            sx={{
              color: greenSoft,
              fontWeight: 600,
              gap: 0.5,
              minHeight: 44,
              px: 0.5,
              borderRadius: '6px',
              '&:hover': { color: green },
              '&:focus-visible': { outline: `2px solid ${greenSoft}`, outlineOffset: 2 },
            }}
          >
            {open ? news.readLess : news.readMore}
            <ExpandMoreIcon
              aria-hidden
              sx={{ fontSize: 20, transition: 'transform .25s', transform: open ? 'rotate(180deg)' : 'none' }}
            />
          </ButtonBase>
        </Box>
      )}
    </Box>
  )
}

export default function News() {
  const [active, setActive] = useState<string>(newsFilterAll)
  const filters = [newsFilterAll, ...newsTags]
  const shown = useMemo(
    () => (active === newsFilterAll ? news.items : news.items.filter((i) => i.tags.includes(active as never))),
    [active],
  )

  return (
    <>
      <PageHero
        image={courtroom}
        imagePosition="center 20%"
        title={news.heroTitle}
        lead={news.heroLead}
        scrim="strong"
      />

      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 940, mx: 'auto' }}>
            <Typography
              sx={{ color: 'text.secondary', maxWidth: textMax, mb: { xs: 4, md: 5 }, fontSize: { xs: '1.0625rem', md: '1.1875rem' } }}
            >
              {news.intro}
            </Typography>

            <Box
              role="group"
              aria-label={news.filterLegend}
              sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1, md: 1.25 }, mb: { xs: 4, md: 5 } }}
            >
              {filters.map((f) => {
                const on = f === active
                return (
                  <Button
                    key={f}
                    onClick={() => setActive(f)}
                    aria-pressed={on}
                    disableElevation
                    sx={{
                      minHeight: 44,
                      px: 2,
                      borderRadius: 999,
                      fontWeight: 600,
                      fontSize: '0.9375rem',
                      border: `1px solid ${on ? green : lineC}`,
                      bgcolor: on ? green : 'transparent',
                      color: on ? '#fff' : green,
                      '&:hover': { bgcolor: on ? green : 'rgba(14,59,50,0.06)' },
                      '&:focus-visible': { outline: `2px solid ${greenSoft}`, outlineOffset: 2 },
                    }}
                  >
                    {f}
                  </Button>
                )
              })}
            </Box>

            {/* screen readers hear the list change; sighted users see it */}
            <Box
              aria-live="polite"
              sx={{
                // the standard screen-reader-only box. Note `1px`, not `1`:
                // in MUI's sx a bare 1 means 100%, which overflowed the page.
                position: 'absolute',
                width: '1px',
                height: '1px',
                p: 0,
                m: '-1px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                clipPath: 'inset(50%)',
                border: 0,
              }}
            >
              {`${shown.length} פריטים`}
            </Box>

            {/* a stable id as key: filtering can never carry one article's
                open state over to another */}
            {shown.map((item) => (
              <Case key={item.id} item={item} />
            ))}

            <Box sx={{ mt: { xs: 4, md: 5 } }}>
              {news.disclaimer.map((line) => (
                <Typography
                  key={line}
                  variant="body2"
                  sx={{ color: 'text.secondary', maxWidth: textMax, mb: { xs: 1.5, md: 2 } }}
                >
                  {line}
                </Typography>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}
