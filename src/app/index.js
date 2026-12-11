import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, Line, LinearGradient, Rect, Stop } from 'react-native-svg';

import Button from '../components/ui/Button';
import OverviewIcon from '../components/ui/OverviewIcon';
import { categoryColors, colors, radius, size, spacing, typography } from '../theme/tokens';

const decemberPurchases = [
  { id: 'silpo', name: 'Сільпо', detail: '2 грудня · Apple Pay', amount: '−684 ₴', category: 'groceries', icon: 'cart' },
  { id: 'okko', name: 'OKKO', detail: '1 грудня · Картка', amount: '−1 200 ₴', category: 'fuel', icon: 'fuel' },
  { id: 'cafe', name: 'Кав’ярня', detail: '1 грудня · Готівка', amount: '−95 ₴', category: 'cafe', icon: 'coffee' },
];

const tabs = [
  { label: 'Огляд', icon: 'home', active: true },
  { label: 'Історія', icon: 'clock', active: false },
  { label: 'Налаштування', icon: 'settings', active: false },
];

const receiptHolePositions = Array.from({ length: 15 }, (_, index) => index);

export default function OverviewScreen() {
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const [theme, setTheme] = useState('light');
  const [transitionColor, setTransitionColor] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [transitionOpacity] = useState(() => new Animated.Value(0));
  const switchingTheme = useRef(false);
  const [showDecember, setShowDecember] = useState(true);
  const palette = colors[theme];
  const styles = fontsLoaded ? overviewStyles[theme] : fallbackStyles[theme];
  const purchases = showDecember ? decemberPurchases : [];

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (active) setReduceMotion(enabled);
    }).catch(() => {});

    return () => {
      active = false;
      subscription.remove();
      transitionOpacity.stopAnimation();
    };
  }, [transitionOpacity]);

  function toggleTheme() {
    if (switchingTheme.current) return;

    const nextTheme = theme === 'light' ? 'dark' : 'light';
    if (reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    switchingTheme.current = true;
    transitionOpacity.setValue(1);
    setTransitionColor(palette.background);
    setTheme(nextTheme);
    Animated.timing(transitionOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
      isInteraction: false,
    }).start(({ finished }) => {
      switchingTheme.current = false;
      if (finished) setTransitionColor(null);
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="overviewBackground" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="48%" stopColor={palette.background} />
              <Stop offset="100%" stopColor={palette.backgroundBottom} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#overviewBackground)" />
        </Svg>
      </View>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.header, styles.previewToolbar]}>
          <Link href="/base-styles" style={styles.link}>Базові стилі</Link>
          <Button
            label={theme === 'light' ? 'Темна тема' : 'Світла тема'}
            theme={theme}
            variant="text"
            labelStyle={styles.previewLabel}
            onPress={toggleTheme}
          />
        </View>

        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>Витрати</Text>
          <View
            accessible
            accessibilityLabel="Додати витрату"
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            style={styles.add}
          >
            <OverviewIcon name="plus" color={palette.onAccent} />
          </View>
        </View>

        <View style={styles.receipt}>
          <View pointerEvents="none" style={styles.receiptEdge} />
          <View pointerEvents="none" style={styles.receiptFace} />
          <Pressable
            accessibilityRole="button"
            accessibilityHint="Перемикає демонстраційний місяць"
            onPress={() => setShowDecember(!showDecember)}
            style={styles.month}
          >
            <View style={styles.monthLabel}>
              <View pointerEvents="none" style={styles.monthChevronSlot} />
              <Text style={[styles.label, styles.monthText]}>
                {showDecember ? 'Грудень 2026' : 'Листопад 2026'}
              </Text>
              <View pointerEvents="none" style={styles.monthChevronSlot}>
                <OverviewIcon name="down" color={palette.text} size={size.icon} />
              </View>
            </View>
          </Pressable>
          <Text style={styles.receiptCaption}>Витрати за місяць</Text>
          <View style={styles.perforation}>
            <View pointerEvents="none" style={styles.perforationLine}>
              <Svg width="100%" height={2}>
                <Line
                  x1={0}
                  y1={1}
                  x2="100%"
                  y2={1}
                  stroke={palette.accent}
                  strokeWidth={1}
                  strokeDasharray="5 4"
                />
              </Svg>
            </View>
            <View style={[styles.cutout, styles.leftCutout]} />
            <View style={[styles.cutout, styles.rightCutout]} />
          </View>
          <Text style={styles.amount}>
            {showDecember ? '8 420 ₴' : '0 ₴'}
          </Text>
          <View pointerEvents="none" style={styles.receiptHoles}>
            {receiptHolePositions.map((position) => (
              <View key={position} style={styles.receiptHole} />
            ))}
          </View>
        </View>

        <View style={styles.applePay}>
          <View style={[styles.badge, styles.applePayBadge]}>
            <OverviewIcon name="card" color={palette.accent} />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.label}>Автозапис Apple Pay</Text>
            <Text style={styles.caption}>
              {showDecember ? 'Останній запис 2 грудня' : 'Потрібне налаштування'}
            </Text>
          </View>
          <OverviewIcon name="right" color={palette.textSecondary} size={size.iconLarge} />
        </View>

        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Останні покупки
          </Text>
          {purchases.length > 0 && (
            <View
              accessible
              accessibilityLabel="Усі покупки"
              accessibilityRole="button"
              accessibilityState={{ disabled: true }}
              style={styles.allPurchases}
            >
              <Text style={styles.emptyTitle}>Усі</Text>
              <OverviewIcon name="next" color={palette.accent} size={size.iconSmall} />
            </View>
          )}
        </View>
        {purchases.length > 0 ? (
          <View style={styles.purchases}>
            <View style={styles.timeline} />
            {purchases.map((purchase) => {
              const category = categoryColors[purchase.category];
              return (
                <View key={purchase.id} style={styles.purchaseLine}>
                  <View style={styles.timelineDot} />
                  <View style={styles.purchase}>
                    <View style={[styles.badge, { backgroundColor: category.background }]}>
                      <OverviewIcon name={purchase.icon} color={category.icon} />
                    </View>
                    <View style={styles.purchaseDetails}>
                      <Text style={styles.label}>{purchase.name}</Text>
                      <Text style={styles.caption}>{purchase.detail}</Text>
                    </View>
                    <Text style={styles.purchaseAmount}>{purchase.amount}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <>
            <View style={styles.empty}>
              <OverviewIcon name="clock" color={palette.accent} />
              <View style={styles.rowText}>
                <Text style={styles.emptyTitle}>Покупок ще немає</Text>
                <Text style={styles.caption}>
                  Додай витрату вручну або відскануй чек.
                </Text>
              </View>
            </View>
            <Button label="Додати першу витрату" theme={theme} labelStyle={styles.buttonLabel} disabled />
          </>
        )}
      </ScrollView>
      <View accessibilityRole="tablist" style={styles.tabBar}>
        {tabs.map(({ label, icon, active }) => (
          <View
            key={label}
            accessible
            accessibilityLabel={label}
            accessibilityRole="tab"
            accessibilityState={{ selected: active, disabled: !active }}
            style={[styles.tab, active && styles.activeTab]}
          >
            <OverviewIcon name={icon} color={active ? palette.accent : palette.textSecondary} />
            <Text style={[styles.tabLabel, active && styles.activeTabLabel]}>{label}</Text>
          </View>
        ))}
      </View>
      {transitionColor && (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: transitionColor, opacity: transitionOpacity },
          ]}
        />
      )}
    </SafeAreaView>
  );
}

