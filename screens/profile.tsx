// profile.tsx
// ─────────────────────────────────────────────────────────────
// FreshCart — Account / Profile Screen
// Fully responsive (mobile, tablet, laptop, desktop) using
// Dimensions — no fixed header or sidebar, content adapts
// to a fluid centered column with a stats grid that re-flows.
// ─────────────────────────────────────────────────────────────

import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useRef, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    Image,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Modal,
    TextInput,
} from "react-native";

// ─────────────────────────────────────────────────────────────
// ICONS — mapped to reliable Ionicons (works on Web & Native)
// ─────────────────────────────────────────────────────────────
const BI_TO_ION: Record<string, keyof typeof Ionicons.glyphMap> = {
    "pencil": "pencil-outline",
    "telephone-fill": "call",
    "envelope-fill": "mail",
    "bag-check-fill": "bag-check",
    "tag-fill": "pricetag",
    "star-fill": "star",
    "heart-fill": "heart",
    "arrow-right-short": "arrow-forward",
    "person-fill": "person",
    "geo-alt-fill": "location",
    "credit-card-fill": "card",
    "bell-fill": "notifications",
    "shield-lock-fill": "shield-checkmark",
    "chevron-right": "chevron-forward",
    "headset": "headset",
    "question-circle": "help-circle-outline",
    "truck": "car-outline",
    "patch-check-fill": "checkmark-circle",
    "lock-fill": "lock-closed",
    "search": "search",
    "bell": "notifications-outline",
    "house-fill": "home",
    "grid-fill": "grid",
    "cart-fill": "cart",
    "list-check": "list",
    "person-circle": "person-circle",
    "chevron-down": "chevron-down",
    "bag-fill": "bag",
    "x-lg": "close",
    "camera": "camera",
};

type BIName = keyof typeof BI_TO_ION | string;

const BI: React.FC<{
    name: BIName;
    size?: number;
    color?: string;
    style?: object;
}> = ({ name, size = 18, color = "#2e7d32", style }) => (
    <Ionicons
        name={BI_TO_ION[name] ?? "help-circle-outline"}
        size={size}
        color={color}
        style={style as any}
    />
);

// ─────────────────────────────────────────────────────────────
// RESPONSIVE HOOK
// ─────────────────────────────────────────────────────────────
function useWindowDimensions() {
    const [dims, setDims] = React.useState(Dimensions.get("window"));
    React.useEffect(() => {
        const sub = Dimensions.addEventListener("change", ({ window }) => setDims(window));
        return () => sub?.remove?.();
    }, []);
    return dims;
}

// Breakpoints
const BP = {
    mobile: 0,
    tablet: 600,
    laptop: 960,
    desktop: 1280,
};

type DeviceType = "mobile" | "tablet" | "laptop" | "desktop";

function getDeviceType(width: number): DeviceType {
    if (width >= BP.desktop) return "desktop";
    if (width >= BP.laptop) return "laptop";
    if (width >= BP.tablet) return "tablet";
    return "mobile";
}

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
const STATS = [
    { id: "orders", icon: "bag-check-fill", iconBg: "#e3f3e6", iconColor: "#2e7d32", label: "Total Orders", value: "24", linkText: "View all orders" },
    { id: "savings", icon: "tag-fill", iconBg: "#fef3e3", iconColor: "#e07820", label: "Total Savings", value: "₹1,248", linkText: "View savings" },
    { id: "reviews", icon: "star-fill", iconBg: "#fff7e0", iconColor: "#f5a623", label: "My Reviews", value: "12", linkText: "View reviews" },
    { id: "saved", icon: "heart-fill", iconBg: "#fde8ec", iconColor: "#e0527a", label: "Saved Items", value: "18", linkText: "View items" },
];

const SETTINGS = [
    { id: "profile", icon: "person-fill", title: "Profile Information", subtitle: "Manage your personal details" },
    { id: "addresses", icon: "geo-alt-fill", title: "Addresses", subtitle: "Add or manage your addresses" },
    { id: "payments", icon: "credit-card-fill", title: "Payment Methods", subtitle: "Add or manage payment methods" },
    { id: "notifications", icon: "bell-fill", title: "Notifications", subtitle: "Manage your notification preferences" },
    { id: "privacy", icon: "shield-lock-fill", title: "Privacy & Security", subtitle: "Manage your privacy and security settings" },
];

const FOOTER_FEATURES = [
    { id: "delivery", icon: "truck", title: "Fast Delivery", subtitle: "Get your order in 10-30 mins", tint: "#2e7d32" },
    { id: "quality", icon: "patch-check-fill", title: "100% Quality", subtitle: "Fresh & handpicked products", tint: "#2e7d32" },
    { id: "payment", icon: "lock-fill", title: "Secure Payment", subtitle: "Multiple payment options", tint: "#2e7d32" },
    { id: "support", icon: "headset", title: "Help Center", subtitle: "24x7 Customer support", tint: "#2e7d32" },
];

const BOTTOM_NAV = [
    { id: "home", icon: "house-fill", label: "Home" },
    { id: "categories", icon: "grid-fill", label: "Categories" },
    { id: "cart", icon: "cart-fill", label: "Cart", badge: 3 },
    { id: "orders", icon: "list-check", label: "Orders" },
    { id: "profile", icon: "person-fill", label: "Profile", active: true },
];

// Stat card — used in the stats grid
const StatCard: React.FC<{
    stat: typeof STATS[number];
    compact: boolean;
    onPress?: () => void;
}> = ({ stat, compact, onPress }) => (
    <TouchableOpacity style={[S.statCard, compact && S.statCardCompact]} activeOpacity={0.7} onPress={onPress}>
        <View style={[S.statIconBox, { backgroundColor: stat.iconBg }]}>
            <BI name={stat.icon} size={compact ? 16 : 18} color={stat.iconColor} />
        </View>
        <View style={{ flex: 1 }}>
            <Text style={[S.statLabel, compact && S.statLabelCompact]} numberOfLines={1}>
                {stat.label}
            </Text>
            <Text style={[S.statValue, compact && S.statValueCompact]}>{stat.value}</Text>
            {!compact && (
                <View style={S.statLink}>
                    <Text style={S.statLinkText}>{stat.linkText}</Text>
                    <BI name="arrow-right-short" size={14} color="#2e7d32" />
                </View>
            )}
        </View>
    </TouchableOpacity>
);

