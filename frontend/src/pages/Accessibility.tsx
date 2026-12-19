import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import { accessibility as a11y, contact } from '../content/site'
import { green, cream, card, lineC, mint, greenSoft } from '../theme/theme'

export default function Accessibility() {
  return (
    <>
      <Box sx={{ bgcolor: green, color: cream, py: { xs: 5, md: 8 } }}>
        <Container>
          <Typography variant="h1" sx={{ color: cream, mb: 1.5 }}>
            {a11y.title}
          </Typography>
          <Typography sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, opacity: 0.92 }}>
            {a11y.lead}
          </Typography>
        </Container>
      </Box>

      <Box sx={{ bgcolor: cream, py: { xs: 5, md: 8 } }}>
        <Container>
          <Box sx={{ maxWidth: 860, mx: 'auto' }}>
            {a11y.intro.map((t) => (
              <Typography key={t} sx={{ color: 'text.secondary', lineHeight: 1.95, mb: 2.5 }}>
                {t}
              </Typography>
            ))}

            {a11y.sections.map((s) => (
              <Box key={s.title} sx={{ mt: { xs: 4, md: 5.5 } }}>
                <Typography variant="h3" component="h2" sx={{ color: green, mb: 2, fontSize: { xs: '1.3rem', md: '1.6rem' } }}>
                  {s.title}
                </Typography>
                {s.paras?.map((t) => (
                  <Typography key={t} sx={{ color: 'text.secondary', lineHeight: 1.95, mb: 2 }}>
                    {t}
                  </Typography>
                ))}
                {s.items && (
                  <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1.5 }}>
                    {s.items.map((t) => (
                      <Box key={t} component="li" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <Box
                          aria-hidden
                          sx={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', bgcolor: greenSoft, mt: '10px' }}
                        />
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>{t}</Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            ))}

            {/* coordinator + how to report - both required by the regulations */}
            <Box
              sx={{
                mt: { xs: 4.5, md: 6 },
                bgcolor: card,
                border: `1px solid ${lineC}`,
                borderRadius: 4,
                p: { xs: 3, md: 4.5 },
              }}
            >
              <Typography variant="h3" component="h2" sx={{ color: green, mb: 2, fontSize: { xs: '1.3rem', md: '1.6rem' } }}>
                {a11y.feedback.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.95, mb: 3 }}>
                {a11y.feedback.body}
              </Typography>

              <Typography sx={{ fontWeight: 700, color: green, mb: 1 }}>{a11y.coordinator.title}</Typography>
              <Box component="dl" sx={{ m: 0, display: 'grid', gap: 1 }}>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Box component="dt" sx={{ color: greenSoft, minWidth: 64 }}>שם:</Box>
                  <Box component="dd" sx={{ m: 0, color: 'text.secondary' }}>{a11y.coordinator.name}</Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Box component="dt" sx={{ color: greenSoft, minWidth: 64 }}>טלפון:</Box>
                  <Box component="dd" sx={{ m: 0 }}>
                    <Link href={contact.phoneHref} sx={{ color: green, fontWeight: 700 }}>
                      {contact.phoneDisplay}
                    </Link>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Box component="dt" sx={{ color: greenSoft, minWidth: 64 }}>דוא"ל:</Box>
                  <Box component="dd" sx={{ m: 0 }}>
                    <Link href={contact.emailHref} sx={{ color: green, fontWeight: 700 }}>
                      {contact.email}
                    </Link>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                mt: { xs: 3, md: 4 },
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: mint,
                color: green,
                borderRadius: 999,
                px: 2.5,
                py: 1,
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              תאריך עדכון ההצהרה: {a11y.updated}
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}