function createOverviewStyles(palette, fontsLoaded = false) {
  const regular = fontsLoaded
    ? { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' }
    : { fontWeight: '400' };
  const bold = fontsLoaded
    ? { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' }
    : { fontWeight: '700' };

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.background,
    },
    content: {
      paddingHorizontal: spacing.screen,
      paddingBottom: spacing.xl,
      gap: spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    previewToolbar: { marginBottom: -spacing.md },
    title: { ...typography.title, ...bold, fontSize: 34, lineHeight: 41, color: palette.text, flexShrink: 1 },
    sectionTitle: { ...typography.sectionTitle, ...bold, fontSize: 22, lineHeight: 28, color: palette.text, flexShrink: 1 },
    label: { ...typography.label, ...bold, fontSize: 16, lineHeight: 21, color: palette.text },
    caption: { ...typography.caption, ...regular, color: palette.textSecondary },
    buttonLabel: bold,
    previewLabel: { ...typography.caption, ...bold },
    add: {
      width: 48,
      height: 48,
      borderRadius: spacing.lg,
      backgroundColor: palette.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    receipt: {
      alignItems: 'center',
      paddingTop: spacing.xs,
      paddingBottom: spacing.lg,
      gap: spacing.xs,
    },
    receiptEdge: {
      position: 'absolute',
      top: spacing.xs,
      left: 0,
      right: 0,
      bottom: -spacing.xs,
      borderRadius: radius.card,
      backgroundColor: palette.summaryEdge,
    },
    receiptFace: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.card,
      backgroundColor: palette.summaryBackground,
    },
    receiptCaption: {
      ...regular,
      fontSize: 14,
      lineHeight: 20,
      color: palette.text,
      marginTop: -spacing.sm,
    },
    perforation: {
      alignSelf: 'stretch',
      height: spacing.md,
      justifyContent: 'center',
    },
    perforationLine: {
      marginHorizontal: spacing.lg,
    },
    cutout: {
      position: 'absolute',
      top: 0,
      width: spacing.md,
      height: spacing.md,
      borderRadius: radius.pill,
      backgroundColor: palette.background,
    },
    leftCutout: { left: -spacing.md / 2 },
    rightCutout: { right: -spacing.md / 2 },
    amount: { ...typography.amount, ...bold, fontSize: 48, lineHeight: 58, color: palette.summaryAmount },
    receiptHoles: {
      position: 'absolute',
      bottom: -spacing.xs,
      left: spacing.md,
      right: spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    receiptHole: {
      width: spacing.sm,
      height: spacing.sm,
      borderRadius: radius.pill,
      backgroundColor: palette.background,
    },
    applePay: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: size.borderWidth,
      borderColor: palette.border,
      borderRadius: spacing.lg,
      backgroundColor: palette.surface,
      marginTop: -spacing.xs,
      minHeight: 64,
      padding: spacing.sm,
      gap: spacing.md,
    },
    applePayBadge: { backgroundColor: palette.accentSubtle },
    rowText: { flex: 1, gap: spacing.xs },
    allPurchases: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    empty: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: palette.accentSubtle,
      borderRadius: radius.field,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    emptyTitle: { ...typography.label, ...bold, color: palette.accent },
    link: {
      ...typography.caption,
      ...bold,
      alignSelf: 'flex-start',
      color: palette.accent,
      paddingVertical: (size.minTouchTarget - typography.caption.lineHeight) / 2,
      textDecorationLine: 'underline',
    },
    month: {
      alignSelf: 'stretch',
      minHeight: size.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: size.minTouchTarget,
    },
    monthLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xl + spacing.sm,
      maxWidth: '100%',
    },
    monthText: { flexShrink: 1, textAlign: 'center' },
    monthChevronSlot: { width: size.icon, flexShrink: 0 },
    purchases: {
      marginTop: -spacing.xs,
      gap: spacing.sm,
    },
    timeline: {
      position: 'absolute',
      top: 32,
      bottom: 32,
      left: spacing.xs,
      width: size.borderWidth,
      backgroundColor: palette.accent,
    },
    purchaseLine: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    timelineDot: {
      width: spacing.sm + size.borderWidth,
      height: spacing.sm + size.borderWidth,
      borderRadius: radius.pill,
      borderWidth: size.borderWidth,
      borderColor: palette.accent,
      backgroundColor: palette.accentSubtle,
    },
    purchase: {
      flex: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      alignContent: 'center',
      gap: spacing.md,
      padding: spacing.sm,
      minHeight: 64,
      backgroundColor: palette.surface,
      borderWidth: size.borderWidth,
      borderColor: palette.border,
      borderRadius: spacing.lg,
    },
    badge: {
      width: 40,
      height: 40,
      borderRadius: radius.button,
      alignItems: 'center',
      justifyContent: 'center',
    },
    purchaseDetails: { flexGrow: 1, flexBasis: 100 },
    purchaseAmount: {
      ...typography.rowAmount,
      ...bold,
      marginStart: 'auto',
      color: palette.expense,
    },
    tabBar: {
      flexDirection: 'row',
      minHeight: 70,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.sm,
      padding: spacing.xs,
      borderWidth: size.borderWidth,
      borderColor: palette.border,
      borderRadius: radius.card,
      backgroundColor: palette.surface,
    },
    tab: {
      flex: 1,
      minHeight: size.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      borderRadius: spacing.lg,
      padding: spacing.xs,
    },
    activeTab: { backgroundColor: palette.accentSubtle },
    tabLabel: { ...typography.tabLabel, ...regular, color: palette.text, textAlign: 'center' },
    activeTabLabel: { ...bold, color: palette.accent },
  });
}

const overviewStyles = {
  light: createOverviewStyles(colors.light, true),
  dark: createOverviewStyles(colors.dark, true),
};

const fallbackStyles = {
  light: createOverviewStyles(colors.light),
  dark: createOverviewStyles(colors.dark),
};
