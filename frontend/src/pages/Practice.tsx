import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Collapse from '@mui/material/Collapse'
import { practice } from '../content/site'
import { green, card, lineC } from '../theme/theme'
import PageHero from '../components/PageHero'
import signing from '../assets/signing.jpg'

export default function Practice() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <PageHero image={signing} title={practice.heroTitle} lead={practice.heroLead} scrim />

      <Box sx={{ py: { xs: 5, md: 8 } }}>
        <Container>
          <Box sx={{ display: 'grid', gap: 2 }}>
            {practice.items.map((it, i) => {
              const isOpen = open === i
              return (
                <Box
                  key={it.title}
                  sx={{
                    bgcolor: card,
                    borderRadius: 4,
                    border: `1px solid ${lineC}`,
                    overflow: 'hidden',
                    transition: 'box-shadow .25s',
                    boxShadow: isOpen ? '0 10px 30px rgba(14,59,50,0.09)' : 'none',
                  }}
                >
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    sx={{
                      width: '100%',
                      bgcolor: 'transparent',
                      border: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                      px: { xs: 2.5, md: 4 },
                      py: { xs: 2.5, md: 3 },
                      textAlign: 'start',
                      font: 'inherit',
                    }}
                  >
                    <Typography
                      variant="h4"
                      component="h2"
                      sx={{ color: green, fontSize: { xs: '1.15rem', md: '1.4rem' } }}
                    >
                      {it.title}
                    </Typography>
                    {/* plus / minus */}
                    <Box
                      aria-hidden
                      sx={{
                        position: 'relative',
                        width: 20,
                        height: 20,
                        flexShrink: 0,
                        '&::before, &::after': {
                          content: '""',
                          position: 'absolute',
                          bgcolor: green,
                          borderRadius: 1,
                          transition: 'transform .35s',
                        },
                        '&::before': { insetInline: 0, top: '50%', height: '2.5px', mt: '-1.25px' },
                        '&::after': {
                          insetBlock: 0,
                          insetInlineStart: '50%',
                          width: '2.5px',
                          ml: '-1.25px',
                          transform: isOpen ? 'scaleY(0)' : 'scaleY(1)',
                        },
                      }}
                    />
                  </Box>

                  <Collapse in={isOpen} timeout={340} unmountOnExit>
                    <Box sx={{ px: { xs: 2.5, md: 4 }, pb: { xs: 3, md: 4 } }}>
                      <Typography sx={{ color: 'text.secondary', maxWidth: 760 }}>
                        {it.body}
                      </Typography>
                    </Box>
                  </Collapse>
                </Box>
              )
            })}
          </Box>
        </Container>
      </Box>
    </>
  )
}
