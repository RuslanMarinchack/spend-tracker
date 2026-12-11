export const colors = {
  light: {
    background: '#FFF8EE',
    backgroundBottom: '#F0DBC5',
    surface: '#FFFDF8',
    text: '#2B1C16',
    textSecondary: '#6F5245',
    summaryEdge: '#FCE0C7',
    accent: '#A73B22',
    onAccent: '#FFFDF8',
    accentSubtle: '#FCE0C7',
    summaryBackground: '#FFD5AB',
    summaryAmount: '#A73B22',
    border: '#E5CFBB',
    expense: '#A73B22',
    income: '#2D6849',
    success: '#2D6849',
    warning: '#854719',
    danger: '#A12D2A',
    disabledBackground: '#F4E4D6',
    disabledText: '#796557',
    overlay: 'rgba(43, 28, 22, 0.42)',
  },
  dark: {
    background: '#271A16',
    backgroundBottom: '#190F0D',
    surface: '#37241D',
    text: '#FFF3E6',
    textSecondary: '#D1B7A4',
    accent: '#FFAD7F',
    onAccent: '#271A16',
    accentSubtle: '#523428',
    summaryBackground: '#7F4029',
    summaryEdge: '#523428',
    summaryAmount: '#FFF3E6',
    border: '#634A3B',
    expense: '#FFAD7F',
    income: '#A6D5AC',
    success: '#A6D5AC',
    warning: '#FFC185',
    danger: '#FFA59C',
    disabledBackground: '#48332A',
    disabledText: '#B8A093',
    overlay: 'rgba(20, 12, 9, 0.55)',
  },
};

export const categoryColors = {
  groceries: { background: '#FFD785', icon: '#5E4116' },
  fuel: { background: '#DEC9F4', icon: '#514064' },
  cafe: { background: '#C6E6C9', icon: '#315846' },
  other: { background: '#D7E6F8', icon: '#364D70' },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  screen: 20,
  xl: 24,
};

export const radius = {
  button: 12,
  field: 12,
  iconBadge: 10,
  card: 20,
  sheet: 24,
  pill: 999,
};

export const size = {
  minTouchTarget: 44,
  iconSmall: 16,
  icon: 20,
  iconLarge: 24,
  categoryBadge: 36,
  fieldMinHeight: 52,
  tabBarMinHeight: 56,
  borderWidth: 1,
  sheetHandleWidth: 48,
  sheetHandleHeight: 4,
  receiptCutoutDiameter: 8,
};

export const typography = {
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  sectionTitle: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  amount: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  rowAmount: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  body: { fontSize: 16, lineHeight: 24 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18 },
  tabLabel: { fontSize: 11, lineHeight: 14, fontWeight: '600' },
};
