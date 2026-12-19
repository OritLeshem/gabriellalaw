import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Collapse from '@mui/material/Collapse'
import ButtonBase from '@mui/material/ButtonBase'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { news } from '../content/site'
import type { NewsItem } from '../content/site'
import { green, greenSoft, lineC, sectionPy, textMax } from '../theme/theme'
import PageHero from '../components/PageHero'
import courtroom from '../assets/news-courtroom.webp'

/** one ruling. Reading order: topic, headline, court and date when known,
 *  summary, outcome, then the full text behind a toggle. */
function Case({ item, index }: { item: NewsItem; index: number }) {
  const [open, setOpen] = useState(false)
  const [lead, ...rest] = item.paras
  const panelId = `case-${index}-body`
  const meta = [item.court, item.date].filter(Boolean).join(' · ')

  return (
    <Box component="article" sx={{ borderBottom: `1px solid ${lineC}`, py: { xs: 4, md: 5 }, '&:first-of-type': { pt: 0 } }}>
      <Typography sx={{ color: greenSoft, fontWeight: 600, letterSpacing: '0.06em', mb: 1.25 }}>
        {item.kind}
      </Typography>

      <Typography variant="h3" component="h2" sx={{ color: green, mb: { xs: 2, md: 2.5 } }}>
        {item.title}
      </Typography>

      {/* court and date appear only where the data exists */}
      {meta && (
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>
          {meta}
        </Typography>
      )}

      <Typography sx={{ color: 'text.secondary', maxWidth: textMax }}>{lead}</Typography>

      {/* the sum is a fact about the case, not a headline */}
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
            <Typography sx={{ color: green, mt: 1, maxWidth: textMax }}>{item.commentary}</Typography>
          )}
        </Box>
      </Collapse>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3, mt: 2 }}>
        {rest.length > 0 && (
          <ButtonBase
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            sx={{ color: greenSoft, fontWeight: 600, gap: 0.5, minHeight: 44, px: 0.5, borderRadius: '6px' }}
          >
            {open ? news.readLess : news.readMore}
            <ExpandMoreIcon
              aria-hidden
              sx={{ fontSize: 20, transition: 'transform .25s', transform: open ? 'rotate(180deg)' : 'none' }}
            />
          </ButtonBase>
        )}
        {item.sourceUrl && (
          <Box
            component="a"
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${news.sourceLabel} - ${item.title} (נפתח בחלון חדש)`}
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, minHeight: 44, color: greenSoft, fontWeight: 600 }}
          >
            {news.sourceLabel}
            <ArrowBackIcon sx={{ fontSize: 17 }} aria-hidden />
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default function News() {
  return (
    <>
      <PageHero
        image={courtroom}
        title={news.heroTitle}
        lead={news.heroLead}
        scrim
      />

      <Box component="section" sx={{ py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 940, mx: 'auto' }}>
            {news.items.map((item, i) => (
              <Case key={item.title} item={item} index={i} />
            ))}

            <Typography variant="body2" sx={{ color: 'text.secondary', mt: { xs: 4, md: 5 }, maxWidth: textMax }}>
              {news.disclaimer}
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  )
}
