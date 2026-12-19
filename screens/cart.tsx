import React, { useMemo, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    StyleSheet,
    useWindowDimensions,
    SafeAreaView,
    Platform,
    StatusBar,
} from 'react-native';

// Real Bootstrap Icons for React Native — each icon is its own SVG component.
// Package: react-native-bootstrap-icons (https://github.com/dstaley/react-native-bootstrap-icons)
import TreeFillIcon from 'react-native-bootstrap-icons/icons/tree-fill';
import GeoAltIcon from 'react-native-bootstrap-icons/icons/geo-alt';
import ChevronDownIcon from 'react-native-bootstrap-icons/icons/chevron-down';
import ChevronRightIcon from 'react-native-bootstrap-icons/icons/chevron-right';
import SearchIcon from 'react-native-bootstrap-icons/icons/search';
import TagIcon from 'react-native-bootstrap-icons/icons/tag';
import PersonIcon from 'react-native-bootstrap-icons/icons/person';
import Cart3Icon from 'react-native-bootstrap-icons/icons/cart3';
import CartIcon from 'react-native-bootstrap-icons/icons/cart';
import ListIcon from 'react-native-bootstrap-icons/icons/list';
import StarFillIcon from 'react-native-bootstrap-icons/icons/star-fill';
import ShieldCheckIcon from 'react-native-bootstrap-icons/icons/shield-check';
import TruckIcon from 'react-native-bootstrap-icons/icons/truck';
import DashIcon from 'react-native-bootstrap-icons/icons/dash';
import PlusIcon from 'react-native-bootstrap-icons/icons/plus';
import CheckCircleFillIcon from 'react-native-bootstrap-icons/icons/check-circle-fill';
import ArrowRepeatIcon from 'react-native-bootstrap-icons/icons/arrow-repeat';
import HouseIcon from 'react-native-bootstrap-icons/icons/house';
import GridIcon from 'react-native-bootstrap-icons/icons/grid';
import ReceiptIcon from 'react-native-bootstrap-icons/icons/receipt';
import CheckIcon from 'react-native-bootstrap-icons/icons/check';

/**
 * cart.tsx
 * GreenMart — Product Detail Screen
 * Fully responsive: mobile / tablet / laptop / desktop
 * Breakpoints are computed live from useWindowDimensions, so rotating
 * a device or resizing a browser window updates the layout immediately.
 *
 * Icons: real Bootstrap Icons via react-native-bootstrap-icons (react-native-svg based).
 */

// Small helper so every icon call site stays a one-liner: <Icon as={TreeFillIcon} size={14} color={...} />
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
    primary: '#3E7D32',   // GreenMart green
    primaryDark: '#2E5D25',
    text: '#1F2A1C',
    textMuted: '#6B7568',
    textFaint: '#94A08C',
    chipBg: '#EEF4EA',
    star: '#F5A623',
    badgeRed: '#E0432B',
    pillBg: '#FFFFFF',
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
// Mock data — mirrors the reference design content
// ---------------------------------------------------------------------------
const PRODUCT_IMAGES = [
    'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80',
    'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&q=80',
    'https://images.unsplash.com/photo-1622206151226-18ca2c9d680f?w=800&q=80',
    'https://images.unsplash.com/photo-1631206753348-db52d1d6c1ed?w=800&q=80',
    'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80',
];

