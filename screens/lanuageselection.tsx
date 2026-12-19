import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import Svg, { Path, Circle, Rect, Ellipse, G } from 'react-native-svg';

// Real Bootstrap Icons for React Native — each icon is its own SVG component.
// Package: react-native-bootstrap-icons (https://github.com/dstaley/react-native-bootstrap-icons)
import Globe2Icon from 'react-native-bootstrap-icons/icons/globe2';
import ChevronDownIcon from 'react-native-bootstrap-icons/icons/chevron-down';
import LightningChargeFillIcon from 'react-native-bootstrap-icons/icons/lightning-charge-fill';
import TreeFillIcon from 'react-native-bootstrap-icons/icons/tree-fill';
import ShieldCheckIcon from 'react-native-bootstrap-icons/icons/shield-check';

/**
 * languageselection.tsx
 * Kasi Fresh — Language Selection Screen
 * Fully responsive: mobile / tablet / laptop / desktop
 * Breakpoints are computed live from useWindowDimensions, so rotating
 * a device or resizing a browser window updates the layout immediately.
 *
 * Icons: real Bootstrap Icons via react-native-bootstrap-icons (react-native-svg based).
 */

// ---------------------------------------------------------------------------
// Small icon wrapper so call sites stay one-liners
// ---------------------------------------------------------------------------
function Icon({
  as: IconComponent,
  size = 16,
  color = '#000',
  style,
}: {
  as: React.ComponentType<any>;
  size?: number;
  color?: string;
  style?: any;
}) {
  return <IconComponent width={size} height={size} fill={color} style={style} />;
}

// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------
const COLORS = {
  bg: '#F4F6F1',
  card: '#FFFFFF',
  border: '#E7EAE3',
  primary: '#2E7D32',
  primaryDark: '#1B5E20',
  primaryLight: '#E8F5E9',
  selectedBg: '#F1FAF1',
  selectedBorder: '#2E7D32',
  text: '#1A2E1A',
  textMuted: '#5F6B5F',
  textFaint: '#8A958A',
  iconCircleBg: '#E8F5E9',
};

const BREAKPOINTS = {
  mobile: 0,
  tablet: 600,
  laptop: 1024,
  desktop: 1280,
};

type DeviceType = 'mobile' | 'tablet' | 'laptop' | 'desktop';

