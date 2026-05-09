import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { useEffect, useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { AnimatedPage } from '../components/AnimatedPage'
import { useAnalyticsStore } from '../store/useAnalyticsStore'
import { formatStatusLabel } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

const MotionPaper = motion.create(Paper)

export function CategoryPage() {
  const { categorySlug = '' } = useParams()
  const getCategoryBySlug = useAnalyticsStore((state) => state.getCategoryBySlug)
  const setActiveCategory = useAnalyticsStore((state) => state.setActiveCategory)
  const category = getCategoryBySlug(categorySlug)

  useEffect(() => {
    if (categorySlug) {
      setActiveCategory(categorySlug)
    }
  }, [categorySlug, setActiveCategory])

  const trendData = useMemo(() => {
    if (!category) {
      return []
    }

    return category.metrics[0]?.trend.map((point, index) => ({
      label: point.label,
      average: Number(
        (
          category.metrics.reduce((acc, metric) => acc + metric.trend[index].value, 0) /
          category.metrics.length
        ).toFixed(1),
      ),
      benchmark: Number(
        (
          category.metrics.reduce((acc, metric) => acc + metric.trend[index].benchmark, 0) /
          category.metrics.length
        ).toFixed(1),
      ),
    }))
  }, [category])

  if (!category) {
    return <NotFoundPage />
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Paper
          sx={{
            p: { xs: 3, md: 4 },
            background: `linear-gradient(180deg, ${category.accent}1e 0%, rgba(22, 25, 29, 0.98) 100%)`,
          }}
        >
          <Stack spacing={2}>
            <Chip
              icon={<TrendingUpRoundedIcon />}
              label={`/${category.slug}`}
              sx={{ alignSelf: 'flex-start', backgroundColor: `${category.accent}30` }}
            />
            <Typography variant="h2">{category.title}</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
              {category.summary}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Chip label={category.overviewValue} color="primary" />
              <Chip label={category.overviewDelta} variant="outlined" />
              <Chip label={category.subtitle} variant="outlined" />
            </Stack>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', xl: '1.2fr 0.8fr' },
            gap: 2,
          }}
        >
          <Paper sx={{ p: 3, minHeight: 340 }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Typography variant="h3">Средняя динамика по разделу</Typography>
              <Typography variant="body2" color="text.secondary">
                Линейный график показывает усредненную динамику метрик внутри выбранного раздела.
              </Typography>
              <Box sx={{ flex: 1, minHeight: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid stroke="rgba(169, 183, 204, 0.15)" strokeDasharray="3 3" />
                    <XAxis dataKey="label" stroke="#A9B7CC" />
                    <YAxis stroke="#A9B7CC" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171B20',
                        border: '1px solid rgba(242, 181, 68, 0.16)',
                        borderRadius: 16,
                      }}
                    />
                    <Line type="monotone" dataKey="average" stroke={category.accent} strokeWidth={3} />
                    <Line
                      type="monotone"
                      dataKey="benchmark"
                      stroke="#FFB020"
                      strokeDasharray="6 4"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3, minHeight: 340 }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Typography variant="h3">Сравнение текущих KPI</Typography>
              <Typography variant="body2" color="text.secondary">
                Столбчатый график помогает быстро увидеть расстановку сил внутри раздела.
              </Typography>
              <Box sx={{ flex: 1, minHeight: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={category.metrics.map((metric) => ({
                      name: metric.title,
                      value: Number.parseFloat(metric.headlineValue.replace(/[^\d.,-]/g, '').replace(',', '.')),
                    }))}
                    layout="vertical"
                  >
                    <CartesianGrid stroke="rgba(169, 183, 204, 0.12)" strokeDasharray="3 3" />
                    <XAxis type="number" stroke="#A9B7CC" />
                    <YAxis type="category" dataKey="name" width={120} stroke="#A9B7CC" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171B20',
                        border: '1px solid rgba(242, 181, 68, 0.16)',
                        borderRadius: 16,
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 12, 12, 0]} fill={category.accent} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Stack>
          </Paper>
        </Box>

        <Stack spacing={2}>
          <Typography variant="h3">Показатели раздела</Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
              gap: 2,
            }}
          >
            {category.metrics.map((metric) => (
              <MotionPaper
                key={metric.slug}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                sx={{ p: 3, minHeight: 330, display: 'flex' }}
              >
                <Stack spacing={1.5} sx={{ height: '100%' }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Chip label={formatStatusLabel(metric.status)} color="primary" variant="outlined" />
                    <Chip label={metric.delta} color={metric.status === 'attention' ? 'warning' : 'success'} />
                  </Stack>
                  <Typography variant="h3">{metric.title}</Typography>
                  <Typography variant="h2">{metric.headlineValue}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.description}
                  </Typography>
                  <Typography
                    variant="body2"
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
                    <Chip label={metric.goal} variant="outlined" sx={{ maxWidth: '100%' }} />
                    <Chip label={metric.owner} variant="outlined" sx={{ maxWidth: '100%' }} />
                  </Stack>
                  <Button
                    component={RouterLink}
                    to={`/${category.slug}/${metric.slug}`}
                    variant="contained"
                    sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                  >
                    Открыть детальную аналитику
                  </Button>
                </Stack>
              </MotionPaper>
            ))}
          </Box>
        </Stack>
      </Stack>
    </AnimatedPage>
  )
}
