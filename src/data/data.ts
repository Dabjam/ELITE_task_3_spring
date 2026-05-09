export type TrendPoint = {
  label: string
  value: number
  benchmark: number
}

export type BreakdownItem = {
  name: string
  value: number
  color: string
}

export type RegionPoint = {
  name: string
  actual: number
  target: number
}

export type Milestone = {
  label: string
  value: string
  note: string
}

export type Metric = {
  slug: string
  title: string
  description: string
  owner: string
  status: 'stable' | 'attention' | 'growth'
  headlineValue: string
  delta: string
  goal: string
  unitLabel: string
  story: string
  insights: string[]
  trend: TrendPoint[]
  channels: BreakdownItem[]
  regions: RegionPoint[]
  milestones: Milestone[]
}

export type Category = {
  slug: string
  title: string
  subtitle: string
  summary: string
  accent: string
  overviewValue: string
  overviewDelta: string
  metrics: Metric[]
}

export const analyticsData: Category[] = [
  {
    slug: 'sales',
    title: 'Продажи',
    subtitle: 'Выручка, средний чек и качество корзины',
    summary:
      'Раздел показывает, как меняется доход и какие товарные группы тянут основной рост интернет-магазина.',
    accent: '#F2B544',
    overviewValue: '12,4 млн ₽',
    overviewDelta: '+18% к прошлому кварталу',
    metrics: [
      {
        slug: 'revenue',
        title: 'Выручка',
        description: 'Главный финансовый показатель по всем каналам продаж.',
        owner: 'Команда коммерции',
        status: 'growth',
        headlineValue: '4,1 млн ₽',
        delta: '+22%',
        goal: 'Цель месяца: 4,5 млн ₽',
        unitLabel: 'тыс. ₽',
        story:
          'Выручка ускорилась за счет вечерних акций и роста доли повторных заказов в мобильном приложении.',
        insights: [
          'Пик роста пришелся на март после запуска набора экспресс-доставки.',
          'Самый высокий вклад в кассу дает канал мобильного приложения.',
          'Запас до цели сохраняется, если удержать темп рекламных кампаний.',
        ],
        trend: [
          { label: 'Янв', value: 520, benchmark: 490 },
          { label: 'Фев', value: 590, benchmark: 540 },
          { label: 'Мар', value: 680, benchmark: 610 },
          { label: 'Апр', value: 720, benchmark: 650 },
          { label: 'Май', value: 760, benchmark: 710 },
          { label: 'Июн', value: 830, benchmark: 760 },
        ],
        channels: [
          { name: 'Моб. приложение', value: 39, color: '#F2B544' },
          { name: 'Сайт', value: 28, color: '#FF9F43' },
          { name: 'Маркетплейсы', value: 21, color: '#FF7A30' },
          { name: 'Офлайн', value: 12, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 910, target: 850 },
          { name: 'СПб', actual: 640, target: 620 },
          { name: 'Казань', actual: 420, target: 390 },
          { name: 'Екатеринбург', actual: 350, target: 340 },
        ],
        milestones: [
          {
            label: 'Средний дневной оборот',
            value: '137 тыс. ₽',
            note: 'На 14 тыс. ₽ выше планового значения.',
          },
          {
            label: 'Лучшая неделя',
            value: '1,08 млн ₽',
            note: 'Сработала связка пушей и скидки на повторный заказ.',
          },
          {
            label: 'Риск',
            value: '18% корзин с отменой',
            note: 'Нужно уменьшить отмены в категории бытовой техники.',
          },
        ],
      },
      {
        slug: 'average-order',
        title: 'Средний чек',
        description: 'Средняя сумма одного заказа с учетом всех каналов.',
        owner: 'Команда ассортимента',
        status: 'stable',
        headlineValue: '3 840 ₽',
        delta: '+7%',
        goal: 'Цель месяца: 4 000 ₽',
        unitLabel: '₽',
        story:
          'Средний чек растет плавно: пользователи охотнее покупают комплекты, а не отдельные позиции.',
        insights: [
          'Лучше всего увеличивают чек товарные наборы с бесплатной доставкой.',
          'Офлайн приносит меньше заказов, но самый высокий чек.',
          'Есть резерв роста в аксессуарах и товарах-спутниках.',
        ],
        trend: [
          { label: 'Янв', value: 3200, benchmark: 3150 },
          { label: 'Фев', value: 3350, benchmark: 3220 },
          { label: 'Мар', value: 3480, benchmark: 3340 },
          { label: 'Апр', value: 3590, benchmark: 3460 },
          { label: 'Май', value: 3720, benchmark: 3540 },
          { label: 'Июн', value: 3840, benchmark: 3600 },
        ],
        channels: [
          { name: 'Офлайн', value: 33, color: '#F2B544' },
          { name: 'Моб. приложение', value: 29, color: '#FF9F43' },
          { name: 'Сайт', value: 24, color: '#FF7A30' },
          { name: 'Маркетплейсы', value: 14, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 4600, target: 4200 },
          { name: 'СПб', actual: 4010, target: 3950 },
          { name: 'Казань', actual: 3270, target: 3300 },
          { name: 'Екатеринбург', actual: 3080, target: 3200 },
        ],
        milestones: [
          {
            label: 'Наборы товаров',
            value: '31% заказов',
            note: 'Бандлы стали основным источником роста среднего чека.',
          },
          {
            label: 'Upsell-предложения',
            value: '14,6%',
            note: 'Доля принятых допродаж выросла после редизайна карточки.',
          },
          {
            label: 'Резерв',
            value: '160 ₽',
            note: 'Столько нужно добрать до месячной цели.',
          },
        ],
      },
    ],
  },
  {
    slug: 'marketing',
    title: 'Маркетинг',
    subtitle: 'Трафик, эффективность рекламы и конверсия',
    summary:
      'Раздел помогает оценить окупаемость каналов и понять, какие кампании приводят качественных клиентов.',
    accent: '#FF8F3D',
    overviewValue: '182 тыс. сессий',
    overviewDelta: '+11% к прошлому кварталу',
    metrics: [
      {
        slug: 'cac',
        title: 'Стоимость привлечения клиента',
        description: 'Средняя стоимость нового платящего клиента по рекламным каналам.',
        owner: 'Performance-команда',
        status: 'attention',
        headlineValue: '1 260 ₽',
        delta: '-9%',
        goal: 'Цель месяца: ниже 1 300 ₽',
        unitLabel: '₽',
        story:
          'Стоимость привлечения стабилизировалась благодаря перераспределению бюджета из дорогих аукционов в ретаргетинг.',
        insights: [
          'Самый предсказуемый CAC дает ретаргетинг по теплой аудитории.',
          'Поиск дорожает, но приносит клиентов с лучшим LTV.',
          'Текущий уровень позволяет масштабировать кампании аккуратно.',
        ],
        trend: [
          { label: 'Янв', value: 1490, benchmark: 1550 },
          { label: 'Фев', value: 1430, benchmark: 1500 },
          { label: 'Мар', value: 1380, benchmark: 1460 },
          { label: 'Апр', value: 1330, benchmark: 1410 },
          { label: 'Май', value: 1290, benchmark: 1370 },
          { label: 'Июн', value: 1260, benchmark: 1340 },
        ],
        channels: [
          { name: 'Ретаргетинг', value: 34, color: '#FF8F3D' },
          { name: 'Поиск', value: 27, color: '#F2B544' },
          { name: 'Таргет в соцсетях', value: 23, color: '#FF7A30' },
          { name: 'Партнерки', value: 16, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 1180, target: 1250 },
          { name: 'СПб', actual: 1260, target: 1290 },
          { name: 'Казань', actual: 1310, target: 1300 },
          { name: 'Екатеринбург', actual: 1200, target: 1270 },
        ],
        milestones: [
          {
            label: 'Лучший канал',
            value: 'Ретаргетинг',
            note: 'Самая низкая стоимость и высокая повторяемость результата.',
          },
          {
            label: 'Экономия бюджета',
            value: '240 тыс. ₽',
            note: 'Столько удалось сберечь за квартал без потери лидов.',
          },
          {
            label: 'Риск',
            value: 'Поиск +12% CPC',
            note: 'Нужно обновить семантику и объявления.',
          },
        ],
      },
      {
        slug: 'conversion',
        title: 'Конверсия в покупку',
        description: 'Доля сессий, завершившихся заказом.',
        owner: 'Growth-команда',
        status: 'growth',
        headlineValue: '4,8%',
        delta: '+0,9 п.п.',
        goal: 'Цель месяца: 5,2%',
        unitLabel: '%',
        story:
          'После обновления карточек товара и быстрых фильтров пользователи стали чаще доходить до оплаты.',
        insights: [
          'Мобильная версия дает самый высокий прирост конверсии.',
          'Конверсию ускоряет блок с отзывами и доставкой на первом экране.',
          'Наибольшая потеря по-прежнему происходит на этапе корзины.',
        ],
        trend: [
          { label: 'Янв', value: 3.5, benchmark: 3.2 },
          { label: 'Фев', value: 3.8, benchmark: 3.4 },
          { label: 'Мар', value: 4.1, benchmark: 3.6 },
          { label: 'Апр', value: 4.3, benchmark: 3.8 },
          { label: 'Май', value: 4.5, benchmark: 4.0 },
          { label: 'Июн', value: 4.8, benchmark: 4.2 },
        ],
        channels: [
          { name: 'Прямой трафик', value: 31, color: '#FF8F3D' },
          { name: 'Поиск', value: 26, color: '#F2B544' },
          { name: 'Соцсети', value: 24, color: '#FF7A30' },
          { name: 'Email', value: 19, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 5.4, target: 5.0 },
          { name: 'СПб', actual: 4.9, target: 4.8 },
          { name: 'Казань', actual: 4.2, target: 4.4 },
          { name: 'Екатеринбург', actual: 4.0, target: 4.1 },
        ],
        milestones: [
          {
            label: 'Корзина -> оплата',
            value: '63%',
            note: 'Главный рост пришелся на сокращение шагов в checkout.',
          },
          {
            label: 'Карточки товара',
            value: '+14% CTR',
            note: 'Новые карточки сильнее вовлекают в просмотр деталей.',
          },
          {
            label: 'Следующий фокус',
            value: 'One-click покупка',
            note: 'Функция должна помочь добрать недостающие 0,4 п.п.',
          },
        ],
      },
    ],
  },
  {
    slug: 'operations',
    title: 'Операции',
    subtitle: 'Скорость доставки, сервис и удержание',
    summary:
      'Раздел показывает, насколько операционная команда успевает за ростом спроса и как это влияет на лояльность.',
    accent: '#FF6B3D',
    overviewValue: '92,6% SLA',
    overviewDelta: '+4,2 п.п. к прошлому кварталу',
    metrics: [
      {
        slug: 'delivery-speed',
        title: 'Скорость доставки',
        description: 'Среднее время от оплаты до получения заказа клиентом.',
        owner: 'Логистика',
        status: 'growth',
        headlineValue: '22 ч',
        delta: '-6 ч',
        goal: 'Цель месяца: ниже 24 ч',
        unitLabel: 'часы',
        story:
          'Ускорение доставки стало возможным после перераспределения заказов между складами и включения вечерней сортировки.',
        insights: [
          'Самые быстрые доставки показывают регионы с локальным складом.',
          'Утренние заказы закрываются заметно быстрее вечерних.',
          'Дальнейший резерв связан с автоматизацией курьерских слотов.',
        ],
        trend: [
          { label: 'Янв', value: 31, benchmark: 34 },
          { label: 'Фев', value: 29, benchmark: 33 },
          { label: 'Мар', value: 28, benchmark: 31 },
          { label: 'Апр', value: 26, benchmark: 30 },
          { label: 'Май', value: 24, benchmark: 28 },
          { label: 'Июн', value: 22, benchmark: 27 },
        ],
        channels: [
          { name: 'Экспресс', value: 38, color: '#FF6B3D' },
          { name: 'Курьер', value: 29, color: '#F2B544' },
          { name: 'ПВЗ', value: 21, color: '#FF9F43' },
          { name: 'Почта', value: 12, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 18, target: 20 },
          { name: 'СПб', actual: 21, target: 23 },
          { name: 'Казань', actual: 24, target: 24 },
          { name: 'Екатеринбург', actual: 26, target: 25 },
        ],
        milestones: [
          {
            label: 'SLA в срок',
            value: '92,6%',
            note: 'Основной вклад в рост SLA дали локальные склады.',
          },
          {
            label: 'Экспресс-доля',
            value: '28%',
            note: 'Экспресс-доставка уже покрывает почти треть заказов.',
          },
          {
            label: 'Риск',
            value: 'Нагрузка на ПВЗ',
            note: 'В часы пик появляются очереди и переносы выдачи.',
          },
        ],
      },
      {
        slug: 'repeat-rate',
        title: 'Доля повторных покупок',
        description: 'Часть клиентов, совершивших вторую и последующие покупки.',
        owner: 'CRM и сервис',
        status: 'stable',
        headlineValue: '37%',
        delta: '+5 п.п.',
        goal: 'Цель месяца: 40%',
        unitLabel: '%',
        story:
          'Повторные заказы прибавили после запуска подписки на скидки и персонализированных рекомендаций.',
        insights: [
          'Повторные покупки особенно хорошо растут у клиентов с первой доставкой за 24 часа.',
          'Email и push лучше работают в связке, чем по отдельности.',
          'Главная зона роста - клиенты со вторым заказом в течение 14 дней.',
        ],
        trend: [
          { label: 'Янв', value: 28, benchmark: 27 },
          { label: 'Фев', value: 30, benchmark: 28 },
          { label: 'Мар', value: 32, benchmark: 29 },
          { label: 'Апр', value: 34, benchmark: 30 },
          { label: 'Май', value: 35, benchmark: 31 },
          { label: 'Июн', value: 37, benchmark: 32 },
        ],
        channels: [
          { name: 'Push', value: 32, color: '#FF6B3D' },
          { name: 'Email', value: 27, color: '#F2B544' },
          { name: 'Бонусная программа', value: 24, color: '#FF9F43' },
          { name: 'Служба заботы', value: 17, color: '#D94F2B' },
        ],
        regions: [
          { name: 'Москва', actual: 41, target: 40 },
          { name: 'СПб', actual: 38, target: 37 },
          { name: 'Казань', actual: 33, target: 35 },
          { name: 'Екатеринбург', actual: 31, target: 34 },
        ],
        milestones: [
          {
            label: 'Покупка за 14 дней',
            value: '16%',
            note: 'Ключевой сегмент, который может сильно ускорить удержание.',
          },
          {
            label: 'Подписка на бонусы',
            value: '48 тыс.',
            note: 'Новые участники программы лояльности за квартал.',
          },
          {
            label: 'Резерв',
            value: '3 п.п.',
            note: 'Столько осталось добрать до месячной цели.',
          },
        ],
      },
    ],
  },
]
