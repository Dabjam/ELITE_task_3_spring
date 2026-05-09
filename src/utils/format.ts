export const formatStatusLabel = (status: 'stable' | 'attention' | 'growth') => {
  switch (status) {
    case 'growth':
      return 'Растет'
    case 'attention':
      return 'Нужно внимание'
    default:
      return 'Стабильно'
  }
}

export const formatMetricNumber = (value: number, unitLabel: string) => {
  if (unitLabel === 'тыс. ₽') {
    return `${value} тыс. ₽`
  }

  if (unitLabel === '₽') {
    return `${value.toLocaleString('ru-RU')} ₽`
  }

  if (unitLabel === '%') {
    return `${value}%`
  }

  if (unitLabel === 'часы') {
    return `${value} ч`
  }

  return `${value} ${unitLabel}`
}