function getDeviceType(width: number): DeviceType {
  if (width >= BREAKPOINTS.desktop) return 'desktop';
  if (width >= BREAKPOINTS.laptop) return 'laptop';
  if (width >= BREAKPOINTS.tablet) return 'tablet';
  return 'mobile';
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
type Language = {
  code: string;
  nativeName: string;
  englishName: string;
};

const LANGUAGES: Language[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'hi', nativeName: 'हिंदी', englishName: 'Hindi' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam' },
];

const BENEFITS = [
  {
    icon: LightningChargeFillIcon,
    title: 'Fast Delivery',
    subtitle: 'Quick delivery at your doorstep',
  },
  {
    icon: TreeFillIcon,
    title: 'Fresh Products',
    subtitle: 'Handpicked & 100% fresh',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Safe & Reliable',
    subtitle: 'Secure packaging and safe delivery',
  },
];

// ---------------------------------------------------------------------------
// Decorative grocery-bag + scooter illustration (pure SVG, no external assets)
// ---------------------------------------------------------------------------
function GroceryIllustration({ size = 280 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 0.78} viewBox="0 0 320 250">
      {/* soft background blob */}
      <Circle cx="160" cy="110" r="105" fill="#EAF3E8" />
      {/* dashed route */}
      <Path
        d="M260 55 C 230 70, 210 90, 195 100"
        stroke="#B7CDB2"
        strokeWidth="2"
        strokeDasharray="5,6"
        fill="none"
      />
      <Circle cx="262" cy="50" r="9" fill={COLORS.primary} />
      <Path d="M262 41 L268 50 L262 59 L256 50 Z" fill={COLORS.primary} />

      {/* paper bag (left, behind) */}
      <Rect x="35" y="120" width="70" height="90" rx="6" fill="#D9B98A" />
      <Rect x="35" y="120" width="70" height="18" rx="4" fill="#C7A06E" />

      {/* main green grocery bag */}
      <Rect x="70" y="135" width="140" height="105" rx="10" fill={COLORS.primary} />
      <Rect x="70" y="135" width="140" height="24" rx="6" fill={COLORS.primaryDark} />
      <Path
        d="M95 135 C 95 110, 115 100, 140 100"
        stroke="#1B5E20"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d="M185 135 C 185 110, 165 100, 140 100"
        stroke="#1B5E20"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />

      {/* veggies poking out of the bag */}
      <Circle cx="100" cy="95" r="20" fill="#E53935" />
      <Circle cx="135" cy="80" r="22" fill="#43A047" />
      <Circle cx="170" cy="90" r="18" fill="#FB8C00" />
      <Rect x="150" y="55" width="14" height="55" rx="7" fill="#F5F5F5" />
      <Path d="M120 70 q15 -25 35 -10" stroke="#2E7D32" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* bag label */}
      <Rect x="80" y="170" width="60" height="60" rx="6" fill="#FFFFFF" opacity={0.12} />

      {/* scooter (right) */}
      <G>
        <Circle cx="245" cy="225" r="16" fill="#222" />
        <Circle cx="245" cy="225" r="7" fill="#555" />
        <Circle cx="170" cy="225" r="16" fill="#222" />
        <Circle cx="170" cy="225" r="7" fill="#555" />
        <Path
          d="M170 225 L185 195 L225 195 L245 225"
          stroke={COLORS.primary}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Rect x="178" y="178" width="38" height="24" rx="6" fill={COLORS.primaryDark} />
        <Path d="M225 195 L235 170" stroke="#222" strokeWidth="6" strokeLinecap="round" />
        <Path d="M225 170 L242 170" stroke="#222" strokeWidth="6" strokeLinecap="round" />
      </G>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function LanguageSelection({
  onContinue,
}: {
  onContinue?: (languageCode: string) => void;
}) {
  const { width } = useWindowDimensions();
  const device = getDeviceType(width);
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';
  const isDesktopLayout = device === 'laptop' || device === 'desktop';

  const [selectedLang, setSelectedLang] = useState('en');
  const [isContinuing, setIsContinuing] = useState(false);

  const containerMaxWidth = isDesktopLayout ? 1040 : width;
  const horizontalPadding = isMobile ? 16 : isTablet ? 32 : 0;

  const handleContinue = () => {
    setIsContinuing(true);
    onContinue?.(selectedLang);
    setTimeout(() => setIsContinuing(false), 1200);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            {
              maxWidth: containerMaxWidth,
              width: isDesktopLayout ? '100%' : width,
              marginTop: isDesktopLayout ? 24 : 0,
              borderRadius: isDesktopLayout ? 20 : 0,
              borderWidth: isDesktopLayout ? 1 : 0,
            },
          ]}
        >
          {/* ---------------- TOP BAR: logo + language switcher ---------------- */}
          <View
            style={[
              styles.topBar,
              { paddingHorizontal: isMobile ? 20 : isTablet ? 28 : 40 },
            ]}
          >
            <View>
              <View style={styles.logoRow}>
                <Text style={styles.logoKasi}>kasi</Text>
                <Text style={styles.logoFresh}> fresh</Text>
                <Svg width={18} height={18} viewBox="0 0 24 24" style={{ marginLeft: 2, marginTop: -14 }}>
                  <Path
                    d="M12 2 C8 6 8 12 12 14 C16 12 16 6 12 2 Z"
                    fill="#66BB6A"
                  />
                </Svg>
              </View>
              <Text style={styles.tagline}>Fresh groceries, fast to your door.</Text>
            </View>

            <TouchableOpacity style={styles.langSwitcher} activeOpacity={0.7}>
              <Icon as={Globe2Icon} size={16} color={COLORS.text} />
              <Text style={styles.langSwitcherText}>English</Text>
              <Icon as={ChevronDownIcon} size={12} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* ---------------- BODY ---------------- */}
          <View
            style={[
              styles.bodyRow,
              {
                flexDirection: isDesktopLayout ? 'row' : 'column',
                paddingHorizontal: isMobile ? 20 : isTablet ? 32 : 40,
                paddingTop: isMobile ? 24 : 32,
                paddingBottom: isMobile ? 24 : 32,
              },
            ]}
          >
            {/* LEFT: illustration + benefits (desktop/laptop only show full panel) */}
            {isDesktopLayout && (
              <View style={[styles.leftPanel, { marginRight: 48 }]}>
                <View style={styles.illustrationWrap}>
                  <GroceryIllustration size={300} />
                </View>

                <View style={styles.benefitsList}>
                  {BENEFITS.map((b) => (
                    <BenefitRow key={b.title} icon={b.icon} title={b.title} subtitle={b.subtitle} />
                  ))}
                </View>
              </View>
            )}

            {/* RIGHT: language list + continue */}
            <View style={[styles.rightPanel, isDesktopLayout && { flex: 1 }]}>
              <Text
                style={[
                  styles.selectTitle,
                  { fontSize: isMobile ? 20 : 24, textAlign: isDesktopLayout ? 'left' : 'center' },
                ]}
              >
                Select your language
              </Text>

              <View style={styles.langList}>
                {LANGUAGES.map((lang) => (
                  <LanguageOption
                    key={lang.code}
                    language={lang}
                    selected={selectedLang === lang.code}
                    onPress={() => setSelectedLang(lang.code)}
                  />
                ))}
              </View>

              <TouchableOpacity
                style={[styles.continueBtn, isContinuing && styles.continueBtnPressed]}
                activeOpacity={0.85}
                onPress={handleContinue}
              >
                <Text style={styles.continueBtnText}>
                  {isContinuing ? 'Continuing…' : 'Continue'}
                </Text>
              </TouchableOpacity>

              <View style={styles.footerNote}>
                <Icon as={ShieldCheckIcon} size={14} color={COLORS.primary} />
                <Text style={styles.footerNoteText}>
                  Your language preference helps us provide a better experience
                </Text>
              </View>

              {/* Mobile-only: compact benefits strip so nothing from the design is lost */}
              {!isDesktopLayout && (
                <View style={styles.mobileBenefitsList}>
                  {BENEFITS.map((b) => (
                    <BenefitRow key={b.title} icon={b.icon} title={b.title} subtitle={b.subtitle} />
                  ))}
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function BenefitRow({
  icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.benefitRow}>
      <View style={styles.benefitIconCircle}>
        <Icon as={icon} size={16} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.benefitTitle}>{title}</Text>
        <Text style={styles.benefitSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

function LanguageOption({
  language,
  selected,
  onPress,
}: {
  language: Language;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.langOption, selected && styles.langOptionSelected]}
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <View>
        <Text style={[styles.langNative, selected && styles.langNativeSelected]}>
          {language.nativeName}
        </Text>
        <Text style={styles.langEnglish}>{language.englishName}</Text>
      </View>

      <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
        {selected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  card: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },

  // ---- Top bar ----
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 24,
    paddingBottom: 16,
    flexWrap: 'wrap',
    gap: 12,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoKasi: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primaryDark,
    fontStyle: 'italic',
  },
  logoFresh: {
    fontSize: 26,
    fontWeight: '800',
    color: '#7CB342',
    fontStyle: 'italic',
  },
  tagline: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  langSwitcher: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langSwitcherText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  // ---- Body ----
  bodyRow: {},
  leftPanel: {
    width: 320,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginBottom: 28,
  },
  benefitsList: {
    gap: 18,
  },

  rightPanel: {},
  selectTitle: {
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 20,
  },
  langList: {
    gap: 12,
    marginBottom: 24,
  },
  langOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  langOptionSelected: {
    backgroundColor: COLORS.selectedBg,
    borderColor: COLORS.selectedBorder,
  },
  langNative: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  langNativeSelected: {
    color: COLORS.primaryDark,
  },
  langEnglish: {
    fontSize: 12.5,
    color: COLORS.textMuted,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },

  continueBtn: {
    backgroundColor: COLORS.primary,
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  continueBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  continueBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  footerNoteText: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    textAlign: 'center',
    flexShrink: 1,
  },

  // ---- Mobile-only benefits strip ----
  mobileBenefitsList: {
    marginTop: 28,
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 24,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  benefitIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.iconCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  benefitSubtitle: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    marginTop: 1,
  },
});