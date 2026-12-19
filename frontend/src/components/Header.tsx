import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Drawer from '@mui/material/Drawer'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import PhoneIcon from '@mui/icons-material/Phone'
import { nav, contact } from '../content/site'
import type { SxProps, Theme } from '@mui/material/styles'
import { green, mint, mintDark, lineLight } from '../theme/theme'
import Logo from './Logo'

function PhonePill({ compact, sx }: { compact?: boolean; sx?: SxProps<Theme> }) {
  return (
    <Box
      component="a"
      href={contact.phoneHref}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: { xs: 0.6, md: 1 },
        border: `1px solid ${mint}`,
        borderRadius: 999,
        px: compact ? { xs: 1.35, md: 2 } : { xs: 1.35, md: 2.25 },
        py: compact ? { xs: 0.5, md: 0.9 } : { xs: 0.5, md: 1.05 },
        bgcolor: mint,
        color: green,
        fontWeight: 700,
        fontSize: { xs: '0.84rem', md: '0.92rem' },
        whiteSpace: 'nowrap',
        transition: 'background-color .3s, color .3s',
        '&:hover': { bgcolor: mintDark, borderColor: mintDark },
        ...sx,
      }}
    >
      <PhoneIcon sx={{ fontSize: { xs: 14, md: 16 } }} />
      {contact.phoneDisplay}
    </Box>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // only used for the shadow that lifts the bar off the content below it
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Box
      component="header"
      sx={{
        bgcolor: green,
        color: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        transition: 'box-shadow .3s',
        boxShadow: scrolled ? '0 6px 24px rgba(10,44,37,0.28)' : 'none',
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            py: { xs: 1.5, md: 1.75 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.25, sm: 2 } }}>
            <Box component={RouterLink} to="/" sx={{ color: '#fff' }}>
              <Logo />
            </Box>
            {/* phone right beside the logo on phones; display:none keeps the
                hidden copy out of the accessibility tree, so only one is ever read */}
            <PhonePill compact sx={{ display: { xs: 'inline-flex', md: 'none' } }} />
          </Box>

          <Box
            component="nav"
            aria-label="ניווט ראשי"
            sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: { md: 2.25, lg: 3.5 } }}
          >
            {nav.map((n) => {
              const active = pathname === n.to
              return (
                <Box
                  key={n.to}
                  component={RouterLink}
                  to={n.to}
                  aria-current={active ? 'page' : undefined}
                  sx={{
                    color: '#fff',
                    fontSize: '0.98rem',
                    fontWeight: active ? 700 : 500,
                    pb: 0.4,
                    borderBottom: `2px solid ${active ? '#fff' : 'transparent'}`,
                    transition: 'border-color .25s',
                    '&:hover': { borderColor: 'rgba(255,255,255,0.45)' },
                  }}
                >
                  {n.label}
                </Box>
              )
            })}
          </Box>

          <PhonePill sx={{ display: { xs: 'none', md: 'inline-flex' } }} />

          <IconButton
            onClick={() => setOpen(true)}
            aria-label="תפריט"
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: '#fff' }}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Container>

      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: '82%', maxWidth: 340, bgcolor: green, color: '#fff' } } }}
      >
        <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
            <IconButton onClick={() => setOpen(false)} aria-label="סגירה" sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box component="nav" aria-label="ניווט ראשי" sx={{ mt: 3, display: 'grid', gap: 0.5 }}>
            {nav.map((n) => (
              <Typography
                key={n.to}
                component={RouterLink}
                to={n.to}
                aria-current={pathname === n.to ? 'page' : undefined}
                onClick={() => setOpen(false)}
                sx={{
                  color: '#fff',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  py: 1.5,
                  borderBottom: `1px solid ${lineLight}`,
                }}
              >
                {n.label}
              </Typography>
            ))}
          </Box>
          <Box sx={{ mt: 'auto' }}>
            <PhonePill compact />
          </Box>
        </Box>
      </Drawer>
    </Box>
  )
}