// ─── HELPER VIEWS FOR DETAILED SECTIONS ───────────────────────────
const OrdersView = ({ isMobile }: { isMobile: boolean }) => {
    const [filter, setFilter] = useState<'all' | 'delivered' | 'cancelled'>('all');
    const mockOrders = [
        { id: "KF-9824", date: "June 28, 2026", items: "Potatoes (1 kg), Tomatoes (500g), Baby Spinach (250g)", total: 89, status: "Delivered", color: "#2e7d32" },
        { id: "KF-9512", date: "June 24, 2026", items: "Fresh Bananas (1 kg), Baby Spinach (250g)", total: 70, status: "Delivered", color: "#2e7d32" },
        { id: "KF-9401", date: "June 20, 2026", items: "Mango Special Box (3 kg)", total: 499, status: "Cancelled", color: "#d32f2f" },
        { id: "KF-9104", date: "June 15, 2026", items: "Red Apples (1 kg), Sweet Oranges (1 kg)", total: 270, status: "Delivered", color: "#2e7d32" },
    ];

    const filtered = mockOrders.filter(o => {
        if (filter === 'all') return true;
        return o.status.toLowerCase() === filter;
    });

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12 }}>
            <View style={S.pillsContainer}>
                {(['all', 'delivered', 'cancelled'] as const).map(tab => (
                    <TouchableOpacity
                        key={tab}
                        style={[S.pill, filter === tab && S.pillActive]}
                        onPress={() => setFilter(tab)}
                    >
                        <Text style={[S.pillText, filter === tab && S.pillTextActive]}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {filtered.map(order => (
                <View key={order.id} style={S.detailCard}>
                    <View style={S.rowBetween}>
                        <Text style={S.orderIdText}>{order.id}</Text>
                        <View style={[S.statusBadge, { backgroundColor: order.status === 'Delivered' ? '#e3f3e6' : '#ffebee' }]}>
                            <Text style={[S.statusBadgeText, { color: order.color }]}>{order.status}</Text>
                        </View>
                    </View>
                    <Text style={S.orderDateText}>{order.date}</Text>
                    <Text style={S.orderItemsText}>{order.items}</Text>
                    <View style={S.orderDivider} />
                    <View style={S.rowBetween}>
                        <Text style={S.orderTotalText}>Total: <Text style={{ fontWeight: '800', color: '#333' }}>₹{order.total}</Text></Text>
                        <TouchableOpacity style={S.reorderBtn} activeOpacity={0.7} onPress={() => alert(`Reordering ${order.id}`)}>
                            <Text style={S.reorderBtnText}>Reorder</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const SavingsView = () => {
    const mockSavingsBreakdown = [
        { name: "Promo Code Discounts", amt: 640, icon: "tag-fill", color: "#2e7d32" },
        { name: "Product Flat Discounts", amt: 450, icon: "patch-check-fill", color: "#e07820" },
        { name: "Free Delivery Savings", amt: 158, icon: "truck", color: "#1565c0" },
    ];

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12 }}>
            <LinearGradient
                colors={["#fef3e3", "#fffde7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={S.savingsHero}
            >
                <Text style={S.savingsHeroTitle}>Total Money Saved</Text>
                <Text style={S.savingsHeroAmt}>₹1,248</Text>
                <Text style={S.savingsHeroSub}>You are in the top 5% of KasiFresh savers this month! Keep saving! 🥳</Text>
            </LinearGradient>

            <Text style={S.subSectionTitle}>Savings Breakdown</Text>
            {mockSavingsBreakdown.map((item, idx) => (
                <View key={idx} style={S.savingsRowItem}>
                    <View style={[S.savingsIconBg, { backgroundColor: item.color + '15' }]}>
                        <BI name={item.icon} size={16} color={item.color} />
                    </View>
                    <Text style={S.savingsNameText}>{item.name}</Text>
                    <Text style={[S.savingsAmtText, { color: item.color }]}>+ ₹{item.amt}</Text>
                </View>
            ))}

            <View style={S.detailCard}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#333', marginBottom: 4 }}>KasiFresh Tip</Text>
                <Text style={{ fontSize: 12, color: '#666', lineHeight: 18 }}>
                    Shop under the "Seasonal Specials" and apply active coupons listed in the sidebar to maximize your cashbacks and savings!
                </Text>
            </View>
        </ScrollView>
    );
};

const ReviewsView = () => {
    const mockReviews = [
        { id: "1", prod: "Baby Spinach", date: "2 days ago", rating: 5, comment: "Extremely fresh leaves, delivered in just 7 mins! Excellent quality.", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=150&q=80" },
        { id: "2", prod: "Alphonso Mangoes", date: "1 week ago", rating: 4, comment: "Very sweet mangoes, but package box was a bit squished. Fruit quality is top-notch.", img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=150&q=80" },
        { id: "3", prod: "Fresh Coriander", date: "2 weeks ago", rating: 5, comment: "Nice aroma, very fresh. A must have for curries.", img: "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=150&q=80" },
    ];

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12 }}>
            <View style={S.ratingSummaryCard}>
                <Text style={S.ratingSummaryTitle}>Your Feedback Score</Text>
                <View style={S.ratingSummaryRow}>
                    <Text style={S.ratingSummaryScore}>4.8</Text>
                    <View>
                        <View style={{ flexDirection: 'row', gap: 2 }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <BI key={i} name="star-fill" size={12} color="#f5a623" />
                            ))}
                        </View>
                        <Text style={{ fontSize: 11, color: '#888', marginTop: 2 }}>Based on 12 reviews</Text>
                    </View>
                </View>
            </View>

            <Text style={S.subSectionTitle}>Recent Reviews</Text>
            {mockReviews.map(rev => (
                <View key={rev.id} style={S.detailCard}>
                    <View style={S.rowBetween}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <Image source={{ uri: rev.img }} style={S.revProductImg} />
                            <View>
                                <Text style={S.revProductName}>{rev.prod}</Text>
                                <View style={{ flexDirection: 'row', gap: 1.5, marginTop: 2 }}>
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <BI key={i} name="star-fill" size={9} color={i < rev.rating ? "#f5a623" : "#ddd"} />
                                    ))}
                                </View>
                            </View>
                        </View>
                        <Text style={S.revDateText}>{rev.date}</Text>
                    </View>
                    <Text style={S.revCommentText}>"{rev.comment}"</Text>
                </View>
            ))}
        </ScrollView>
    );
};

