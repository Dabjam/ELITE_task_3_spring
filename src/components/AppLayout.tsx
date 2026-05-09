import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import { Outlet, NavLink, useLocation } from 'react-router-dom'

import { useAnalyticsStore } from '../store/useAnalyticsStore'

export function AppLayout() {
  const location = useLocation()
  const categories = useAnalyticsStore((state) => state.categories)

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(242, 181, 68, 0.14), transparent 30%), radial-gradient(circle at top right, rgba(255, 107, 61, 0.1), transparent 24%), linear-gradient(180deg, #14181D 0%, #0F1317 100%)',
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: 'rgba(20, 24, 29, 0.78)',
          borderBottom: '1px solid rgba(242, 181, 68, 0.1)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <AnalyticsOutlinedIcon color="primary" />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                PulseBoard
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Веб-приложение с аналитикой
              </Typography>
            </Box>
          </Stack>

          <Chip
            icon={<InsightsRoundedIcon />}
            label="Сводка показателей"
            color="primary"
            variant="outlined"
            sx={{ display: { xs: 'none', md: 'inline-flex' } }}
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack direction={{ xs: 'column', lg: 'row' }} spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Paper
            sx={{
              width: { xs: '100%', lg: 320 },
              p: 2.5,
              position: { lg: 'sticky' },
              top: 104,
              background:
                'linear-gradient(180deg, rgba(34, 38, 43, 0.96) 0%, rgba(21, 24, 29, 0.98) 100%)',
            }}
          >
            <Stack spacing={2.5}>
              <Button
                component={NavLink}
                to="/"
                startIcon={<HomeRoundedIcon />}
                variant={location.pathname === '/' ? 'contained' : 'outlined'}
                fullWidth
                sx={{ justifyContent: 'flex-start', py: 1.2 }}
              >
                Главная
              </Button>

              <Stack spacing={1.2}>
                <Typography variant="overline" color="text.secondary">
                  Разделы аналитики
                </Typography>
                {categories.map((category) => {
                  const isActive =
                    location.pathname === `/${category.slug}` ||
                    location.pathname.startsWith(`/${category.slug}/`)

                  return (
                    <Button
                      key={category.slug}
                      component={NavLink}
                      to={`/${category.slug}`}
                      variant={isActive ? 'contained' : 'outlined'}
                      fullWidth
                      sx={{
                        justifyContent: 'space-between',
                        py: 1.4,
                        px: 1.8,
                        gap: 1,
                        borderColor: `${category.accent}55`,
                        backgroundColor: isActive ? `${category.accent}` : 'transparent',
                        '&:hover': {
                          borderColor: category.accent,
                          backgroundColor: isActive ? category.accent : `${category.accent}22`,
                        },
                      }}
                    >
                      <Stack spacing={0.25} sx={{ alignItems: 'flex-start' }}>
                        <Typography variant="button" sx={{ textTransform: 'none' }}>
                          {category.title}
                        </Typography>
                        <Typography variant="caption" color={isActive ? 'common.white' : 'text.secondary'}>
                          {category.metrics.length} показателя
                        </Typography>
                      </Stack>
                      <Chip
                        label={category.overviewDelta.split(' ')[0]}
                        size="small"
                        sx={{
                          color: isActive ? 'common.white' : 'text.primary',
                          backgroundColor: isActive ? 'rgba(255,255,255,0.12)' : `${category.accent}26`,
                          flexShrink: 0,
                        }}
                      />
                    </Button>
                  )
                })}
              </Stack>
            </Stack>
          </Paper>

          <Box sx={{ flex: 1, width: '100%' }}>
            <Outlet />
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
