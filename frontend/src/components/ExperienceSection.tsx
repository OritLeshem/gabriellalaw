import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { stats } from '../content/site'
import { green, cream, sectionPy } from '../theme/theme'

/** professional experience: three plain columns, no cards, no counters */
export default function ExperienceSection({ title }: { title: string }) {
  return (
    <Box component="section" aria-labelledby="experience-title" sx={{ bgcolor: cream, py: sectionPy }}>
      <Container>
        <Typography id="experience-title" variant="h2" sx={{ color: green, mb: { xs: 4, md: 6 } }}>
          {title}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 4.5, md: 7 },
          }}
        >
          {stats.map((s) => (
            <Box key={s.label}>
              <Typography variant="h3" component="p" sx={{ color: green, mb: 1.25 }}>
                {s.value}
              </Typography>
              <Typography sx={{ color: 'text.secondary', maxWidth: 320 }}>{s.label}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
