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
    Linking,
} from 'react-native';

// Real Bootstrap Icons for React Native — each icon is its own SVG component.
// Package: react-native-bootstrap-icons (https://github.com/dstaley/react-native-bootstrap-icons)
import HeadsetIcon from 'react-native-bootstrap-icons/icons/headset';
import WhatsappIcon from 'react-native-bootstrap-icons/icons/whatsapp';
import QuestionCircleFillIcon from 'react-native-bootstrap-icons/icons/question-circle-fill';
import EnvelopeFillIcon from 'react-native-bootstrap-icons/icons/envelope-fill';
import EnvelopeIcon from 'react-native-bootstrap-icons/icons/envelope';
import GeoAltFillIcon from 'react-native-bootstrap-icons/icons/geo-alt-fill';
import ClockIcon from 'react-native-bootstrap-icons/icons/clock';
import ChevronRightIcon from 'react-native-bootstrap-icons/icons/chevron-right';
import ArrowRightIcon from 'react-native-bootstrap-icons/icons/arrow-right';
import TelephoneFillIcon from 'react-native-bootstrap-icons/icons/telephone-fill';
import ChevronLeftIcon from 'react-native-bootstrap-icons/icons/chevron-left';
import Cart3Icon from 'react-native-bootstrap-icons/icons/cart3';
import HouseIcon from 'react-native-bootstrap-icons/icons/house';
import GridIcon from 'react-native-bootstrap-icons/icons/grid';
import ReceiptIcon from 'react-native-bootstrap-icons/icons/receipt';
import PersonIcon from 'react-native-bootstrap-icons/icons/person';

