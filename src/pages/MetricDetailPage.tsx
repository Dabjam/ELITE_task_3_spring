import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import {
  Alert,
  Box,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import { motion } from 'framer-motion'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { AnimatedPage } from '../components/AnimatedPage'
import { useAnalyticsStore } from '../store/useAnalyticsStore'
import { formatMetricNumber, formatStatusLabel } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

const MotionPaper = motion.create(Paper)

const formatTooltipMetric = (value: unknown, unitLabel: string) =>
  typeof value === 'number' ? formatMetricNumber(value, unitLabel) : String(value ?? '')

export function MetricDetailPage() {
  const { categorySlug = '', metricSlug = '' } = useParams()
  const getCategoryBySlug = useAnalyticsStore((state) => state.getCategoryBySlug)
  const getMetricBySlug = useAnalyticsStore((state) => state.getMetricBySlug)
  const setActiveCategory = useAnalyticsStore((state) => state.setActiveCategory)
  const setSelectedMetric = useAnalyticsStore((state) => state.setSelectedMetric)

  const category = getCategoryBySlug(categorySlug)
  const metric = getMetricBySlug(categorySlug, metricSlug)

  useEffect(() => {
    if (categorySlug) {
      setActiveCategory(categorySlug)
    }

    if (metricSlug) {
      setSelectedMetric(metricSlug)
    }
  }, [categorySlug, metricSlug, setActiveCategory, setSelectedMetric])

  if (!category || !metric) {
    return <NotFoundPage />
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Paper
          sx={{
            p: { xs: 3, md: 4 },
            background: `linear-gradient(180deg, ${category.accent}1f 0%, rgba(22, 25, 29, 0.98) 100%)`,
          }}
        >
          <Stack spacing={2}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ alignItems: { sm: 'center' } }}
            >
              <Button
                component={RouterLink}
                to={`/${category.slug}`}
                variant="outlined"
                startIcon={<ArrowBackRoundedIcon />}
                sx={{ alignSelf: 'flex-start' }}
              >
                Назад к разделу
              </Button>
              <Chip label={`/${category.slug}/${metric.slug}`} sx={{ backgroundColor: `${category.accent}2D` }} />
              <Chip label={formatStatusLabel(metric.status)} color="primary" variant="outlined" />
            </Stack>

            <Typography variant="h2">{metric.title}</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 780 }}>
              {metric.description}
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(4, minmax(0, 1fr))' },
                gap: 2,
              }}
            >
              {[
                { label: 'Текущее значение', value: metric.headlineValue },
                { label: 'Динамика', value: metric.delta },
                { label: 'Цель', value: metric.goal },
                { label: 'Владелец', value: metric.owner },
              ].map((item) => (
                <MotionPaper
                  key={item.label}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  sx={{ p: 2.5, minHeight: 144 }}
                >
                  <Stack spacing={1}>
                    <Typography variant="body2" color="text.secondary">
                      {item.label}
                    </Typography>
                    <Typography variant="h3" sx={{ wordBreak: 'break-word' }}>
                      {item.value}
                    </Typography>
                  </Stack>
                </MotionPaper>
              ))}
            </Box>
          </Stack>
        </Paper>

        <Alert severity={metric.status === 'attention' ? 'warning' : 'success'} variant="outlined">
          {metric.story}
        </Alert>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', xl: '1.15fr 0.85fr' },
            gap: 2,
          }}
        >
          <Paper sx={{ p: 3, minHeight: 360 }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Typography variant="h3">Тренд и ориентир</Typography>
              <Typography variant="body2" color="text.secondary">
                Линейный график сравнивает фактическую динамику и базовый ориентир по метрике.
              </Typography>
              <Box sx={{ flex: 1, minHeight: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metric.trend}>
                    <CartesianGrid stroke="rgba(169, 183, 204, 0.15)" strokeDasharray="3 3" />
                    <XAxis dataKey="label" stroke="#8F938F" />
                    <YAxis stroke="#8F938F" />
                    <Tooltip
                      formatter={(value) => formatTooltipMetric(value, metric.unitLabel)}
                      contentStyle={{
                        backgroundColor: '#171B20',
                        border: '1px solid rgba(242, 181, 68, 0.16)',
                        borderRadius: 16,
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="value"
                      name="Факт"
                      stroke={category.accent}
                      strokeWidth={3}
                      activeDot={{ r: 8 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="benchmark"
                      name="Ориентир"
                      stroke="#FFB020"
                      strokeDasharray="6 4"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3, minHeight: 360 }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Typography variant="h3">Вклад каналов</Typography>
              <Typography variant="body2" color="text.secondary">
                Круговая диаграмма показывает, какие источники сильнее всего влияют на показатель.
              </Typography>
              <Box sx={{ flex: 1, minHeight: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      formatter={(value) => (typeof value === 'number' ? `${value}%` : String(value ?? ''))}
                      contentStyle={{
                        backgroundColor: '#171B20',
                        border: '1px solid rgba(242, 181, 68, 0.16)',
                        borderRadius: 16,
                      }}
                    />
                    <Legend />
                    <Pie
                      data={metric.channels}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={68}
                      outerRadius={96}
                      paddingAngle={4}
                    >
                      {metric.channels.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Stack>
          </Paper>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', xl: '1fr 0.95fr' },
            gap: 2,
          }}
        >
          <Paper sx={{ p: 3, minHeight: 360 }}>
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Typography variant="h3">Сравнение по регионам</Typography>
              <Typography variant="body2" color="text.secondary">
                Столбики помогают сравнить текущее значение KPI и локальный целевой ориентир.
              </Typography>
              <Box sx={{ flex: 1, minHeight: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metric.regions}>
                    <CartesianGrid stroke="rgba(169, 183, 204, 0.12)" strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#8F938F" />
                    <YAxis stroke="#8F938F" />
                    <Tooltip
                      formatter={(value) => formatTooltipMetric(value, metric.unitLabel)}
                      contentStyle={{
                        backgroundColor: '#171B20',
                        border: '1px solid rgba(242, 181, 68, 0.16)',
                        borderRadius: 16,
                      }}
                    />
                    <Legend />
                    <Bar dataKey="actual" name="Факт" fill={category.accent} radius={[12, 12, 0, 0]} />
                    <Bar dataKey="target" name="Цель" fill="#FFC857" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Stack spacing={2.5}>
              <Typography variant="h3">Ключевые выводы</Typography>
              <List disablePadding>
                {metric.insights.map((insight) => (
                  <ListItem key={insight} disableGutters sx={{ alignItems: 'flex-start', py: 0.75 }}>
                    <ListItemIcon sx={{ minWidth: 34, mt: 0.25 }}>
                      <CheckCircleRoundedIcon color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={insight} />
                  </ListItem>
                ))}
              </List>

              <Typography variant="h3">Контрольные точки</Typography>
              <Stack spacing={1.5}>
                {metric.milestones.map((item) => (
                  <MotionPaper
                    key={item.label}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.995 }}
                    transition={{ duration: 0.2 }}
                    sx={{ p: 2.2, overflow: 'hidden' }}
                  >
                    <Stack spacing={0.75}>
                      <Typography variant="body2" color="text.secondary">
                        {item.label}
                      </Typography>
                      <Typography variant="h3" sx={{ wordBreak: 'break-word' }}>
                        {item.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                        {item.note}
                      </Typography>
                    </Stack>
                  </MotionPaper>
                ))}
              </Stack>
            </Stack>
          </Paper>
        </Box>
      </Stack>
    </AnimatedPage>
  )
}
