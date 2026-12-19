import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { faq } from '../content/site'
import { green, sectionPy, textMax } from '../theme/theme'
import AccordionItem from './AccordionItem'

/** every row starts closed; one open at a time */
export default function FaqSection({ title }: { title: string }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <Box component="section" aria-labelledby="faq-title" sx={{ py: sectionPy }}>
      <Container>
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          <Typography id="faq-title" variant="h2" sx={{ color: green, mb: { xs: 3.5, md: 5 } }}>
            {title}
          </Typography>
          {faq.map((f) => (
            <AccordionItem
              key={f.id}
              id={`faq-${f.id}`}
              title={f.question}
              open={open === f.id}
              onToggle={() => setOpen(open === f.id ? null : f.id)}
            >
              <Typography sx={{ color: 'text.secondary', maxWidth: textMax }}>{f.answer}</Typography>
            </AccordionItem>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