const RELATED_PRODUCTS = [
    { id: '1', name: 'Coriander Leaves', weight: '100g', price: 10, image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=300&q=80' },
    { id: '2', name: 'Mint Leaves', weight: '100g', price: 12, image: 'https://images.unsplash.com/photo-1628773822990-202aa6bc358f?w=300&q=80' },
    { id: '3', name: 'Fenugreek Leaves', weight: '100g', price: 12, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80' },
    { id: '4', name: 'Spinach', weight: '250g', price: 20, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80' },
    { id: '5', name: 'Spring Onion', weight: '100g', price: 15, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9d680f?w=300&q=80' },
];

const NAV_LINKS = [
    'Home',
    'Fruits & Vegetables',
    'Dairy & Bakery',
    'Staples',
    'Snacks & Beverages',
    'Personal Care',
    'Household',
    'More',
];

const TABS = [
    { key: 'Home', icon: HouseIcon },
    { key: 'Categories', icon: GridIcon },
    { key: 'Cart', icon: CartIcon },
    { key: 'Orders', icon: ReceiptIcon },
    { key: 'Profile', icon: PersonIcon },
];

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export interface CartProps {
    onNavigateToHome?: () => void;
    onNavigateToLogin?: () => void;
    onBuyNow?: () => void;
}

const Logo: React.FC<{ size?: number }> = ({ size = 22 }) => (
    <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
        <Text style={{ fontSize: size, fontWeight: "800", color: '#1B5E20', letterSpacing: -0.5 }}>Kasi</Text>
        <View style={{ position: 'relative' }}>
            <Text style={{ position: "absolute", fontSize: size * 0.42, top: -size * 0.38, right: -2 }}>🌿</Text>
            <Text style={{ fontSize: size, fontWeight: "800", color: '#E65100', letterSpacing: -0.5 }}>Fresh</Text>
        </View>
    </View>
);

export default function Cart({ onNavigateToHome, onNavigateToLogin, onBuyNow }: CartProps = {}) {
    const { width } = useWindowDimensions();
    const device = getDeviceType(width);
    const isMobile = device === 'mobile';
    const isTablet = device === 'tablet';
    const isDesktopLayout = device === 'laptop' || device === 'desktop';

    const [quantity, setQuantity] = useState(1);
    const [cartCount, setCartCount] = useState(2);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState('Home');
    const [searchText, setSearchText] = useState('');
    const [addedToCart, setAddedToCart] = useState(false);

    // Checkout: Location & Payment state
    const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | null>(null);
    const [upiId, setUpiId] = useState('');
    const [manualAddress, setManualAddress] = useState('');
    const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [locationError, setLocationError] = useState<string | null>(null);
    const [checkoutError, setCheckoutError] = useState<string | null>(null);

    const handleUseCurrentLocation = () => {
        setLocationError(null);
        setCheckoutError(null);
        if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.geolocation) {
            setLocationLoading(true);
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    setCoords({ lat, lng });
                    setManualAddress(`Current Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`);
                    setLocationLoading(false);
                },
                (err) => {
                    setLocationError(err.message || 'Unable to fetch current location. Please allow location access.');
                    setLocationLoading(false);
                },
                { enableHighAccuracy: true, timeout: 10000 }
            );
        } else {
            setLocationError('GPS location is not available on this device. Please enter your address manually.');
        }
    };

    const handleConfirmOrder = () => {
        if (!manualAddress.trim() && !coords) {
            setCheckoutError('Please select your current location or enter a delivery address manually.');
            return;
        }
        if (!paymentMethod) {
            setCheckoutError('Please choose a payment method (PhonePe / UPI or Cash on Delivery).');
            return;
        }
        if (paymentMethod === 'upi' && !upiId.trim()) {
            setCheckoutError('Please enter your UPI ID (e.g., name@ybl) for PhonePe / UPI payment.');
            return;
        }
        setCheckoutError(null);
        onBuyNow?.();
    };

    const containerMaxWidth = useMemo(() => {
        if (device === 'desktop') return 1280;
        if (device === 'laptop') return 1100;
        return width;
    }, [device, width]);

    const horizontalPadding = isMobile ? 16 : isTablet ? 24 : 32;

    const incrementQty = () => setQuantity((q) => Math.min(q + 1, 99));
    const decrementQty = () => setQuantity((q) => Math.max(q - 1, 1));

    const handleAddToCart = () => {
        setCartCount((c) => c + quantity);
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 1800);
    };

    const price = 15;
    const totalPrice = price * quantity;
    const deliveryFee = totalPrice >= 199 ? 0 : 25;
    const grandTotal = totalPrice + deliveryFee;

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={[
                        styles.pageInner,
                        {
                            maxWidth: containerMaxWidth,
                            alignSelf: 'center',
                            width: '100%',
                            paddingHorizontal: horizontalPadding,
                        },
                    ]}
                >

                    {/* ---------------- MAIN CONTENT: image + details ---------------- */}
                    <View
                        style={[
                            styles.mainContentRow,
                            { flexDirection: isDesktopLayout ? 'row' : 'column' },
                        ]}
                    >
                        {/* IMAGE GALLERY */}
                        <View
                            style={[
                                styles.gallerySection,
                                isDesktopLayout && { flex: 1.1, marginRight: 40 },
                            ]}
                        >
                            <Image
                                source={{ uri: PRODUCT_IMAGES[selectedImage] }}
                                style={[
                                    styles.heroImage,
                                    { height: isMobile ? 280 : isTablet ? 340 : 420 },
                                ]}
                                resizeMode="cover"
                            />

                            {isMobile ? (
                                <View style={styles.dotsRow}>
                                    {PRODUCT_IMAGES.map((_, idx) => (
                                        <View
                                            key={idx}
                                            style={[
                                                styles.dot,
                                                idx === selectedImage && styles.dotActive,
                                            ]}
                                        />
                                    ))}
                                </View>
                            ) : (
                                <View style={styles.thumbRow}>
                                    {PRODUCT_IMAGES.map((img, idx) => (
                                        <TouchableOpacity
                                            key={idx}
                                            activeOpacity={0.8}
                                            onPress={() => setSelectedImage(idx)}
                                            style={[
                                                styles.thumbWrap,
                                                idx === selectedImage && styles.thumbWrapActive,
                                            ]}
                                        >
                                            <Image source={{ uri: img }} style={styles.thumbImage} resizeMode="cover" />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>

                        {/* DETAILS */}
                        <View style={[styles.detailsSection, isDesktopLayout && { flex: 1 }]}>
                            <View style={styles.farmFreshRow}>
                                <Icon as={TreeFillIcon} size={13} color={COLORS.primary} />
                                <Text style={styles.farmFreshText}>Farm Fresh</Text>
                            </View>

                            <Text style={[styles.productTitle, { fontSize: isMobile ? 22 : isTablet ? 26 : 30 }]}>
                                Fresh Curry Leaves
                            </Text>

                            <Text style={styles.netWeight}>Net Weight: 100g</Text>

                            <View style={styles.ratingRow}>
                                <Icon as={StarFillIcon} size={14} color={COLORS.star} />
                                <Text style={styles.ratingValue}>4.6</Text>
                                <Text style={styles.ratingCount}>(128 ratings)</Text>
                            </View>

                            <Text style={[styles.priceText, { fontSize: isMobile ? 24 : 28 }]}>₹{price}</Text>

                            <Text style={styles.description}>
                                Handpicked, aromatic and fresh curry leaves perfect for everyday cooking.
                            </Text>

                            {/* feature chips */}
                            <View style={styles.chipsRow}>
                                <FeatureChip icon={TreeFillIcon} label="100% Natural" />
                                <FeatureChip icon={ShieldCheckIcon} label="No Pesticides" />
                                <FeatureChip icon={TruckIcon} label="Farm Sourced" />
                            </View>

                            {/* quantity selector */}
                            <Text style={styles.quantityLabel}>Quantity</Text>
                            <View style={styles.qtyRow}>
                                <View style={styles.qtyControl}>
                                    <TouchableOpacity
                                        style={styles.qtyButton}
                                        onPress={decrementQty}
                                        activeOpacity={0.7}
                                        accessibilityLabel="Decrease quantity"
                                    >
                                        <Icon as={DashIcon} size={16} color={COLORS.text} />
                                    </TouchableOpacity>
                                    <Text style={styles.qtyValue}>{quantity}</Text>
                                    <TouchableOpacity
                                        style={styles.qtyButton}
                                        onPress={incrementQty}
                                        activeOpacity={0.7}
                                        accessibilityLabel="Increase quantity"
                                    >
                                        <Icon as={PlusIcon} size={16} color={COLORS.text} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* Action Buttons Row */}
                            <View style={styles.buttonRow}>
                                <TouchableOpacity
                                    style={[styles.addToCartBtn, addedToCart && styles.addToCartBtnSuccess]}
                                    onPress={handleAddToCart}
                                    activeOpacity={0.85}
                                >
                                    <Icon
                                        as={addedToCart ? CheckCircleFillIcon : CartIcon}
                                        size={18}
                                        color={COLORS.primary}
                                    />
                                    <Text style={styles.addToCartText}>
                                        {addedToCart ? `Added` : 'Add to Cart'}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.buyNowBtnDetail}
                                    onPress={handleConfirmOrder}
                                    activeOpacity={0.85}
                                >
                                    <Text style={styles.buyNowTextDetail}>Confirm Order • ₹{grandTotal}</Text>
                                </TouchableOpacity>
                            </View>

                            {/* ── CHECKOUT SUMMARY: TOTAL, LOCATION & PAYMENT ── */}
                            <View
                                style={{
                                    marginTop: 18,
                                    padding: 16,
                                    borderRadius: 14,
                                    backgroundColor: '#FFFFFF',
                                    borderWidth: 1,
                                    borderColor: COLORS.border,
                                    gap: 12,
                                }}
                            >
                                <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.text }}>
                                    Order Summary & Checkout
                                </Text>

                                {/* Total cost breakdown */}
                                <View style={{ gap: 6, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border }}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: COLORS.textMuted, fontSize: 13 }}>
                                            Items Subtotal ({quantity} × ₹{price})
                                        </Text>
                                        <Text style={{ color: COLORS.text, fontWeight: '600', fontSize: 13 }}>₹{totalPrice}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <Text style={{ color: COLORS.textMuted, fontSize: 13 }}>Delivery Fee</Text>
                                        <Text style={{ color: deliveryFee === 0 ? COLORS.primary : COLORS.text, fontWeight: '600', fontSize: 13 }}>
                                            {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                                        </Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
                                        <Text style={{ color: COLORS.text, fontWeight: '700', fontSize: 15 }}>Total Cost</Text>
                                        <Text style={{ color: COLORS.primary, fontWeight: '800', fontSize: 16 }}>₹{grandTotal}</Text>
                                    </View>
                                </View>

                                {/* Delivery Location */}
                                <View style={{ gap: 8 }}>
                                    <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.text }}>
                                        Delivery Location *
                                    </Text>
                                    <TouchableOpacity
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 8,
                                            paddingVertical: 10,
                                            borderRadius: 10,
                                            backgroundColor: COLORS.chipBg,
                                            borderWidth: 1,
                                            borderColor: COLORS.primary,
                                        }}
                                        onPress={handleUseCurrentLocation}
                                        activeOpacity={0.8}
                                    >
                                        <Icon as={GeoAltIcon} size={15} color={COLORS.primary} />
                                        <Text style={{ color: COLORS.primary, fontWeight: '700', fontSize: 13 }}>
                                            {locationLoading ? 'Fetching Current Location...' : 'Use Current Location (GPS)'}
                                        </Text>
                                    </TouchableOpacity>
                                    {locationError && (
                                        <Text style={{ color: '#c62828', fontSize: 12 }}>{locationError}</Text>
                                    )}
                                    <TextInput
                                        value={manualAddress}
                                        onChangeText={(t) => {
                                            setManualAddress(t);
                                            setCheckoutError(null);
                                        }}
                                        placeholder="Or enter delivery address manually (House No, Street, Area, Pincode)"
                                        placeholderTextColor={COLORS.textFaint}
                                        style={{
                                            borderWidth: 1,
                                            borderColor: COLORS.border,
                                            borderRadius: 10,
                                            paddingHorizontal: 12,
                                            paddingVertical: 10,
                                            fontSize: 13,
                                            color: COLORS.text,
                                            backgroundColor: '#FAFCF9',
                                        }}
                                    />
                                    {coords && Platform.OS === 'web' && (
                                        <View style={{ borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border }}>
                                            <iframe
                                                title="Current Location Map"
                                                src={`https://www.openstreetmap.org/export/embed.html?bbox=${coords.lng - 0.01},${coords.lat - 0.01},${coords.lng + 0.01},${coords.lat + 0.01}&layer=mapnik&marker=${coords.lat},${coords.lng}`}
                                                style={{ width: '100%', height: 180, border: 0 }}
                                            />
                                        </View>
                                    )}
                                </View>

                                {/* Payment Options */}
                                <View style={{ gap: 8 }}>
                                    <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.text }}>
                                        Payment Method *
                                    </Text>
                                    <View style={{ flexDirection: 'row', gap: 10 }}>
                                        <TouchableOpacity
                                            style={{
                                                flex: 1,
                                                paddingVertical: 11,
                                                paddingHorizontal: 10,
                                                borderRadius: 10,
                                                borderWidth: 1.5,
                                                borderColor: paymentMethod === 'upi' ? COLORS.primary : COLORS.border,
                                                backgroundColor: paymentMethod === 'upi' ? COLORS.chipBg : '#fff',
                                                alignItems: 'center',
                                            }}
                                            onPress={() => {
                                                setPaymentMethod('upi');
                                                setCheckoutError(null);
                                            }}
                                        >
                                            <Text style={{ fontWeight: '700', fontSize: 13, color: COLORS.text }}>
                                                PhonePe / UPI
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={{
                                                flex: 1,
                                                paddingVertical: 11,
                                                paddingHorizontal: 10,
                                                borderRadius: 10,
                                                borderWidth: 1.5,
                                                borderColor: paymentMethod === 'cod' ? COLORS.primary : COLORS.border,
                                                backgroundColor: paymentMethod === 'cod' ? COLORS.chipBg : '#fff',
                                                alignItems: 'center',
                                            }}
                                            onPress={() => {
                                                setPaymentMethod('cod');
                                                setCheckoutError(null);
                                            }}
                                        >
                                            <Text style={{ fontWeight: '700', fontSize: 13, color: COLORS.text }}>
                                                Cash on Delivery
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                    {paymentMethod === 'upi' && (
                                        <TextInput
                                            value={upiId}
                                            onChangeText={(t) => {
                                                setUpiId(t);
                                                setCheckoutError(null);
                                            }}
                                            placeholder="Enter UPI ID (e.g., 9876543210@ybl)"
                                            placeholderTextColor={COLORS.textFaint}
                                            style={{
                                                borderWidth: 1,
                                                borderColor: COLORS.border,
                                                borderRadius: 10,
                                                paddingHorizontal: 12,
                                                paddingVertical: 10,
                                                fontSize: 13,
                                                color: COLORS.text,
                                                backgroundColor: '#FAFCF9',
                                            }}
                                        />
                                    )}
                                </View>

                                {checkoutError && (
                                    <View style={{ backgroundColor: '#fdecea', padding: 10, borderRadius: 8 }}>
                                        <Text style={{ color: '#c62828', fontSize: 12, fontWeight: '600' }}>
                                            {checkoutError}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            {/* info cards: delivery / quality / returns */}
                            <View
                                style={[
                                    styles.infoCardsRow,
                                    { flexDirection: isMobile ? 'column' : 'row' },
                                ]}
                            >
                                <InfoCard
                                    icon={TruckIcon}
                                    title="Delivery in 10 mins"
                                    subtitle="Instant delivery at your doorstep"
                                    isMobile={isMobile}
                                />
                                <InfoCard
                                    icon={ShieldCheckIcon}
                                    title="Best Quality"
                                    subtitle="Handpicked & fresh"
                                    isMobile={isMobile}
                                />
                                <InfoCard
                                    icon={ArrowRepeatIcon}
                                    title="Easy Returns"
                                    subtitle="Not satisfied? Return easily"
                                    isMobile={isMobile}
                                />
                            </View>
                        </View>
                    </View>

                    {/* ---------------- RELATED PRODUCTS ---------------- */}
                    <View style={styles.relatedSection}>
                        <Text style={styles.relatedTitle}>You may also like</Text>
                        <ScrollView
                            horizontal={isMobile || isTablet}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={
                                isMobile || isTablet
                                    ? { paddingRight: 8 }
                                    : { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' }
                            }
                        >
                            {RELATED_PRODUCTS.map((item) => (
                                <RelatedProductCard
                                    key={item.id}
                                    item={item}
                                    isMobile={isMobile}
                                    isTablet={isTablet}
                                    isDesktopLayout={isDesktopLayout}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    <View style={{ height: isMobile ? 90 : 32 }} />
                </View>
            </ScrollView>

            {/* ---------------- BOTTOM TAB BAR (mobile/tablet only) ---------------- */}
            {!isDesktopLayout && (
                <BottomTabBar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    cartCount={cartCount}
                    onTabPress={(key) => {
                        if (key === 'Home' && onNavigateToHome) {
                            onNavigateToHome();
                        }
                    }}
                />
            )}
        </SafeAreaView>
    );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function DesktopHeader({
    cartCount,
    searchText,
    setSearchText,
    maxWidth,
    onLogoClick,
    onLoginClick,
}: {
    cartCount: number;
    searchText: string;
    setSearchText: (t: string) => void;
    maxWidth: number;
    onLogoClick?: () => void;
    onLoginClick?: () => void;
}) {
    return (
        <View style={styles.desktopHeaderWrap}>
            <View style={[styles.desktopHeaderInner, { maxWidth, alignSelf: 'center', width: '100%' }]}>
                <View style={styles.topRow}>
                    <TouchableOpacity onPress={onLogoClick} activeOpacity={0.7} style={styles.logoRow}>
                        <Logo size={24} />
                    </TouchableOpacity>

                    <View style={styles.deliveryRow}>
                        <Icon as={GeoAltIcon} size={14} color={COLORS.textMuted} />
                        <View style={styles.deliveryTextWrap}>
                            <Text style={styles.deliveryLabel}>Delivering to</Text>
                            <View style={styles.deliveryCityRow}>
                                <Text style={styles.deliveryCity}>Koramangala, Bengaluru</Text>
                                <Icon as={ChevronDownIcon} size={11} color={COLORS.textMuted} />
                            </View>
                        </View>
                    </View>

                    <View style={styles.searchBarWrap}>
                        <Icon as={SearchIcon} size={15} color={COLORS.textFaint} style={{ marginLeft: 14 }} />
                        <TextInput
                            value={searchText}
                            onChangeText={setSearchText}
                            placeholder='Search for "curd", "apple", "atta"...'
                            placeholderTextColor={COLORS.textFaint}
                            style={styles.searchInput}
                        />
                        <TouchableOpacity style={styles.searchButton} activeOpacity={0.85}>
                            <Text style={styles.searchButtonText}>Search</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.rightActionsRow}>
                        <TouchableOpacity style={styles.headerActionItem} activeOpacity={0.7}>
                            <Icon as={TagIcon} size={16} color={COLORS.text} />
                            <Text style={styles.headerActionText}>Offers</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerActionItem} activeOpacity={0.7} onPress={onLoginClick}>
                            <Icon as={PersonIcon} size={16} color={COLORS.text} />
                            <Text style={styles.headerActionText}>Login</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerActionItem} activeOpacity={0.7}>
                            <View>
                                <Icon as={Cart3Icon} size={18} color={COLORS.text} />
                                {cartCount > 0 && (
                                    <View style={styles.cartBadge}>
                                        <Text style={styles.cartBadgeText}>{cartCount}</Text>
                                    </View>
                                )}
                            </View>
                            <Text style={styles.headerActionText}>Cart</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.navRow}>
                    {NAV_LINKS.map((link, idx) => (
                        <TouchableOpacity key={link} style={styles.navLinkItem} activeOpacity={0.7} onPress={idx === 0 ? onLogoClick : undefined}>
                            <Text style={[styles.navLinkText, idx === 0 && styles.navLinkTextActive]}>
                                {link}
                            </Text>
                            {idx === 0 && <View style={styles.navUnderline} />}
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
}

function MobileHeader({
    cartCount,
    searchText,
    setSearchText,
    isTablet,
    onLogoClick,
}: {
    cartCount: number;
    searchText: string;
    setSearchText: (t: string) => void;
    isTablet: boolean;
    onLogoClick?: () => void;
}) {
    return (
        <View style={styles.mobileHeaderWrap}>
            <View style={[styles.mobileTopRow, { paddingHorizontal: isTablet ? 24 : 16 }]}>
                <TouchableOpacity activeOpacity={0.7} style={styles.hamburgerBtn}>
                    <Icon as={ListIcon} size={22} color={COLORS.text} />
                </TouchableOpacity>

                <TouchableOpacity onPress={onLogoClick} activeOpacity={0.7} style={styles.logoRow}>
                    <Logo size={20} />
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.7} style={styles.mobileCartBtn}>
                    <Icon as={Cart3Icon} size={20} color={COLORS.text} />
                    {cartCount > 0 && (
                        <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>{cartCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            <View style={[styles.mobileSearchRow, { paddingHorizontal: isTablet ? 24 : 16 }]}>
                <Icon as={SearchIcon} size={14} color={COLORS.textFaint} style={{ marginLeft: 12 }} />
                <TextInput
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder='Search for "curd", "apple", "atta"...'
                    placeholderTextColor={COLORS.textFaint}
                    style={styles.mobileSearchInput}
                />
            </View>

            <View style={[styles.mobileDeliveryRow, { paddingHorizontal: isTablet ? 24 : 16 }]}>
                <Icon as={GeoAltIcon} size={13} color={COLORS.textMuted} />
                <Text style={styles.mobileDeliveryText}>
                    Delivering to <Text style={{ fontWeight: '700', color: COLORS.text }}>Koramangala, Bengaluru</Text>
                </Text>
                <Icon as={ChevronDownIcon} size={11} color={COLORS.textMuted} />
            </View>
        </View>
    );
}

function FeatureChip({ icon, label }: { icon: React.ComponentType<any>; label: string }) {
    return (
        <View style={styles.chip}>
            <Icon as={icon} size={12} color={COLORS.primary} />
            <Text style={styles.chipText}>{label}</Text>
        </View>
    );
}

function InfoCard({
    icon,
    title,
    subtitle,
    isMobile,
}: {
    icon: React.ComponentType<any>;
    title: string;
    subtitle: string;
    isMobile: boolean;
}) {
    return (
        <View style={[styles.infoCard, isMobile && { marginBottom: 12, marginRight: 0 }]}>
            <View style={styles.infoCardIconWrap}>
                <Icon as={icon} size={16} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.infoCardTitle}>{title}</Text>
                <Text style={styles.infoCardSubtitle}>{subtitle}</Text>
            </View>
        </View>
    );
}

function RelatedProductCard({
    item,
    isMobile,
    isTablet,
    isDesktopLayout,
}: {
    item: typeof RELATED_PRODUCTS[number];
    isMobile: boolean;
    isTablet: boolean;
    isDesktopLayout: boolean;
}) {
    const [qtyAdded, setQtyAdded] = useState(0);
    const cardWidth = isMobile ? 150 : isTablet ? 170 : 220;

    return (
        <View
            style={[
                styles.relatedCard,
                {
                    width: cardWidth,
                    marginRight: isDesktopLayout ? 0 : 12,
                },
            ]}
        >
            <Image source={{ uri: item.image }} style={styles.relatedImage} resizeMode="cover" />
            <Text style={styles.relatedName} numberOfLines={1}>
                {item.name}
            </Text>
            <Text style={styles.relatedWeight}>{item.weight}</Text>
            <View style={styles.relatedBottomRow}>
                <Text style={styles.relatedPrice}>₹{item.price}</Text>
                <TouchableOpacity
                    style={styles.relatedAddBtn}
                    activeOpacity={0.8}
                    onPress={() => setQtyAdded((q) => q + 1)}
                >
                    <Icon as={qtyAdded > 0 ? CheckIcon : PlusIcon} size={14} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
            {qtyAdded > 0 && (
                <View style={styles.relatedQtyBadge}>
                    <Text style={styles.relatedQtyBadgeText}>{qtyAdded} added</Text>
                </View>
            )}
        </View>
    );
}

function BottomTabBar({
    activeTab,
    setActiveTab,
    cartCount,
    onTabPress,
}: {
    activeTab: string;
    setActiveTab: (t: string) => void;
    cartCount: number;
    onTabPress?: (key: string) => void;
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
                        onPress={() => {
                            setActiveTab(tab.key);
                            onTabPress?.(tab.key);
                        }}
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
        paddingTop: 16,
    },

    // ---- Desktop header ----
    desktopHeaderWrap: {
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    desktopHeaderInner: {
        paddingHorizontal: 32,
        paddingTop: 16,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 16,
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    logoText: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginLeft: 4,
    },
    deliveryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 28,
        gap: 6,
    },
    deliveryTextWrap: {
        marginLeft: 2,
    },
    deliveryLabel: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    deliveryCityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    deliveryCity: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.text,
    },
    searchBarWrap: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.bg,
        borderRadius: 24,
        marginLeft: 28,
        marginRight: 28,
        height: 44,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    searchInput: {
        flex: 1,
        paddingHorizontal: 10,
        fontSize: 13,
        color: COLORS.text,
        outlineStyle: 'none' as any,
    },
    searchButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 22,
        height: 44,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 13,
    },
    rightActionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 22,
    },
    headerActionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    headerActionText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.text,
    },
    cartBadge: {
        position: 'absolute',
        top: -7,
        right: -8,
        backgroundColor: COLORS.primary,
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
    navRow: {
        flexDirection: 'row',
        gap: 28,
        paddingBottom: 0,
    },
    navLinkItem: {
        paddingBottom: 12,
    },
    navLinkText: {
        fontSize: 13,
        color: COLORS.textMuted,
        fontWeight: '500',
    },
    navLinkTextActive: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    navUnderline: {
        height: 2,
        backgroundColor: COLORS.primary,
        marginTop: 6,
        borderRadius: 1,
    },

    // ---- Mobile header ----
    mobileHeaderWrap: {
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingTop: Platform.OS === 'android' ? 8 : 0,
        paddingBottom: 12,
    },
    mobileTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    hamburgerBtn: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    mobileCartBtn: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    mobileSearchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.bg,
        borderRadius: 20,
        height: 40,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 10,
    },
    mobileSearchInput: {
        flex: 1,
        paddingHorizontal: 10,
        fontSize: 13,
        color: COLORS.text,
    },
    mobileDeliveryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    mobileDeliveryText: {
        fontSize: 12,
        color: COLORS.textMuted,
        flex: 1,
    },

    // ---- Breadcrumb ----
    breadcrumbRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    breadcrumbText: {
        fontSize: 12.5,
        color: COLORS.textMuted,
    },
    breadcrumbChevron: {
        marginHorizontal: 8,
    },

    // ---- Main content ----
    mainContentRow: {
        marginTop: 4,
    },
    gallerySection: {
        marginBottom: 24,
    },
    heroImage: {
        width: '100%',
        borderRadius: 16,
        backgroundColor: '#E7EAE3',
    },
    dotsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        marginTop: 10,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.border,
    },
    dotActive: {
        backgroundColor: COLORS.primary,
        width: 16,
    },
    thumbRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 14,
    },
    thumbWrap: {
        width: 76,
        height: 76,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    thumbWrapActive: {
        borderColor: COLORS.primary,
    },
    thumbImage: {
        width: '100%',
        height: '100%',
    },

    detailsSection: {},
    farmFreshRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 8,
    },
    farmFreshText: {
        fontSize: 12.5,
        color: COLORS.primary,
        fontWeight: '700',
    },
    productTitle: {
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 6,
    },
    netWeight: {
        fontSize: 13.5,
        color: COLORS.textMuted,
        marginBottom: 10,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 14,
    },
    ratingValue: {
        fontSize: 13.5,
        fontWeight: '700',
        color: COLORS.text,
    },
    ratingCount: {
        fontSize: 13,
        color: COLORS.textMuted,
    },
    priceText: {
        fontWeight: '800',
        color: COLORS.primary,
        marginBottom: 14,
    },
    description: {
        fontSize: 14,
        color: COLORS.textMuted,
        lineHeight: 21,
        marginBottom: 18,
    },
    chipsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 22,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: COLORS.chipBg,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    chipText: {
        fontSize: 12.5,
        color: COLORS.text,
        fontWeight: '600',
    },
    quantityLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 10,
    },
    qtyRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    qtyControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.chipBg,
        borderRadius: 24,
        paddingHorizontal: 6,
        height: 44,
    },
    qtyButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.card,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyValue: {
        width: 40,
        textAlign: 'center',
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 28,
    },
    addToCartBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: COLORS.primary,
        height: 52,
        borderRadius: 14,
    },
    addToCartBtnSuccess: {
        backgroundColor: COLORS.chipBg,
        borderColor: COLORS.primary,
    },
    addToCartText: {
        color: COLORS.primary,
        fontSize: 15.5,
        fontWeight: '700',
    },
    buyNowBtnDetail: {
        flex: 1.2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        height: 52,
        borderRadius: 14,
    },
    buyNowTextDetail: {
        color: '#FFFFFF',
        fontSize: 15.5,
        fontWeight: '700',
    },
    infoCardsRow: {
        gap: 12,
        marginBottom: 8,
    },
    infoCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: 12,
        marginRight: 12,
    },
    infoCardIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.chipBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoCardTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.text,
    },
    infoCardSubtitle: {
        fontSize: 11.5,
        color: COLORS.textMuted,
        marginTop: 2,
    },

    // ---- Related products ----
    relatedSection: {
        marginTop: 36,
    },
    relatedTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 16,
    },
    relatedCard: {
        backgroundColor: COLORS.card,
        borderRadius: 14,
        padding: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        position: 'relative',
    },
    relatedImage: {
        width: '100%',
        height: 100,
        borderRadius: 10,
        backgroundColor: '#E7EAE3',
        marginBottom: 8,
    },
    relatedName: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.text,
    },
    relatedWeight: {
        fontSize: 11.5,
        color: COLORS.textMuted,
        marginTop: 1,
        marginBottom: 8,
    },
    relatedBottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    relatedPrice: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.primaryDark,
    },
    relatedAddBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.chipBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    relatedQtyBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    relatedQtyBadgeText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '700',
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