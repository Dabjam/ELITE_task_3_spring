import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import AutoGraphRoundedIcon from '@mui/icons-material/AutoGraphRounded'
import HubRoundedIcon from '@mui/icons-material/HubRounded'
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded'
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Link as RouterLink } from 'react-router-dom'

import { AnimatedPage } from '../components/AnimatedPage'
import { useAnalyticsStore } from '../store/useAnalyticsStore'
import { formatStatusLabel } from '../utils/format'

const MotionPaper = motion.create(Paper)

export function HomePage() {
  const categories = useAnalyticsStore((state) => state.categories)
  const featuredMetrics = useMemo(() => categories.flatMap((category) => category.metrics).slice(0, 4), [categories])
  const totals = useMemo(() => {
    const metrics = categories.flatMap((category) => category.metrics)

    return {
      totalMetrics: metrics.length,
      growthMetrics: metrics.filter((metric) => metric.status === 'growth').length,
      attentionMetrics: metrics.filter((metric) => metric.status === 'attention').length,
    }
  }, [categories])

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Paper sx={{ p: { xs: 3, md: 4 }, overflow: 'hidden' }}>
          <Stack spacing={3}>
            <Chip
              icon={<AutoGraphRoundedIcon />}
              label="Веб-приложение аналитики"
              color="secondary"
              sx={{ alignSelf: 'flex-start' }}
            />

            <Stack spacing={1.5}>
              <Typography variant="h1" sx={{ maxWidth: 820 }}>
                Интерактивная витрина ключевых метрик в тёмной панели мониторинга.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720 }}>
                Главная страница показывает общую картину по продажам, маркетингу и операциям,
                а углубленные уровни открывают аналитику по каждому разделу и конкретной метрике.
              </Typography>
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button
                component={RouterLink}
                to="/sales"
                variant="contained"
                size="large"
                endIcon={<ArrowOutwardRoundedIcon />}
              >
                Перейти к аналитике
              </Button>
              <Button
                component={RouterLink}
                to="/marketing/conversion"
                variant="outlined"
                size="large"
              >
                Открыть пример детальной страницы
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: 2,
          }}
        >
          {[
            {
              title: 'Всего метрик',
              value: totals.totalMetrics,
              detail: 'Собраны в единой аналитической панели',
              icon: <HubRoundedIcon color="primary" />,
            },
            {
              title: 'Зон роста',
              value: totals.growthMetrics,
              detail: 'Показатели с лучшей динамикой',
              icon: <TrackChangesRoundedIcon color="success" />,
            },
            {
              title: 'Требуют внимания',
              value: totals.attentionMetrics,
              detail: 'Показатели для приоритетных действий',
              icon: <AutoGraphRoundedIcon color="warning" />,
            },
          ].map((item) => (
            <MotionPaper
              key={item.title}
              whileHover={{ y: -8, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
              sx={{
                p: 3,
                minHeight: 190,
                display: 'flex',
              }}
            >
              <Stack spacing={1.5} sx={{ height: '100%' }}>
                {item.icon}
                <Typography variant="body2" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h2">{item.value}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.detail}
                </Typography>
              </Stack>
            </MotionPaper>
          ))}
        </Box>

        <Stack spacing={2}>
          <Typography variant="h3">Разделы верхнего уровня</Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, minmax(0, 1fr))' },
              gap: 2,
            }}
          >
            {categories.map((category) => (
              <MotionPaper
                key={category.slug}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.2 }}
                sx={{
                  p: 3,
                  minHeight: 310,
                  display: 'flex',
                  background: `linear-gradient(180deg, ${category.accent}1f 0%, rgba(22, 25, 29, 0.98) 100%)`,
                }}
              >
                <Stack spacing={2} sx={{ height: '100%' }}>
                  <Chip label={category.title} sx={{ alignSelf: 'flex-start', backgroundColor: `${category.accent}33` }} />
                  <Typography variant="h3">{category.overviewValue}</Typography>
                  <Typography variant="body1">{category.subtitle}</Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {category.summary}
                  </Typography>
                  <Chip
                    label={category.overviewDelta}
                    color="primary"
                    variant="outlined"
                    sx={{ alignSelf: 'flex-start' }}
                  />
                  <Button component={RouterLink} to={`/${category.slug}`} variant="contained" sx={{ mt: 'auto' }}>
                    Открыть раздел
                  </Button>
                </Stack>
              </MotionPaper>
            ))}
          </Box>
        </Stack>

        <Stack spacing={2}>
          <Typography variant="h3">Избранные метрики</Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
              gap: 2,
            }}
          >
            {featuredMetrics.map((metric) => {
              const category = categories.find((item) =>
                item.metrics.some((categoryMetric) => categoryMetric.slug === metric.slug),
              )

              if (!category) {
                return null
              }

              return (
                <MotionPaper
                  key={`${category.slug}-${metric.slug}`}
                  whileHover={{ scale: 1.01, y: -6 }}
                  transition={{ duration: 0.2 }}
                  sx={{
                    p: 3,
                    minHeight: 320,
                    display: 'flex',
                  }}
                >
                  <Stack spacing={1.5} sx={{ height: '100%' }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                    >
                      <Chip
                        label={category.title}
                        sx={{ backgroundColor: `${category.accent}28`, maxWidth: '48%' }}
                      />
                      <Chip
                        label={formatStatusLabel(metric.status)}
                        color="primary"
                        variant="outlined"
                        sx={{ maxWidth: '48%' }}
                      />
                    </Stack>
                    <Typography variant="h3">{metric.title}</Typography>
                    <Typography variant="body1">{metric.headlineValue}</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {metric.story}
                    </Typography>
                    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                      <Chip label={metric.delta} color="success" />
                      <Chip
                        label={metric.goal}
                        variant="outlined"
                        sx={{ maxWidth: '100%' }}
                      />
                    </Stack>
                    <Button
                      component={RouterLink}
                      to={`/${category.slug}/${metric.slug}`}
                      variant="text"
                      endIcon={<ArrowOutwardRoundedIcon />}
                      sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                    >
                      Смотреть детали
                    </Button>
                  </Stack>
                </MotionPaper>
              )
            })}
          </Box>
        </Stack>
      </Stack>
    </AnimatedPage>
  )
}
