import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Collapse from '@mui/material/Collapse'
import ButtonBase from '@mui/material/ButtonBase'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { news } from '../content/site'
import { green, greenSoft, card, mint, lineC } from '../theme/theme'
import PageHero from '../components/PageHero'
import courtroom from '../assets/news-courtroom.jpg'

function Case({ item, index }: { item: (typeof news.items)[number]; index: number }) {
  const [open, setOpen] = useState(false)
  const [lead, ...rest] = item.paras
  const panelId = `case-${index}-body`

  return (
    <Box
      component="article"
      sx={{
        bgcolor: card,
        borderRadius: 4,
        border: `1px solid ${lineC}`,
        p: { xs: 3, md: 4 },
      }}
    >
      {/* the outcome first — it is what a reader is scanning for */}
      <Box
        sx={{
          display: 'inline-block',
          bgcolor: mint,
          color: green,
          fontWeight: 800,
          fontSize: { xs: '0.85rem', md: '0.92rem' },
          borderRadius: 999,
          px: 1.75,
          py: 0.6,
          mb: 2,
        }}
      >
        {item.outcome}
      </Box>

      <Typography
        variant="h4"
        component="h2"
        sx={{ color: green, lineHeight: 1.4, mb: 2, fontSize: { xs: '1.2rem', md: '1.5rem' } }}
      >
        {item.kind}
      </Typography>

      <Typography sx={{ color: 'text.secondary', lineHeight: 1.95 }}>{lead}</Typography>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box id={panelId} sx={{ pt: 2.5 }}>
          {rest.map((t) => (
            <Typography key={t} sx={{ color: 'text.secondary', lineHeight: 1.95, mb: 2.25 }}>
              {t}
            </Typography>
          ))}
        </Box>
      </Collapse>

      {rest.length > 0 && (
        <ButtonBase
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          sx={{
            mt: 2.5,
            color: greenSoft,
            fontWeight: 800,
            fontSize: '0.98rem',
            gap: 0.5,
            borderRadius: 2,
            px: 0.5,
            py: 0.5,
          }}
        >
          {open ? news.readLess : news.readMore}
          <ExpandMoreIcon
            sx={{ fontSize: 20, transition: 'transform .25s', transform: open ? 'rotate(180deg)' : 'none' }}
          />
        </ButtonBase>
      )}
    </Box>
  )
}

export default function News() {
  return (
    <>
      {/* no photo on this page — the rulings carry it */}
      <PageHero image={courtroom} title={news.heroTitle} lead={news.heroLead} scrim />

      <Box sx={{ py: { xs: 5, md: 8 } }}>
        <Container>
          <Box sx={{ display: 'grid', gap: 2.5, maxWidth: 940, mx: 'auto' }}>
            {news.items.map((item, i) => (
              <Case key={item.kind} item={item} index={i} />
            ))}
          </Box>
        </Container>
      </Box>

    </>
  )
}