const SavedItemsView = () => {
    const [savedList, setSavedList] = useState([
        { id: 'p1', name: 'Potatoes', price: 45, unit: '1 kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&q=80' },
        { id: 'p2', name: 'Tomatoes', price: 24, unit: '500g', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&q=80' },
        { id: 'p6', name: 'Baby Spinach', price: 20, unit: '250g', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80' },
        { id: 'p9', name: 'Alphonso Mangoes', price: 250, unit: '1 kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80' },
    ]);

    const handleRemove = (id: string) => {
        setSavedList(c => c.filter(i => i.id !== id));
    };

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12 }}>
            {savedList.length === 0 ? (
                <View style={S.emptySavedState}>
                    <BI name="heart-fill" size={48} color="#e0527a" style={{ opacity: 0.3 }} />
                    <Text style={S.emptySavedText}>Your saved wishlist is empty</Text>
                </View>
            ) : (
                <View style={S.savedGrid}>
                    {savedList.map(item => (
                        <View key={item.id} style={S.savedCardItem}>
                            <View style={S.savedImgContainer}>
                                <Image source={{ uri: item.image }} style={S.savedProductImgCard} />
                                <TouchableOpacity style={S.removeHeartBtn} onPress={() => handleRemove(item.id)}>
                                    <BI name="heart-fill" size={13} color="#e0527a" />
                                </TouchableOpacity>
                            </View>
                            <View style={{ padding: 8 }}>
                                <Text style={S.savedItemName} numberOfLines={1}>{item.name}</Text>
                                <Text style={S.savedItemUnit}>{item.unit}</Text>
                                <View style={S.rowBetween}>
                                    <Text style={S.savedItemPrice}>₹{item.price}</Text>
                                    <TouchableOpacity style={S.savedAddBtn} activeOpacity={0.7} onPress={() => alert(`${item.name} added to cart!`)}>
                                        <Text style={S.savedAddBtnText}>Add</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </ScrollView>
    );
};

// Settings row — used in Account Settings list
const SettingsRow: React.FC<{
    item: typeof SETTINGS[number];
    isLast: boolean;
    onPress?: () => void;
}> = ({ item, isLast, onPress }) => (
    <TouchableOpacity
        style={[S.settingsRow, !isLast && S.settingsRowBorder]}
        activeOpacity={0.6}
        onPress={onPress}
    >
        <View style={S.settingsIconBox}>
            <BI name={item.icon} size={17} color="#444" />
        </View>
        <View style={{ flex: 1 }}>
            <Text style={S.settingsTitle}>{item.title}</Text>
            <Text style={S.settingsSubtitle}>{item.subtitle}</Text>
        </View>
        <BI name="chevron-right" size={12} color="#bbb" style={S.settingsArrow} />
    </TouchableOpacity>
);

// Footer banner item
const FooterFeature: React.FC<{
    feat: typeof FOOTER_FEATURES[number];
    isMobile: boolean;
}> = ({ feat, isMobile }) => (
    <View style={[S.featRow, isMobile && S.featRowMobile]}>
        <View style={S.featIconBox}>
            <BI name={feat.icon} size={20} color={feat.tint} />
        </View>
        <View style={{ flex: 1 }}>
            <Text style={S.featTitle}>{feat.title}</Text>
            <Text style={S.featSubtitle}>{feat.subtitle}</Text>
        </View>
    </View>
);

// ─────────────────────────────────────────────────────────────
// TOP BAR (Private to file, only shown if hideHeader is false)
// ─────────────────────────────────────────────────────────────
const SimpleTopBar: React.FC<{ device: DeviceType }> = ({ device }) => {
    const isMobile = device === "mobile";
    const isWeb = device === "laptop" || device === "desktop";
    const horizontalPadding = isMobile ? 16 : 32;

    return (
        <View style={[S.topBar, { paddingHorizontal: horizontalPadding }]}>
            <View style={S.topBarLeft}>
                <BI name="person-circle" size={24} color="#2e7d32" />
                <Text style={S.topBarTitle}>My Account</Text>
            </View>
            <TouchableOpacity style={S.topBarNotification} activeOpacity={0.7}>
                <BI name="bell" size={isWeb ? 18 : 20} color="#333" />
            </TouchableOpacity>
        </View>
    );
};

// ─────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────
export default function Profile({
    onNavigate,
    hideHeader = false,
}: {
    onNavigate?: (screen: string) => void;
    hideHeader?: boolean;
}) {
    const [fontsLoaded, fontError] = useFonts({
        "bootstrap-icons": require("../assets/fonts/bootstrap-icons.ttf"),
    });

    const { width } = useWindowDimensions();
    const device = useMemo(() => getDeviceType(width), [width]);

    const isMobile = device === "mobile";
    const isTablet = device === "tablet";
    const isLaptop = device === "laptop";
    const isDesktop = device === "desktop";
    const isWeb = isLaptop || isDesktop;

    const statsCols = isMobile ? 2 : 4;
    const contentMaxWidth = undefined;
    const horizontalPadding = isMobile ? 16 : isTablet ? 24 : 32;

    // Active section state for stats details
    const [activeSection, setActiveSection] = useState<'main' | 'orders' | 'savings' | 'reviews' | 'saved'>('main');

    // Profile Details State
    const [user, setUser] = useState({
        name: "Kasi Reddy",
        phone: "+91 98765 43210",
        email: "kasi.reddy@email.com",
        memberSince: "Apr 2024",
        avatar: "https://api.dicebear.com/7.x/avataaars/png?seed=KasiReddy&backgroundColor=transparent",
    });

    // Edit Modal State
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [activeSettingModal, setActiveSettingModal] = useState<null | 'payment' | 'notifications' | 'privacy'>(null);
    const [savedUpi, setSavedUpi] = useState("kasireddy@ybl");
    const [defaultPayment, setDefaultPayment] = useState<'upi' | 'cod'>('upi');
    const [notifEmail, setNotifEmail] = useState(true);
    const [notifWhatsapp, setNotifWhatsapp] = useState(true);
    const [notifAvailability, setNotifAvailability] = useState(true);
    const [photoMenuVisible, setPhotoMenuVisible] = useState(false);
    const [liveCameraVisible, setLiveCameraVisible] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<any>(null);
    const streamRef = useRef<any>(null);
    const [editName, setEditName] = useState(user.name);
    const [editPhone, setEditPhone] = useState(user.phone);
    const [editEmail, setEditEmail] = useState(user.email);

    const stopLiveCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track: any) => track.stop());
            streamRef.current = null;
        }
        setLiveCameraVisible(false);
        setCameraError(null);
    };

    const startLiveCamera = async () => {
        setPhotoMenuVisible(false);
        setCameraError(null);
        if (Platform.OS === "web" && typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
            setLiveCameraVisible(true);
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
                streamRef.current = stream;
                setTimeout(() => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.play?.().catch(() => { });
                    }
                }, 100);
            } catch (err: any) {
                setCameraError(err?.message || "Camera permission denied or no camera found.");
            }
        } else {
            Alert.alert("Live Camera", "Camera is not supported in this browser/device.");
        }
    };

    const captureLivePhoto = () => {
        if (Platform.OS === "web" && typeof document !== "undefined" && videoRef.current) {
            const video = videoRef.current;
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth || 640;
            canvas.height = video.videoHeight || 480;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
                setUser((prev) => ({ ...prev, avatar: dataUrl }));
            }
        }
        stopLiveCamera();
    };

    const pickPhotoGallery = () => {
        setPhotoMenuVisible(false);
        if (Platform.OS === "web" && typeof document !== "undefined") {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.onchange = (e: any) => {
                const file = e?.target?.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    if (typeof reader.result === "string") {
                        setUser((prev) => ({ ...prev, avatar: reader.result as string }));
                    }
                };
                reader.readAsDataURL(file);
            };
            input.click();
        } else {
            Alert.alert("Choose from Gallery", "Install expo-image-picker to use gallery on mobile.");
        }
    };

    const openEditModal = () => {
        setEditName(user.name);
        setEditPhone(user.phone);
        setEditEmail(user.email);
        setEditModalVisible(true);
    };

    const handleSaveProfile = () => {
        if (!editName || !editPhone || !editEmail) {
            alert("All fields are required.");
            return;
        }
        setUser({
            ...user,
            name: editName,
            phone: editPhone,
            email: editEmail,
        });
        setEditModalVisible(false);
    };

    if (!fontsLoaded && !fontError) {
        return (
            <View style={S.loadingScreen}>
                <ActivityIndicator size="large" color="#2e7d32" />
                <Text style={S.loadingText}>Loading…</Text>
            </View>
        );
    }

    if (activeSection !== 'main') {
        const renderSubSection = () => {
            switch (activeSection) {
                case 'orders': return <OrdersView isMobile={isMobile} />;
                case 'savings': return <SavingsView />;
                case 'reviews': return <ReviewsView />;
                case 'saved': return <SavedItemsView />;
                default: return null;
            }
        };

        const sectionTitles = {
            orders: "Total Orders",
            savings: "Total Savings",
            reviews: "My Reviews",
            saved: "Saved Items",
        };

        return (
            <View style={S.root}>
                <StatusBar barStyle="dark-content" backgroundColor="#fff" />
                <View style={S.subHeader}>
                    <TouchableOpacity style={S.backBtn} onPress={() => setActiveSection('main')}>
                        <BI name="arrow-right-short" style={{ transform: [{ rotate: '180deg' }] }} size={24} color="#2e7d32" />
                    </TouchableOpacity>
                    <Text style={S.subHeaderTitle}>{sectionTitles[activeSection as keyof typeof sectionTitles]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    {renderSubSection()}
                </View>
            </View>
        );
    }

    return (
        <View style={S.root}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {!hideHeader && <SimpleTopBar device={device} />}

            <ScrollView
                contentContainerStyle={[
                    S.scrollContent,
                    { paddingBottom: hideHeader ? 32 : isWeb ? 32 : 96 },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={[
                        S.contentColumn,
                        contentMaxWidth ? { maxWidth: contentMaxWidth, alignSelf: "center", width: "100%" } : null,
                        { paddingHorizontal: horizontalPadding },
                    ]}
                >
                    {/* ── PROFILE CARD ───────────────────────────────── */}
                    <LinearGradient
                        colors={["#eef5ea", "#f6faf3"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[S.profileCard, isMobile && S.profileCardMobile]}
                    >
                        <View style={[S.profileTopRow, isMobile && S.profileTopRowMobile]}>
                            <View style={{ position: "relative" }}>
                                <Image source={{ uri: user.avatar }} style={[S.avatar, isMobile && S.avatarMobile]} />
                                <TouchableOpacity
                                    style={{
                                        position: "absolute",
                                        bottom: 2,
                                        right: 2,
                                        width: 28,
                                        height: 28,
                                        borderRadius: 14,
                                        backgroundColor: "#2e7d32",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderWidth: 2,
                                        borderColor: "#fff",
                                    }}
                                    activeOpacity={0.85}
                                    onPress={() => setPhotoMenuVisible(true)}
                                >
                                    <Ionicons name="camera" size={14} color="#fff" />
                                </TouchableOpacity>
                            </View>

                            <Modal
                                visible={photoMenuVisible}
                                transparent
                                animationType="fade"
                                onRequestClose={() => setPhotoMenuVisible(false)}
                            >
                                <TouchableOpacity
                                    style={{
                                        flex: 1,
                                        backgroundColor: "rgba(0,0,0,0.45)",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: 24,
                                    }}
                                    activeOpacity={1}
                                    onPress={() => setPhotoMenuVisible(false)}
                                >
                                    <View
                                        style={{
                                            width: "100%",
                                            maxWidth: 320,
                                            backgroundColor: "#fff",
                                            borderRadius: 16,
                                            padding: 20,
                                            gap: 12,
                                        }}
                                    >
                                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1a2e1a" }}>
                                            Update Profile Photo
                                        </Text>
                                        <TouchableOpacity
                                            style={{
                                                flexDirection: "row",
                                                alignItems: "center",
                                                gap: 12,
                                                paddingVertical: 12,
                                                paddingHorizontal: 14,
                                                borderRadius: 10,
                                                backgroundColor: "#eef5ea",
                                            }}
                                            onPress={startLiveCamera}
                                        >
                                            <Ionicons name="camera-outline" size={20} color="#2e7d32" />
                                            <Text style={{ fontSize: 14, fontWeight: "600", color: "#1a2e1a" }}>
                                                Live Camera
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={{
                                                flexDirection: "row",
                                                alignItems: "center",
                                                gap: 12,
                                                paddingVertical: 12,
                                                paddingHorizontal: 14,
                                                borderRadius: 10,
                                                backgroundColor: "#f5f5f5",
                                            }}
                                            onPress={pickPhotoGallery}
                                        >
                                            <Ionicons name="images-outline" size={20} color="#2e7d32" />
                                            <Text style={{ fontSize: 14, fontWeight: "600", color: "#1a2e1a" }}>
                                                Choose from Gallery
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={{ alignItems: "center", paddingTop: 6 }}
                                            onPress={() => setPhotoMenuVisible(false)}
                                        >
                                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#777" }}>Cancel</Text>
                                        </TouchableOpacity>
                                    </View>
                                </TouchableOpacity>
                            </Modal>

                            {/* Live Camera Modal (WebRTC getUserMedia) */}
                            <Modal
                                visible={liveCameraVisible}
                                transparent
                                animationType="fade"
                                onRequestClose={stopLiveCamera}
                            >
                                <View
                                    style={{
                                        flex: 1,
                                        backgroundColor: "rgba(0,0,0,0.75)",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: 20,
                                    }}
                                >
                                    <View
                                        style={{
                                            width: "100%",
                                            maxWidth: 420,
                                            backgroundColor: "#fff",
                                            borderRadius: 16,
                                            padding: 16,
                                            alignItems: "center",
                                            gap: 12,
                                        }}
                                    >
                                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1a2e1a" }}>
                                            Live Camera
                                        </Text>
                                        {cameraError ? (
                                            <Text style={{ color: "#c62828", fontSize: 13, textAlign: "center" }}>
                                                {cameraError}
                                            </Text>
                                        ) : Platform.OS === "web" ? (
                                            <video
                                                ref={videoRef}
                                                autoPlay
                                                playsInline
                                                muted
                                                style={{
                                                    width: "100%",
                                                    height: 280,
                                                    borderRadius: 12,
                                                    backgroundColor: "#111",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        ) : null}
                                        <View style={{ flexDirection: "row", gap: 12, width: "100%" }}>
                                            <TouchableOpacity
                                                style={{
                                                    flex: 1,
                                                    paddingVertical: 12,
                                                    borderRadius: 10,
                                                    backgroundColor: "#eee",
                                                    alignItems: "center",
                                                }}
                                                onPress={stopLiveCamera}
                                            >
                                                <Text style={{ fontWeight: "600", color: "#333" }}>Cancel</Text>
                                            </TouchableOpacity>
                                            {!cameraError && (
                                                <TouchableOpacity
                                                    style={{
                                                        flex: 1,
                                                        paddingVertical: 12,
                                                        borderRadius: 10,
                                                        backgroundColor: "#2e7d32",
                                                        alignItems: "center",
                                                    }}
                                                    onPress={captureLivePhoto}
                                                >
                                                    <Text style={{ fontWeight: "700", color: "#fff" }}>
                                                        Capture Photo
                                                    </Text>
                                                </TouchableOpacity>
                                            )}
                                        </View>
                                    </View>
                                </View>
                            </Modal>
                            <View style={{ flex: 1, marginLeft: isMobile ? 0 : 18, marginTop: isMobile ? 12 : 0 }}>
                                <View style={S.nameRow}>
                                    <Text style={[S.userName, isMobile && { fontSize: 18 }]}>{user.name}</Text>
                                    <TouchableOpacity style={S.editBtn} activeOpacity={0.7} onPress={openEditModal}>
                                        <BI name="pencil" size={12} color="#2e7d32" />
                                        <Text style={S.editBtnText}>Edit</Text>
                                    </TouchableOpacity>
                                </View>

                                <View style={[S.contactRow, isMobile && S.contactRowMobile]}>
                                    <View style={S.contactItem}>
                                        <BI name="telephone-fill" size={11} color="#888" />
                                        <Text style={S.contactText}>{user.phone}</Text>
                                    </View>
                                    {!isMobile && <Text style={S.contactDot}>•</Text>}
                                    <View style={S.contactItem}>
                                        <BI name="envelope-fill" size={11} color="#888" />
                                        <Text style={S.contactText}>{user.email}</Text>
                                    </View>
                                </View>

                                <Text style={S.memberText}>KasiFresh Member since {user.memberSince}</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* ── STATS GRID ─────────────────────────────────── */}
                    <View
                        style={[
                            S.statsGrid,
                            { marginTop: isMobile ? 12 : 16 },
                        ]}
                    >
                        {STATS.map(stat => (
                            <View
                                key={stat.id}
                                style={{
                                    width: `${100 / statsCols}%`,
                                    padding: 6,
                                }}
                            >
                                <StatCard
                                    stat={stat}
                                    compact={isMobile}
                                    onPress={() => setActiveSection(stat.id as any)}
                                />
                            </View>
                        ))}
                    </View>

                    {/* ── ACCOUNT SETTINGS ───────────────────────────── */}
                    <Text style={[S.sectionTitle, { marginTop: isMobile ? 20 : 28 }]}>
                        Account Settings
                    </Text>
                    <View style={S.settingsCard}>
                        {SETTINGS.map((item, idx) => (
                            <SettingsRow
                                key={item.id}
                                item={item}
                                isLast={idx === SETTINGS.length - 1}
                                onPress={() => {
                                    if (item.id === "profile") openEditModal();
                                    else if (item.id === "addresses") onNavigate?.("addresses");
                                    else if (item.id === "payments") setActiveSettingModal("payment");
                                    else if (item.id === "notifications") setActiveSettingModal("notifications");
                                    else if (item.id === "privacy") setActiveSettingModal("privacy");
                                }}
                            />
                        ))}
                    </View>

                    {/* ── BLINKIT-STYLE SETTINGS MODAL (PAYMENT / NOTIFICATIONS / PRIVACY) ── */}
                    <Modal
                        visible={activeSettingModal !== null}
                        transparent
                        animationType="fade"
                        onRequestClose={() => setActiveSettingModal(null)}
                    >
                        <View style={S.modalOverlay}>
                            <View style={S.modalContainer}>
                                <View style={S.modalHeader}>
                                    <Text style={S.modalTitle}>
                                        {activeSettingModal === "payment"
                                            ? "Payment Methods"
                                            : activeSettingModal === "notifications"
                                            ? "Notifications"
                                            : "Privacy & Security"}
                                    </Text>
                                    <TouchableOpacity
                                        onPress={() => setActiveSettingModal(null)}
                                        style={S.closeBtnContainer}
                                    >
                                        <BI name="x-lg" size={18} color="#333" />
                                    </TouchableOpacity>
                                </View>

                                <View style={S.modalBody}>
                                    {activeSettingModal === "payment" && (
                                        <View style={{ gap: 14 }}>
                                            <Text style={S.inputLabel}>Preferred Payment Method</Text>
                                            <View style={{ flexDirection: "row", gap: 10 }}>
                                                <TouchableOpacity
                                                    style={{
                                                        flex: 1,
                                                        paddingVertical: 12,
                                                        borderRadius: 10,
                                                        borderWidth: 1.5,
                                                        borderColor: defaultPayment === "upi" ? "#2e7d32" : "#ddd",
                                                        backgroundColor: defaultPayment === "upi" ? "#eef5ea" : "#fff",
                                                        alignItems: "center",
                                                    }}
                                                    onPress={() => setDefaultPayment("upi")}
                                                >
                                                    <Text style={{ fontWeight: "700", color: "#1a2e1a" }}>PhonePe / UPI</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    style={{
                                                        flex: 1,
                                                        paddingVertical: 12,
                                                        borderRadius: 10,
                                                        borderWidth: 1.5,
                                                        borderColor: defaultPayment === "cod" ? "#2e7d32" : "#ddd",
                                                        backgroundColor: defaultPayment === "cod" ? "#eef5ea" : "#fff",
                                                        alignItems: "center",
                                                    }}
                                                    onPress={() => setDefaultPayment("cod")}
                                                >
                                                    <Text style={{ fontWeight: "700", color: "#1a2e1a" }}>Cash on Delivery</Text>
                                                </TouchableOpacity>
                                            </View>
                                            {defaultPayment === "upi" && (
                                                <>
                                                    <Text style={S.inputLabel}>Saved UPI ID</Text>
                                                    <TextInput
                                                        style={S.textInput}
                                                        value={savedUpi}
                                                        onChangeText={setSavedUpi}
                                                        placeholder="name@ybl"
                                                    />
                                                </>
                                            )}
                                            <TouchableOpacity
                                                style={{
                                                    marginTop: 8,
                                                    backgroundColor: "#2e7d32",
                                                    paddingVertical: 12,
                                                    borderRadius: 10,
                                                    alignItems: "center",
                                                }}
                                                onPress={() => setActiveSettingModal(null)}
                                            >
                                                <Text style={{ color: "#fff", fontWeight: "700" }}>Save Payment Preference</Text>
                                            </TouchableOpacity>
                                        </View>
                                    )}

                                    {activeSettingModal === "notifications" && (
                                        <View style={{ gap: 12 }}>
                                            {[
                                                { label: "Order Confirmation Emails", val: notifEmail, toggle: () => setNotifEmail((v) => !v) },
                                                { label: "WhatsApp Order Updates", val: notifWhatsapp, toggle: () => setNotifWhatsapp((v) => !v) },
                                                { label: "Delivery-day Availability Check", val: notifAvailability, toggle: () => setNotifAvailability((v) => !v) },
                                            ].map((opt) => (
                                                <TouchableOpacity
                                                    key={opt.label}
                                                    style={{
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                        alignItems: "center",
                                                        paddingVertical: 12,
                                                        paddingHorizontal: 14,
                                                        borderRadius: 10,
                                                        backgroundColor: "#f7f9f7",
                                                    }}
                                                    onPress={opt.toggle}
                                                >
                                                    <Text style={{ fontSize: 14, fontWeight: "600", color: "#1a2e1a" }}>
                                                        {opt.label}
                                                    </Text>
                                                    <Text
                                                        style={{
                                                            fontWeight: "700",
                                                            color: opt.val ? "#2e7d32" : "#999",
                                                        }}
                                                    >
                                                        {opt.val ? "ON" : "OFF"}
                                                    </Text>
                                                </TouchableOpacity>
                                            ))}
                                            <TouchableOpacity
                                                style={{
                                                    marginTop: 8,
                                                    backgroundColor: "#2e7d32",
                                                    paddingVertical: 12,
                                                    borderRadius: 10,
                                                    alignItems: "center",
                                                }}
                                                onPress={() => setActiveSettingModal(null)}
                                            >
                                                <Text style={{ color: "#fff", fontWeight: "700" }}>Save Preferences</Text>
                                            </TouchableOpacity>
                                        </View>
                                    )}

                                    {activeSettingModal === "privacy" && (
                                        <View style={{ gap: 12 }}>
                                            <Text style={{ fontSize: 14, color: "#444", lineHeight: 20 }}>
                                                Your KasiFresh account is protected with OTP-based login. We never share your personal details or delivery address with third parties.
                                            </Text>
                                            <TouchableOpacity
                                                style={{
                                                    backgroundColor: "#fdecea",
                                                    paddingVertical: 12,
                                                    borderRadius: 10,
                                                    alignItems: "center",
                                                }}
                                                onPress={() => {
                                                    setActiveSettingModal(null);
                                                    onNavigate?.("login");
                                                }}
                                            >
                                                <Text style={{ color: "#c62828", fontWeight: "700" }}>Logout from Account</Text>
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </View>
                    </Modal>

                    {/* ── NEED HELP ──────────────────────────────────── */}
                    <View style={[S.helpCard, isMobile && S.helpCardMobile]}>
                        <View style={S.helpLeft}>
                            <View style={S.helpIconBox}>
                                <BI name="headset" size={18} color="#2e7d32" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={S.helpTitle}>Need Help?</Text>
                                <Text style={S.helpSubtitle}>
                                    Visit our <Text style={S.helpLink} onPress={() => onNavigate?.("helpsupport")}>Help Center</Text> or contact us for any queries
                                </Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={[S.helpBtn, isMobile && { alignSelf: "stretch", marginTop: 12 }]}
                            activeOpacity={0.7}
                            onPress={() => onNavigate?.("helpsupport")}
                        >
                            <BI name="question-circle" size={14} color="#2e7d32" />
                            <Text style={S.helpBtnText}>Help Center</Text>
                        </TouchableOpacity>
                    </View>

                    {/* ── FOOTER STATS / BRAND ───────────────────────── */}
                    <View style={[S.footerContainer, isMobile && S.footerContainerMobile]}>
                        <View style={S.footerLogoRow}>
                            <Text style={S.footerLogoMain}>Kasi</Text>
                            <Text style={S.footerLogoAccent}>Fresh</Text>
                            <Text style={S.footerVersion}>v1.0.0</Text>
                        </View>
                        <Text style={S.footerTagline}>Fresh produce at your doorstep.</Text>
                        <View style={S.footerDivider} />
                        <View style={[S.featGrid, isMobile && S.featGridMobile]}>
                            {FOOTER_FEATURES.map(feat => (
                                <View
                                    key={feat.id}
                                    style={[
                                        S.featCell,
                                        isMobile ? { width: "100%" } : { width: "50%" },
                                    ]}
                                >
                                    <FooterFeature feat={feat} isMobile={isMobile} />
                                </View>
                            ))}
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Nav for Mobile Only */}
            {!hideHeader && isMobile && (
                <View style={S.nav}>
                    {BOTTOM_NAV.map(t => {
                        const isNavActive = t.active;
                        return (
                            <TouchableOpacity key={t.id} style={S.tab} activeOpacity={0.7}>
                                <View style={{ position: "relative" }}>
                                    <BI name={t.icon} size={20} color={isNavActive ? "#2e7d32" : "#888"} />
                                    {"badge" in t && (t.badge as number) > 0 && (
                                        <View style={S.badge}>
                                            <Text style={S.badgeTxt}>{t.badge}</Text>
                                        </View>
                                    )}
                                </View>
                                <Text style={[S.tabLabel, isNavActive && S.tabLabelActive]}>
                                    {t.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            )}

            {/* EDIT PROFILE MODAL */}
            <Modal
                visible={editModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setEditModalVisible(false)}
            >
                <View style={S.modalOverlay}>
                    <View style={S.modalContainer}>
                        <View style={S.modalHeader}>
                            <Text style={S.modalTitle}>Edit Profile Information</Text>
                            <TouchableOpacity onPress={() => setEditModalVisible(false)} style={S.closeBtnContainer}>
                                <BI name="x-lg" size={18} color="#333" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={S.modalBody}>
                            <Text style={S.inputLabel}>Full Name</Text>
                            <TextInput
                                style={S.textInput}
                                value={editName}
                                onChangeText={setEditName}
                                placeholder="Enter full name"
                            />

                            <Text style={S.inputLabel}>Phone Number</Text>
                            <TextInput
                                style={S.textInput}
                                value={editPhone}
                                onChangeText={setEditPhone}
                                placeholder="Enter phone number"
                                keyboardType="phone-pad"
                            />

                            <Text style={S.inputLabel}>Email Address</Text>
                            <TextInput
                                style={S.textInput}
                                value={editEmail}
                                onChangeText={setEditEmail}
                                placeholder="Enter email address"
                                keyboardType="email-address"
                            />

                            <TouchableOpacity style={S.saveBtn} onPress={handleSaveProfile}>
                                <Text style={S.saveBtnText}>Save Details</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────
const S = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    loadingScreen: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F7F8F5",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: "600",
        color: "#2e7d32",
    },
    topBar: {
        height: 60,
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#E8EBE4",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    topBarLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    topBarTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1C2A1B",
    },
    topBarNotification: {
        padding: 4,
    },
    scrollContent: {
        flexGrow: 1,
    },
    contentColumn: {
        flex: 1,
        paddingTop: 16,
    },
    profileCard: {
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e1e9db",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    profileCardMobile: {
        borderRadius: 12,
        padding: 16,
    },
    profileTopRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    profileTopRowMobile: {
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#fff",
        borderWidth: 2,
        borderColor: "#2e7d32",
    },
    avatarMobile: {
        width: 72,
        height: 72,
        borderRadius: 36,
    },
    nameRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
    },
    userName: {
        fontSize: 20,
        fontWeight: "800",
        color: "#1C2A1B",
    },
    editBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#EAF4EA",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
        gap: 4,
    },
    editBtnText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#2e7d32",
    },
    contactRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
        gap: 8,
        flexWrap: "wrap",
    },
    contactRowMobile: {
        flexDirection: "column",
        alignItems: "center",
        marginTop: 10,
        gap: 4,
    },
    contactItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    contactText: {
        fontSize: 12.5,
        color: "#6B7568",
        fontWeight: "500",
    },
    contactDot: {
        fontSize: 12,
        color: "#bbb",
    },
    memberText: {
        fontSize: 11,
        color: "#9AA294",
        fontWeight: "600",
        marginTop: 8,
    },
    statsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginHorizontal: -6,
    },
    statCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8EBE4",
        borderRadius: 12,
        padding: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    statCardCompact: {
        padding: 10,
        gap: 8,
    },
    statIconBox: {
        width: 38,
        height: 38,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    statLabel: {
        fontSize: 11,
        color: "#6B7568",
        fontWeight: "600",
    },
    statLabelCompact: {
        fontSize: 10,
    },
    statValue: {
        fontSize: 17,
        fontWeight: "800",
        color: "#1C2A1B",
        marginTop: 2,
    },
    statValueCompact: {
        fontSize: 14,
    },
    statLink: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
    },
    statLinkText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#2e7d32",
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#1C2A1B",
        marginBottom: 10,
    },
    settingsCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8EBE4",
        borderRadius: 12,
        overflow: "hidden",
    },
    settingsRow: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        gap: 12,
    },
    settingsRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "#E8EBE4",
    },
    settingsIconBox: {
        width: 32,
        height: 32,
        borderRadius: 6,
        backgroundColor: "#F7F8F5",
        alignItems: "center",
        justifyContent: "center",
    },
    settingsTitle: {
        fontSize: 13.5,
        fontWeight: "700",
        color: "#1C2A1B",
    },
    settingsSubtitle: {
        fontSize: 11.5,
        color: "#6B7568",
        marginTop: 2,
    },
    settingsArrow: {
        marginLeft: 6,
    },
    helpCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8EBE4",
        borderRadius: 12,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 16,
    },
    helpCardMobile: {
        flexDirection: "column",
        alignItems: "flex-start",
    },
    helpLeft: {
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
        flex: 1,
    },
    helpIconBox: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: "#EAF4EA",
        alignItems: "center",
        justifyContent: "center",
    },
    helpTitle: {
        fontSize: 13.5,
        fontWeight: "700",
        color: "#1C2A1B",
    },
    helpSubtitle: {
        fontSize: 12,
        color: "#6B7568",
        lineHeight: 16,
        marginTop: 2,
    },
    helpLink: {
        color: "#2e7d32",
        fontWeight: "700",
    },
    helpBtn: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#2e7d32",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
        gap: 6,
    },
    helpBtnText: {
        fontSize: 12.5,
        fontWeight: "700",
        color: "#2e7d32",
    },
    footerContainer: {
        marginTop: 32,
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: "#E8EBE4",
        alignItems: "center",
        paddingBottom: 20,
    },
    footerContainerMobile: {
        marginTop: 24,
        paddingTop: 20,
    },
    footerLogoRow: {
        flexDirection: "row",
        alignItems: "flex-end",
    },
    footerLogoMain: {
        fontSize: 18,
        fontWeight: "900",
        color: "#2e7d32",
        letterSpacing: -0.3,
    },
    footerLogoAccent: {
        fontSize: 18,
        fontWeight: "900",
        color: "#E65100",
        letterSpacing: -0.3,
    },
    footerVersion: {
        fontSize: 10,
        color: "#9AA294",
        fontWeight: "700",
        marginLeft: 6,
        marginBottom: 1,
    },
    footerTagline: {
        fontSize: 12,
        color: "#6B7568",
        marginTop: 4,
        fontWeight: "500",
    },
    footerDivider: {
        height: 1,
        backgroundColor: "#E8EBE4",
        width: 100,
        marginVertical: 16,
    },
    featGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        width: "100%",
    },
    featGridMobile: {
        flexDirection: "column",
        gap: 12,
    },
    featCell: {
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    featRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    featRowMobile: {
        justifyContent: "flex-start",
    },
    featIconBox: {
        width: 32,
        height: 32,
        borderRadius: 6,
        backgroundColor: "#EAF4EA",
        alignItems: "center",
        justifyContent: "center",
    },
    featTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: "#1C2A1B",
    },
    featSubtitle: {
        fontSize: 10.5,
        color: "#6B7568",
        marginTop: 1.5,
    },
    nav: {
        height: 56,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#E8EBE4",
        flexDirection: "row",
    },
    tab: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    tabLabel: {
        fontSize: 9.5,
        color: "#888888",
        fontWeight: "600",
        marginTop: 2,
    },
    tabLabelActive: {
        color: "#2e7d32",
    },
    badge: {
        position: "absolute",
        top: -4,
        right: -6,
        backgroundColor: "#E0432B",
        borderRadius: 8,
        minWidth: 15,
        height: 15,
        alignItems: "center",
        justifyContent: "center",
    },
    badgeTxt: {
        color: "#fff",
        fontSize: 8.5,
        fontWeight: "800",
    },
    /* Edit Modal Styles */
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "flex-end",
        alignItems: "center",
    },
    modalContainer: {
        backgroundColor: "#FFFFFF",
        width: "100%",
        maxWidth: 500,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 24,
        maxHeight: "80%",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: "#E8EBE4",
    },
    closeBtnContainer: {
        padding: 4,
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1C2A1B",
    },
    modalBody: {
        padding: 20,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: "#6B7568",
        marginBottom: 6,
    },
    textInput: {
        borderWidth: 1,
        borderColor: "#E8EBE4",
        borderRadius: 8,
        padding: 10,
        fontSize: 14,
        color: "#1C2A1B",
        backgroundColor: "#F7F8F5",
        marginBottom: 16,
    },
    saveBtn: {
        backgroundColor: "#2e7d32",
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: "center",
        marginTop: 10,
        marginBottom: 20,
    },
    saveBtnText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 14,
    },
    subHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#E8EBE4',
        backgroundColor: '#FFFFFF',
    },
    backBtn: {
        padding: 4,
        marginRight: 10,
    },
    subHeaderTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1C2A1B',
    },
    pillsContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    pill: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E8EBE4',
    },
    pillActive: {
        backgroundColor: '#2e7d32',
        borderColor: '#2e7d32',
    },
    pillText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#555555',
    },
    pillTextActive: {
        color: '#FFFFFF',
    },
    detailCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E8EBE4',
        padding: 12,
        marginBottom: 12,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    orderIdText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#2e7d32',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
    },
    statusBadgeText: {
        fontSize: 10,
        fontWeight: '700',
    },
    orderDateText: {
        fontSize: 11,
        color: '#888888',
        marginTop: 2,
        marginBottom: 8,
    },
    orderItemsText: {
        fontSize: 12.5,
        color: '#444444',
        lineHeight: 18,
    },
    orderDivider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginVertical: 10,
    },
    orderTotalText: {
        fontSize: 12.5,
        color: '#666666',
    },
    reorderBtn: {
        borderWidth: 1,
        borderColor: '#2e7d32',
        borderRadius: 4,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    reorderBtnText: {
        fontSize: 11,
        color: '#2e7d32',
        fontWeight: '700',
    },
    savingsHero: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        alignItems: 'center',
    },
    savingsHeroTitle: {
        fontSize: 13,
        color: '#e07820',
        fontWeight: '700',
    },
    savingsHeroAmt: {
        fontSize: 32,
        fontWeight: '900',
        color: '#e07820',
        marginVertical: 4,
    },
    savingsHeroSub: {
        fontSize: 11.5,
        color: '#666',
        textAlign: 'center',
        lineHeight: 16,
    },
    subSectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1C2A1B',
        marginBottom: 10,
        marginTop: 8,
    },
    savingsRowItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E8EBE4',
    },
    savingsIconBg: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    savingsNameText: {
        flex: 1,
        fontSize: 12.5,
        fontWeight: '600',
        color: '#333333',
    },
    savingsAmtText: {
        fontSize: 13,
        fontWeight: '700',
    },
    ratingSummaryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E8EBE4',
    },
    ratingSummaryTitle: {
        fontSize: 12,
        color: '#888',
        fontWeight: '600',
        marginBottom: 4,
    },
    ratingSummaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    ratingSummaryScore: {
        fontSize: 28,
        fontWeight: '900',
        color: '#333',
    },
    revProductImg: {
        width: 36,
        height: 36,
        borderRadius: 6,
        backgroundColor: '#F5F5F5',
    },
    revProductName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#333',
    },
    revDateText: {
        fontSize: 11,
        color: '#aaa',
    },
    revCommentText: {
        fontSize: 12.5,
        color: '#555',
        lineHeight: 18,
        fontStyle: 'italic',
        marginTop: 10,
    },
    emptySavedState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptySavedText: {
        fontSize: 14,
        color: '#999',
        fontWeight: '600',
        marginTop: 12,
    },
    savedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    savedCardItem: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E8EBE4',
        width: '48%',
        overflow: 'hidden',
    },
    savedImgContainer: {
        height: 100,
        backgroundColor: '#F9FAF9',
        position: 'relative',
    },
    savedProductImgCard: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    removeHeartBtn: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    savedItemName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#333',
    },
    savedItemUnit: {
        fontSize: 11,
        color: '#888',
        marginBottom: 8,
    },
    savedItemPrice: {
        fontSize: 13,
        fontWeight: '700',
        color: '#2e7d32',
    },
    savedAddBtn: {
        borderWidth: 1,
        borderColor: '#2e7d32',
        borderRadius: 4,
        paddingVertical: 2,
        paddingHorizontal: 8,
    },
    savedAddBtnText: {
        fontSize: 10,
        color: '#2e7d32',
        fontWeight: '700',
    },
});