/**
 * cart.tsx
 * FreshCart — Help & Support Screen
 * Fully responsive: mobile / tablet / laptop / desktop
 * Breakpoints are computed live from useWindowDimensions, so rotating
 * a device or resizing a browser window updates the layout immediately.
 *
 * NOTE: per request, the web view intentionally has NO sidebar and NO header —
 * only the Help & Support content area is rendered, centered on the page,
 * on every breakpoint (mobile/tablet/laptop/desktop).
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
    bg: '#F7F8F5',
    card: '#FFFFFF',
    border: '#E8EBE4',
    primary: '#2E7D32',
    primaryDark: '#1B5E20',
    primarySoft: '#EAF4EA',
    text: '#1C2A1B',
    textMuted: '#6B7568',
    textFaint: '#9AA294',
    whatsapp: '#25D366',
    whatsappSoft: '#E7F8ED',
    faqSoft: '#E9EAFB',
    faqColor: '#5B5FE0',
    mailSoft: '#FDF1DC',
    mailColor: '#E0A933',
    badgeRed: '#E0432B',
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
const SUPPORT_PHONE = '+918328387171';
const SUPPORT_EMAIL = 'kasireddyvenna01@gmail.com';

const QUICK_ACTIONS = [
    {
        key: 'whatsapp',
        icon: WhatsappIcon,
        iconBg: COLORS.whatsappSoft,
        iconColor: COLORS.whatsapp,
        title: 'WhatsApp',
        subtitle: 'Chat with us on WhatsApp for quick support.',
        mobileSubtitle: 'Chat with us on WhatsApp',
        cta: 'Chat Now',
    },
    {
        key: 'faqs',
        icon: QuestionCircleFillIcon,
        iconBg: COLORS.faqSoft,
        iconColor: COLORS.faqColor,
        title: 'FAQs',
        subtitle: 'Find answers to common questions.',
        mobileSubtitle: 'Find answers to common questions',
        cta: 'View FAQs',
    },
    {
        key: 'email',
        icon: EnvelopeFillIcon,
        iconBg: COLORS.mailSoft,
        iconColor: COLORS.mailColor,
        title: 'Email Us',
        subtitle: "Drop us an email and we'll get back to you.",
        mobileSubtitle: 'Drop us an email',
        cta: 'Send Email',
    },
];

const CONTACT_ITEMS = [
    {
        key: 'email',
        icon: EnvelopeIcon,
        title: 'Email Support',
        lines: [SUPPORT_EMAIL],
    },
    {
        key: 'office',
        icon: GeoAltFillIcon,
        title: 'Registered Office',
        lines: ['Plot No 123, Hitech City, Hyderabad - 500081'],
    },
    {
        key: 'timing',
        icon: ClockIcon,
        title: 'Support Timings',
        lines: ['8:00 AM to 10:00 PM (All Days)'],
    },
];

const TABS = [
    { key: 'Home', icon: HouseIcon },
    { key: 'Categories', icon: GridIcon },
    { key: 'Cart', icon: Cart3Icon },
    { key: 'Orders', icon: ReceiptIcon },
    { key: 'Profile', icon: PersonIcon },
];

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function HelpSupport({
    onNavigate,
    hideHeader = false,
}: {
    onNavigate?: (screen: string) => void;
    hideHeader?: boolean;
}) {
    const { width } = useWindowDimensions();
    const device = getDeviceType(width);
    const isMobile = device === 'mobile';
    const isTablet = device === 'tablet';
    const isDesktopLayout = device === 'laptop' || device === 'desktop';

    const [activeTab, setActiveTab] = useState('Profile');
    const [cartCount] = useState(3);

    const containerMaxWidth = width;
    const horizontalPadding = isMobile ? 16 : isTablet ? 24 : 32;

    const handleCall = async () => {
        const telUrl = `tel:${SUPPORT_PHONE}`;
        if (Platform.OS === 'web' && typeof document !== 'undefined') {
            try {
                const a = document.createElement('a');
                a.href = telUrl;
                a.style.display = 'none';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            } catch {
                // fallback below
            }
            if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(SUPPORT_PHONE).catch(() => {});
            }
            window.alert(`Calling Customer Care: ${SUPPORT_PHONE}\n(If no dialer app opened on your PC, the number has been copied to your clipboard.)`);
            return;
        }
        try {
            const supported = await Linking.canOpenURL(telUrl);
            if (supported) {
                await Linking.openURL(telUrl);
            } else {
                await Linking.openURL(`tel:8328387171`);
            }
        } catch {
            alert(`Please call Customer Care directly at ${SUPPORT_PHONE}`);
        }
    };

    const handleQuickAction = (key: string) => {
        if (key === 'whatsapp') {
            Linking.openURL(`https://wa.me/${SUPPORT_PHONE.replace('+', '')}`).catch(() => { });
        } else if (key === 'email') {
            Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() => { });
        } else if (key === 'faqs') {
            onNavigate?.('faqs');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

            {/* ---------------- MOBILE-ONLY TOP BAR ---------------- */}
            {!hideHeader && !isDesktopLayout && (
                <View style={[styles.mobileTopBar, { paddingHorizontal: isTablet ? 24 : 16 }]}>
                    <TouchableOpacity activeOpacity={0.7} style={styles.mobileBackBtn}>
                        <Icon as={ChevronLeftIcon} size={20} color={COLORS.text} />
                    </TouchableOpacity>
                    <Text style={styles.mobileTopTitle}>Help &amp; Support</Text>
                    <TouchableOpacity activeOpacity={0.7} style={styles.mobileCartBtn}>
                        <Icon as={Cart3Icon} size={20} color={COLORS.text} />
                        {cartCount > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            )}

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={[
                        styles.pageInner,
                        {
                            maxWidth: containerMaxWidth,
                            width: '100%',
                            paddingHorizontal: horizontalPadding,
                            paddingTop: isDesktopLayout ? 32 : 16,
                        },
                    ]}
                >
                    {/* ---------------- DESKTOP-ONLY TITLE BLOCK ---------------- */}
                    {isDesktopLayout && (
                        <View style={styles.titleBlock}>
                            <Text style={styles.pageTitle}>Help &amp; Support</Text>
                            <Text style={styles.pageSubtitle}>
                                We&apos;re here to help! Choose a way to get in touch with us.
                            </Text>
                        </View>
                    )}

                    {/* ---------------- CALL US (hero card) ---------------- */}
                    <View
                        style={[
                            styles.callUsCard,
                            { flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' },
                        ]}
                    >
                        <View style={styles.callUsIconCircle}>
                            <Icon as={HeadsetIcon} size={28} color={COLORS.primary} />
                        </View>

                        <View style={[styles.callUsTextWrap, isMobile && { marginTop: 14, marginLeft: 0 }]}>
                            <Text style={styles.callUsTitle}>Call Us</Text>
                            <Text style={styles.callUsLine}>
                                Customer Care: <Text style={styles.callUsLineBold}>+91 8328387171</Text>
                            </Text>
                            {isDesktopLayout && (
                                <Text style={styles.callUsHint}>
                                    Our support team is available 7 days a week from 8:00 AM to 10:00 PM.
                                </Text>
                            )}
                            {!isDesktopLayout && (
                                <Text style={styles.callUsHint}>8:00 AM to 10:00 PM (All Days)</Text>
                            )}
                        </View>

                        <TouchableOpacity
                            style={[styles.callNowBtn, isMobile && { width: '100%', marginTop: 16 }]}
                            activeOpacity={0.85}
                            onPress={handleCall}
                        >
                            <Text style={styles.callNowText}>Call Now</Text>
                            <Icon as={TelephoneFillIcon} size={14} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>

                    {/* ---------------- QUICK ACTIONS: WhatsApp / FAQs / Email ---------------- */}
                    {isDesktopLayout ? (
                        <View style={styles.quickActionsRow}>
                            {QUICK_ACTIONS.map((action) => (
                                <TouchableOpacity
                                    key={action.key}
                                    style={styles.quickActionCardDesktop}
                                    activeOpacity={0.8}
                                    onPress={() => handleQuickAction(action.key)}
                                >
                                    <View style={[styles.quickActionIconCircle, { backgroundColor: action.iconBg }]}>
                                        <Icon as={action.icon} size={18} color={action.iconColor} />
                                    </View>
                                    <Text style={styles.quickActionTitle}>{action.title}</Text>
                                    <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
                                    <View style={styles.quickActionCtaRow}>
                                        <Text style={styles.quickActionCta}>{action.cta}</Text>
                                        <Icon as={ArrowRightIcon} size={12} color={COLORS.primary} />
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.quickActionsListMobile}>
                            {QUICK_ACTIONS.map((action, idx) => (
                                <TouchableOpacity
                                    key={action.key}
                                    style={[
                                        styles.quickActionRowMobile,
                                        idx === QUICK_ACTIONS.length - 1 && { borderBottomWidth: 0 },
                                    ]}
                                    activeOpacity={0.7}
                                    onPress={() => handleQuickAction(action.key)}
                                >
                                    <View style={[styles.quickActionIconCircle, { backgroundColor: action.iconBg }]}>
                                        <Icon as={action.icon} size={18} color={action.iconColor} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.quickActionTitleMobile}>{action.title}</Text>
                                        <Text style={styles.quickActionSubtitleMobile}>{action.mobileSubtitle}</Text>
                                    </View>
                                    <Icon as={ChevronRightIcon} size={16} color={COLORS.textFaint} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* ---------------- CONTACT US ---------------- */}
                    <Text style={styles.sectionTitle}>Contact Us</Text>
                    <View style={styles.contactCard}>
                        {CONTACT_ITEMS.map((item, idx) => (
                            <View
                                key={item.key}
                                style={[
                                    styles.contactRow,
                                    idx < CONTACT_ITEMS.length - 1 && styles.contactRowBorder,
                                ]}
                            >
                                <Icon as={item.icon} size={17} color={COLORS.text} style={{ marginTop: 2 }} />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.contactTitle}>{item.title}</Text>
                                    {item.lines.map((line) => (
                                        <Text key={line} style={styles.contactLine}>
                                            {line}
                                        </Text>
                                    ))}
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* ---------------- STILL NEED HELP ---------------- */}
                    <View
                        style={[
                            styles.stillNeedHelpCard,
                            { flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' },
                        ]}
                    >
                        <View style={styles.stillNeedHelpIconCircle}>
                            <Icon as={HeadsetIcon} size={20} color={COLORS.primary} />
                        </View>
                        <View style={[styles.stillNeedHelpTextWrap, isMobile && { marginTop: 12, marginLeft: 0 }]}>
                            <Text style={styles.stillNeedHelpTitle}>Still need help?</Text>
                            <Text style={styles.stillNeedHelpSubtitle}>
                                Our support team is always ready to assist you.
                            </Text>
                            {!isDesktopLayout && (
                                <TouchableOpacity activeOpacity={0.7} style={styles.visitHelpLinkMobile} onPress={() => onNavigate?.('faqs')}>
                                    <Text style={styles.visitHelpLinkText}>Visit Help Center</Text>
                                    <Icon as={ArrowRightIcon} size={12} color={COLORS.primary} />
                                </TouchableOpacity>
                            )}
                        </View>

                        {isDesktopLayout && (
                            <TouchableOpacity style={styles.visitHelpBtn} activeOpacity={0.8} onPress={() => onNavigate?.('faqs')}>
                                <Text style={styles.visitHelpBtnText}>Visit Help Center</Text>
                                <Icon as={ArrowRightIcon} size={13} color={COLORS.text} />
                            </TouchableOpacity>
                        )}
                    </View>

                    <View style={{ height: isDesktopLayout ? 32 : 100 }} />
                </View>
            </ScrollView>

            {/* ---------------- BOTTOM TAB BAR (mobile/tablet only) ---------------- */}
            {!hideHeader && !isDesktopLayout && (
                <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} cartCount={cartCount} />
            )}
        </SafeAreaView>
    );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function BottomTabBar({
    activeTab,
    setActiveTab,
    cartCount,
}: {
    activeTab: string;
    setActiveTab: (t: string) => void;
    cartCount: number;
}) {
    return (
        <View style={styles.tabBar}>
            {TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                    <TouchableOpacity
                        key={tab.key}
                        style={styles.tabItem}
                        activeOpacity={0.7}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <View>
                            <Icon
                                as={tab.icon}
                                size={20}
                                color={isActive ? COLORS.primary : COLORS.textFaint}
                            />
                            {tab.key === 'Cart' && cartCount > 0 && (
                                <View style={styles.tabCartBadge}>
                                    <Text style={styles.tabCartBadgeText}>{cartCount}</Text>
                                </View>
                            )}
                        </View>
                        <Text style={[styles.tabLabel, isActive && { color: COLORS.primary, fontWeight: '700' }]}>
                            {tab.key}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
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
    pageInner: {
        paddingBottom: 16,
    },

    // ---- Mobile top bar ----
    mobileTopBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingVertical: 14,
    },
    mobileBackBtn: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    mobileTopTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text,
    },
    mobileCartBtn: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    cartBadge: {
        position: 'absolute',
        top: -6,
        right: -2,
        backgroundColor: COLORS.badgeRed,
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 3,
    },
    cartBadgeText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '800',
    },

    // ---- Desktop title block ----
    titleBlock: {
        marginBottom: 24,
    },
    pageTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 6,
    },
    pageSubtitle: {
        fontSize: 14.5,
        color: COLORS.textMuted,
    },

    // ---- Call Us hero card ----
    callUsCard: {
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 16,
        padding: 18,
        marginTop: 16,
        marginBottom: 20,
    },
    callUsIconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primarySoft,
        justifyContent: 'center',
        alignItems: 'center',
    },
    callUsTextWrap: {
        flex: 1,
        marginLeft: 18,
    },
    callUsTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 4,
    },
    callUsLine: {
        fontSize: 13.5,
        color: COLORS.textMuted,
        marginBottom: 4,
    },
    callUsLineBold: {
        fontWeight: '700',
        color: COLORS.text,
    },
    callUsHint: {
        fontSize: 12.5,
        color: COLORS.textFaint,
        lineHeight: 18,
    },
    callNowBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: COLORS.primary,
        paddingHorizontal: 22,
        height: 46,
        borderRadius: 10,
    },
    callNowText: {
        color: '#FFFFFF',
        fontSize: 14.5,
        fontWeight: '700',
    },

    // ---- Quick actions (desktop: 3-card grid) ----
    quickActionsRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 28,
    },
    quickActionCardDesktop: {
        flex: 1,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 14,
        padding: 16,
    },
    quickActionIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    quickActionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    quickActionSubtitle: {
        fontSize: 12.5,
        color: COLORS.textMuted,
        lineHeight: 18,
        marginBottom: 12,
    },
    quickActionCtaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    quickActionCta: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.primary,
    },

    // ---- Quick actions (mobile: stacked list) ----
    quickActionsListMobile: {
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 14,
        marginBottom: 24,
        overflow: 'hidden',
    },
    quickActionRowMobile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    quickActionTitleMobile: {
        fontSize: 14.5,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 2,
    },
    quickActionSubtitleMobile: {
        fontSize: 12,
        color: COLORS.textMuted,
    },

    // ---- Contact Us ----
    sectionTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 12,
    },
    contactCard: {
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 14,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    contactRow: {
        flexDirection: 'row',
        gap: 14,
        paddingVertical: 16,
    },
    contactRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    contactTitle: {
        fontSize: 14.5,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 3,
    },
    contactLine: {
        fontSize: 13,
        color: COLORS.textMuted,
        lineHeight: 19,
    },

    // ---- Still need help ----
    stillNeedHelpCard: {
        backgroundColor: COLORS.primarySoft,
        borderRadius: 14,
        padding: 18,
    },
    stillNeedHelpIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.card,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stillNeedHelpTextWrap: {
        flex: 1,
        marginLeft: 16,
    },
    stillNeedHelpTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 3,
    },
    stillNeedHelpSubtitle: {
        fontSize: 13,
        color: COLORS.textMuted,
        lineHeight: 19,
    },
    visitHelpLinkMobile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 8,
    },
    visitHelpLinkText: {
        fontSize: 13.5,
        fontWeight: '700',
        color: COLORS.primary,
    },
    visitHelpBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: 18,
        height: 44,
        borderRadius: 10,
    },
    visitHelpBtnText: {
        fontSize: 13.5,
        fontWeight: '700',
        color: COLORS.text,
    },

    // ---- Bottom tab bar ----
    tabBar: {
        flexDirection: 'row',
        backgroundColor: COLORS.card,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 8,
        paddingBottom: Platform.OS === 'ios' ? 24 : 10,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        gap: 3,
    },
    tabLabel: {
        fontSize: 11,
        color: COLORS.textFaint,
    },
    tabCartBadge: {
        position: 'absolute',
        top: -6,
        right: -10,
        backgroundColor: COLORS.badgeRed,
        borderRadius: 8,
        minWidth: 15,
        height: 15,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 3,
    },
    tabCartBadgeText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '800',
    },
});