import ExploreOffRoundedIcon from '@mui/icons-material/ExploreOffRounded'
import { Button, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

import { AnimatedPage } from '../components/AnimatedPage'

export function NotFoundPage() {
  return (
    <AnimatedPage>
      <Paper sx={{ p: { xs: 3, md: 5 } }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <ExploreOffRoundedIcon color="warning" sx={{ fontSize: 42 }} />
          <Typography variant="h2">Страница не найдена</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620 }}>
            Такой аналитический путь не существует. Вернитесь на главную страницу и выберите
            доступный раздел или метрику.
          </Typography>
          <Button component={RouterLink} to="/" variant="contained">
            На главную
          </Button>
        </Stack>
      </Paper>
    </AnimatedPage>
  )
}
