import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import { privacy, contact } from '../content/site'
import { green, cream, card, lineC, mint, greenSoft, sectionPy } from '../theme/theme'

function Bullets({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1.5 }}>
      {items.map((t) => (
        <Box key={t} component="li" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
          <Box
            aria-hidden
            sx={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', bgcolor: greenSoft, mt: '10px' }}
          />
          <Typography sx={{ color: 'text.secondary' }}>{t}</Typography>
        </Box>
      ))}
    </Box>
  )
}

export default function Privacy() {
  return (
    <>
      <Box sx={{ bgcolor: green, color: cream, py: sectionPy }}>
        <Container>
          <Typography variant="h1" sx={{ color: cream, mb: { xs: 2, md: 2.5 } }}>
            {privacy.title}
          </Typography>
          <Typography sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, opacity: 0.92 }}>
            {privacy.lead}
          </Typography>
        </Container>
      </Box>

      <Box sx={{ bgcolor: cream, py: sectionPy }}>
        <Container>
          <Box sx={{ maxWidth: 860, mx: 'auto' }}>
            {privacy.intro.map((t) => (
              <Typography key={t} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 } }}>
                {t}
              </Typography>
            ))}

            {privacy.sections.map((s) => (
              <Box key={s.title} sx={{ mt: { xs: 4, md: 5.5 } }}>
                <Typography
                  variant="h3"
                  component="h2"
                  sx={{ color: green, mb: { xs: 2, md: 2.5 } }}
                >
                  {s.title}
                </Typography>
                {'paras' in s &&
                  s.paras?.map((t) => (
                    <Typography key={t} sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 } }}>
                      {t}
                    </Typography>
                  ))}
                {'intro' in s && s.intro && (
                  <Typography sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 } }}>{s.intro}</Typography>
                )}
                {'items' in s && s.items && <Bullets items={s.items} />}
                {'after' in s && s.after && (
                  <Typography sx={{ color: 'text.secondary', mt: { xs: 2, md: 2.5 } }}>{s.after}</Typography>
                )}
              </Box>
            ))}

            <Box
              sx={{
                mt: { xs: 4.5, md: 6 },
                bgcolor: card,
                border: `1px solid ${lineC}`,
                borderRadius: 4,
                p: { xs: 3, md: 4.5 },
              }}
            >
              <Typography
                variant="h3"
                component="h2"
                sx={{ color: green, mb: { xs: 2, md: 2.5 } }}
              >
                {privacy.contactTitle}
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: { xs: 2, md: 2.5 } }}>
                {privacy.contactBody}
              </Typography>
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Link href={contact.phoneHref} sx={{ color: green, fontWeight: 700 }}>
                  {contact.phoneDisplay}
                </Link>
                <Link href={contact.emailHref} sx={{ color: green, fontWeight: 700 }}>
                  {contact.email}
                </Link>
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
              תאריך עדכון: {privacy.updated}
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  )
}
