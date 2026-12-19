/**
 * KasiFresh – Home Screen
 * React Native (Expo) · TypeScript
 * Fully responsive: Mobile / Tablet / Desktop
 * Icons: @expo/vector-icons (MaterialCommunityIcons + Ionicons + FontAwesome5)
 * All buttons interactive with working state
 */

import React, { useState, useRef, useCallback, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    useWindowDimensions,
    ScrollView,
    Image,
    Platform,
    SafeAreaView,
    StatusBar,
    Modal,
    Animated,
    Pressable,
    Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
    green: "#2E7D32",
    greenLight: "#43A047",
    greenPale: "#E8F5E9",
    greenDark: "#1B5E20",
    orange: "#E65100",
    bg: "#F8F9FA",
    white: "#FFFFFF",
    dark: "#1A1A1A",
    grey: "#757575",
    greyLight: "#F5F5F5",
    border: "#E8E8E8",
    red: "#E53935",
    yellow: "#FFC107",
    shadow: "#000",
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const HERO_SLIDES = [
    { id: "1", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=80" },
    { id: "2", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200&q=80" },
    { id: "3", image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&q=80" },
];

const USP_ITEMS = [
    { icon: "sprout", lib: "mci", label: "Farm Fresh\nProducts" },
    { icon: "hand-heart", lib: "mci", label: "Handpicked\nQuality" },
    { icon: "truck-fast", lib: "mci", label: "Fast Delivery\nto Your Home" },
];

const CATEGORIES = [
    { id: "1", name: "Fresh Vegetables", image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=200&q=80" },
    { id: "2", name: "Leafy Vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },
    { id: "3", name: "Fruits", image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=200&q=80" },
    { id: "4", name: "Flowers", image: "https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=200&q=80" },
    { id: "5", name: "Herbs & Leaves", image: "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=200&q=80" },
    { id: "6", name: "Organic Products", image: "https://images.unsplash.com/photo-1472796890597-75d0b8d77d42?w=200&q=80" },
    { id: "7", name: "Seasonal", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80" },
];

const PRODUCTS = [
    { id: "1", name: "Potatoes", price: 45, unit: "1 kg", orig: 59.95, disc: "10% OFF", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&q=80", tags: ["vegetable", "vegetables", "yellow", "brown", "all-season", "daily"] },
    { id: "2", name: "Tomatoes", price: 24, unit: "500g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&q=80", tags: ["vegetable", "vegetables", "red", "winter", "summer", "all-season"] },
    { id: "3", name: "Onions", price: 26, unit: "500g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=300&q=80", tags: ["vegetable", "vegetables", "red", "purple", "daily", "all-season"] },
    { id: "4", name: "Fresh Curry Leaves", price: 15, unit: "100g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=300&q=80", tags: ["herb", "leaves", "leafy vegetables", "green", "all-season"] },
    { id: "5", name: "Vegetable Combo", price: 113, unit: "550g", orig: 139, disc: null, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80", tags: ["vegetable", "vegetables", "combo", "green", "red", "yellow", "all-season"] },
    { id: "6", name: "Jasmine Flowers", price: 119, unit: "150g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=300&q=80", tags: ["flower", "flowers", "white", "seasonal", "summer"] },
    { id: "7", name: "Red Apples", price: 180, unit: "1 kg", orig: 220, disc: "18% OFF", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&q=80", tags: ["fruit", "fruits", "red", "winter", "seasonal"] },
    { id: "8", name: "Fresh Bananas", price: 50, unit: "1 kg", orig: null, disc: null, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80", tags: ["fruit", "fruits", "yellow", "daily", "all-season"] },
    { id: "9", name: "Sweet Oranges", price: 90, unit: "1 kg", orig: 110, disc: "18% OFF", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300&q=80", tags: ["fruit", "fruits", "orange", "winter", "seasonal"] },
    { id: "10", name: "Marigold Flowers", price: 80, unit: "250g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1596720426673-e48ac1792197?w=300&q=80", tags: ["flower", "flowers", "yellow", "orange", "monsoon", "seasonal"] },
    { id: "11", name: "Green Peas", price: 60, unit: "500g", orig: 75, disc: "20% OFF", image: "https://images.unsplash.com/photo-1592394503753-115b1457b47d?w=300&q=80", tags: ["vegetable", "vegetables", "green", "winter", "seasonal"] },
    { id: "12", name: "Fresh Strawberries", price: 120, unit: "200g", orig: 150, disc: "20% OFF", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&q=80", tags: ["fruit", "fruits", "red", "winter", "seasonal"] },
    { id: "13", name: "Red Roses", price: 150, unit: "20 pcs", orig: null, disc: null, image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80", tags: ["flower", "flowers", "red", "all-season", "seasonal"] },
    { id: "14", name: "Fresh Carrots", price: 40, unit: "500g", orig: 50, disc: "20% OFF", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80", tags: ["vegetable", "vegetables", "orange", "winter", "seasonal"] },
    { id: "15", name: "Baby Spinach", price: 20, unit: "250g", orig: null, disc: null, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80", tags: ["vegetable", "vegetables", "leafy vegetables", "green", "daily", "all-season"] },
    { id: "16", name: "Alphonso Mangoes", price: 250, unit: "1 kg", orig: 350, disc: "28% OFF", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80", tags: ["fruit", "fruits", "yellow", "summer", "seasonal"] },
];

const PROMOS = [
    { id: "1", title: "Up to 20% OFF", sub: "On Fresh Vegetables", image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80" },
    { id: "2", title: "Daily Fresh", sub: "Arrivals", image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&q=80" },
    { id: "3", title: "100% Natural", sub: "& Organic", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80" },
];

// ─── Toast ────────────────────────────────────────────────────────────────────
const useToast = () => {
    const [msg, setMsg] = useState("");
    const opacity = useRef(new Animated.Value(0)).current;
    const show = useCallback((text: string) => {
        setMsg(text);
        Animated.sequence([
            Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
            Animated.delay(1600),
            Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start();
    }, [opacity]);
    return { msg, opacity, show };
};

const Toast: React.FC<{ msg: string; opacity: Animated.Value }> = ({ msg, opacity }) => (
    <Animated.View style={[toastS.box, { opacity }]} pointerEvents="none">
        <MaterialCommunityIcons name="check-circle" size={16} color={C.white} />
        <Text style={toastS.text}>{msg}</Text>
    </Animated.View>
);
const toastS = StyleSheet.create({
    box: { position: "absolute", bottom: 90, alignSelf: "center", backgroundColor: C.greenDark, flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 24, zIndex: 9999, shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 12 },
    text: { color: C.white, fontWeight: "700", fontSize: 13 },
});

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo: React.FC<{ size?: number }> = ({ size = 22 }) => (
    <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
        <Text style={{ fontSize: size, fontWeight: "800", color: C.greenDark, letterSpacing: -0.5 }}>Kasi</Text>
        <View>
            <Text style={{ position: "absolute", fontSize: size * 0.42, top: -size * 0.38, right: -2 }}>🌿</Text>
            <Text style={{ fontSize: size, fontWeight: "800", color: C.orange, letterSpacing: -0.5 }}>Fresh</Text>
        </View>
    </View>
);

// ─── Location Modal ───────────────────────────────────────────────────────────
const CITIES = [
    "Vijayawada, Andhra Pradesh",
    "Visakhapatnam, Andhra Pradesh",
    "Tirupati, Andhra Pradesh",
    "Bangalore, Karnataka",
    "Chennai, Tamil Nadu",
    "Mumbai, Maharashtra",
    "Delhi, NCR",
    "Hyderabad, Telangana",
    "Pune, Maharashtra"
];



const SearchBar: React.FC<{
    flex?: boolean;
    showMic?: boolean;
    onFocus?: () => void;
    value: string;
    onChangeText: (text: string) => void;
}> = ({ flex, showMic, onFocus, value, onChangeText }) => {
    const [focused, setFocused] = useState(false);
    return (
        <View style={[srchS.bar, flex && { flex: 1 }, focused && srchS.barFocused]}>
            <Ionicons name="search-outline" size={18} color={C.grey} />
            <TextInput
                style={srchS.input}
                placeholder="Search for vegetables, fruits, flowers..."
                placeholderTextColor="#9E9E9E"
                onFocus={() => { setFocused(true); onFocus?.(); }}
                onBlur={() => setFocused(false)}
                returnKeyType="search"
                value={value}
                onChangeText={onChangeText}
            />
            {showMic && (
                <TouchableOpacity activeOpacity={0.7}>
                    <Ionicons name="mic-outline" size={18} color={C.grey} />
                </TouchableOpacity>
            )}
        </View>
    );
};
const srchS = StyleSheet.create({
    bar: { flexDirection: "row", alignItems: "center", backgroundColor: C.greyLight, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, borderWidth: 1, borderColor: C.border, gap: 8 },
    barFocused: { borderColor: C.green, backgroundColor: C.white },
    input: { flex: 1, fontSize: 13, color: C.dark, outlineStyle: "none" as any },
});

// ─── Cart Badge ───────────────────────────────────────────────────────────────
const CartBadge: React.FC<{ count: number; onPress: () => void; size?: number }> = ({ count, onPress, size = 22 }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{ position: "relative" }}>
        <Ionicons name="cart-outline" size={size} color={C.dark} />
        {count > 0 && (
            <View style={badgeS.dot}>
                <Text style={badgeS.txt}>{count}</Text>
            </View>
        )}
    </TouchableOpacity>
);
const badgeS = StyleSheet.create({
    dot: { position: "absolute", top: -4, right: -6, backgroundColor: C.red, borderRadius: 8, minWidth: 16, height: 16, justifyContent: "center", alignItems: "center" },
    txt: { color: C.white, fontSize: 9, fontWeight: "700" },
});

const DesktopHeader: React.FC<{
    city: string; cartCount: number;
    showLoc: boolean; setShowLoc: (visible: boolean) => void;
    onSelectCity: (city: string) => void;
    onCart: () => void; onLogin: () => void;
    onOffers: () => void; onOrders: () => void;
    isLoggedIn?: boolean;
    phoneNumber?: string;
    onLogout?: () => void;
    searchQuery: string;
    setSearchQuery: (text: string) => void;
}> = ({ city, cartCount, showLoc, setShowLoc, onSelectCity, onCart, onLogin, onOffers, onOrders, isLoggedIn, phoneNumber, onLogout, searchQuery, setSearchQuery }) => (
    <View style={dhS.header}>
        <Logo size={26} />

        <View style={{ position: "relative", zIndex: 1010 }}>
            <TouchableOpacity style={dhS.location} onPress={() => setShowLoc(!showLoc)} activeOpacity={0.7}>
                <Text style={dhS.delivLabel}>Delivering to</Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Ionicons name="location-outline" size={13} color={C.green} />
                    <Text style={dhS.city} numberOfLines={1}>{city}</Text>
                    <MaterialCommunityIcons name="chevron-down" size={16} color={C.grey} />
                </View>
            </TouchableOpacity>
            {showLoc && (
                <View style={dhS.dropdown}>
                    <ScrollView style={{ maxHeight: 220 }} nestedScrollEnabled>
                        {CITIES.map((c) => (
                            <TouchableOpacity
                                key={c}
                                style={[dhS.dropdownItem, c === city && dhS.dropdownItemActive]}
                                onPress={() => { onSelectCity(c); setShowLoc(false); }}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="location-outline" size={14} color={c === city ? C.green : C.grey} />
                                <Text style={[dhS.dropdownText, c === city && dhS.dropdownTextActive]} numberOfLines={1}>
                                    {c}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}
        </View>

        <SearchBar flex value={searchQuery} onChangeText={setSearchQuery} />

        <View style={dhS.actions}>
            <TouchableOpacity style={dhS.navItem} onPress={onOffers} activeOpacity={0.7}>
                <MaterialCommunityIcons name="tag-outline" size={22} color={C.dark} />
                <Text style={dhS.navLabel}>Offers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={dhS.navItem} onPress={onOrders} activeOpacity={0.7}>
                <MaterialCommunityIcons name="clipboard-list-outline" size={22} color={C.dark} />
                <Text style={dhS.navLabel}>Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity style={dhS.navItem} onPress={onCart} activeOpacity={0.7}>
                <CartBadge count={cartCount} onPress={onCart} size={22} />
                <Text style={dhS.navLabel}>Cart</Text>
            </TouchableOpacity>
            {isLoggedIn ? (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <Text style={{ fontSize: 13, fontWeight: "600", color: C.dark }}>+91 {phoneNumber}</Text>
                    <TouchableOpacity style={[dhS.loginBtn, { backgroundColor: C.orange }]} onPress={onLogout} activeOpacity={0.85}>
                        <Text style={dhS.loginTxt}>Logout</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={dhS.loginBtn} onPress={onLogin} activeOpacity={0.85}>
                    <Text style={dhS.loginTxt}>Login</Text>
                </TouchableOpacity>
            )}
        </View>
    </View>
);
const dhS = StyleSheet.create({
    header: { flexDirection: "row", alignItems: "center", backgroundColor: C.white, paddingHorizontal: 28, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border, gap: 20, shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 6, zIndex: 100 },
    location: { minWidth: 160 },
    delivLabel: { fontSize: 10, color: C.grey },
    city: { fontSize: 13, fontWeight: "700", color: C.dark, maxWidth: 140 },
    actions: { flexDirection: "row", alignItems: "center", gap: 22 },
    navItem: { alignItems: "center", gap: 2 },
    navLabel: { fontSize: 11, color: C.dark, fontWeight: "500" },
    loginBtn: { backgroundColor: C.green, paddingHorizontal: 22, paddingVertical: 10, borderRadius: 10, shadowColor: C.green, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 4 },
    loginTxt: { color: C.white, fontWeight: "700", fontSize: 14 },
    dropdown: {
        position: "absolute",
        top: 36,
        left: 0,
        backgroundColor: C.white,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: C.border,
        width: 220,
        shadowColor: C.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 10,
        padding: 6,
        zIndex: 1010,
    },
    dropdownItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    dropdownItemActive: {
        backgroundColor: C.greenPale,
    },
    dropdownText: {
        fontSize: 13,
        color: C.dark,
    },
    dropdownTextActive: {
        color: C.green,
        fontWeight: "700",
    },
});

const MobileHeader: React.FC<{
    city: string; cartCount: number;
    onMenu: () => void;
    showLoc: boolean; setShowLoc: (visible: boolean) => void;
    onSelectCity: (city: string) => void;
    onCart: () => void;
    searchQuery: string;
    setSearchQuery: (text: string) => void;
}> = ({ city, cartCount, onMenu, showLoc, setShowLoc, onSelectCity, onCart, searchQuery, setSearchQuery }) => (
    <View style={mhS.header}>
        <View style={mhS.topRow}>
            <TouchableOpacity onPress={onMenu} activeOpacity={0.7} style={mhS.iconBtn}>
                <Ionicons name="menu-outline" size={26} color={C.dark} />
            </TouchableOpacity>
            <Logo size={22} />
            <CartBadge count={cartCount} onPress={onCart} size={24} />
        </View>
        <View style={{ position: "relative", zIndex: 1010 }}>
            <TouchableOpacity onPress={() => setShowLoc(!showLoc)} activeOpacity={0.7}>
                <Text style={mhS.delivLabel}>Delivering to</Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Ionicons name="location-outline" size={13} color={C.green} />
                    <Text style={mhS.city}>{city}</Text>
                    <MaterialCommunityIcons name="chevron-down" size={15} color={C.grey} />
                </View>
            </TouchableOpacity>
            {showLoc && (
                <View style={mhS.dropdown}>
                    <ScrollView style={{ maxHeight: 220 }} nestedScrollEnabled>
                        {CITIES.map((c) => (
                            <TouchableOpacity
                                key={c}
                                style={[mhS.dropdownItem, c === city && mhS.dropdownItemActive]}
                                onPress={() => { onSelectCity(c); setShowLoc(false); }}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="location-outline" size={14} color={c === city ? C.green : C.grey} />
                                <Text style={[mhS.dropdownText, c === city && mhS.dropdownTextActive]} numberOfLines={1}>
                                    {c}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}
        </View>
        <SearchBar showMic value={searchQuery} onChangeText={setSearchQuery} />
    </View>
);
const mhS = StyleSheet.create({
    header: { backgroundColor: C.white, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: C.border, gap: 10, shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 4, zIndex: 100 },
    topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    iconBtn: { padding: 2 },
    delivLabel: { fontSize: 10, color: C.grey },
    city: { fontSize: 13, fontWeight: "700", color: C.dark },
    dropdown: {
        position: "absolute",
        top: 36,
        left: 0,
        backgroundColor: C.white,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: C.border,
        width: 220,
        shadowColor: C.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 10,
        padding: 6,
        zIndex: 1010,
    },
    dropdownItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    dropdownItemActive: {
        backgroundColor: C.greenPale,
    },
    dropdownText: {
        fontSize: 13,
        color: C.dark,
    },
    dropdownTextActive: {
        color: C.green,
        fontWeight: "700",
    },
});

// ─── Drawer (Mobile Menu) ─────────────────────────────────────────────────────
const Drawer: React.FC<{
    visible: boolean;
    onClose: () => void;
    onLogin: () => void;
    isLoggedIn?: boolean;
    phoneNumber?: string;
    onLogout?: () => void;
}> = ({ visible, onClose, onLogin, isLoggedIn, phoneNumber, onLogout }) => {
    const MENU = [
        { icon: "home-outline", label: "Home" },
        { icon: "grid-outline", label: "Categories" },
        { icon: "pricetag-outline", label: "Offers" },
        { icon: "clipboard-list-outline" as any, label: "My Orders" },
        { icon: "heart-outline", label: "Wishlist" },
        { icon: "person-outline", label: "Profile" },
        { icon: "help-circle-outline", label: "Help & Support" },
    ];
    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={{ flex: 1, flexDirection: "row" }}>
                <View style={drwS.panel}>
                    <View style={drwS.head}>
                        <Logo size={22} />
                        <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                            <Ionicons name="close" size={24} color={C.dark} />
                        </TouchableOpacity>
                    </View>
                    <View style={drwS.userBanner}>
                        <View style={drwS.avatar}>
                            <Ionicons name="person" size={28} color={C.white} />
                        </View>
                        <View>
                            {isLoggedIn ? (
                                <>
                                    <Text style={drwS.guestTxt}>Welcome, +91 {phoneNumber}!</Text>
                                    <TouchableOpacity onPress={() => { onLogout?.(); onClose(); }} activeOpacity={0.8}>
                                        <Text style={[drwS.loginLink, { color: C.orange }]}>Logout →</Text>
                                    </TouchableOpacity>
                                </>
                            ) : (
                                <>
                                    <Text style={drwS.guestTxt}>Welcome, Guest!</Text>
                                    <TouchableOpacity onPress={() => { onLogin(); onClose(); }} activeOpacity={0.8}>
                                        <Text style={drwS.loginLink}>Login / Sign Up →</Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </View>
                    </View>
                    {MENU.map((m) => (
                        <TouchableOpacity key={m.label} style={drwS.menuRow} onPress={onClose} activeOpacity={0.7}>
                            <Ionicons name={m.icon as any} size={20} color={C.green} />
                            <Text style={drwS.menuTxt}>{m.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <Pressable style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} onPress={onClose} />
            </View>
        </Modal>
    );
};
const drwS = StyleSheet.create({
    panel: { width: "75%", maxWidth: 300, backgroundColor: C.white, paddingTop: Platform.OS === "ios" ? 52 : 32, shadowColor: C.shadow, shadowOffset: { width: 4, height: 0 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 20 },
    head: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 20 },
    userBanner: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: C.greenPale, padding: 18, marginBottom: 8 },
    avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.green, justifyContent: "center", alignItems: "center" },
    guestTxt: { fontSize: 15, fontWeight: "700", color: C.dark },
    loginLink: { fontSize: 13, color: C.green, fontWeight: "600", marginTop: 2 },
    menuRow: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.border },
    menuTxt: { fontSize: 15, color: C.dark, fontWeight: "500" },
});

// ─── Cart Modal ───────────────────────────────────────────────────────────────
const CartModal: React.FC<{ visible: boolean; items: typeof PRODUCTS; qtys: Record<string, number>; onClose: () => void; onCheckout: () => void }> =
    ({ visible, items, qtys, onClose, onCheckout }) => {
        const cartItems = items.filter((p) => (qtys[p.id] || 0) > 0);
        const total = cartItems.reduce((s, p) => s + p.price * (qtys[p.id] || 0), 0);
        return (
            <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
                <Pressable style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} onPress={onClose} />
                <View style={cartS.sheet}>
                    <View style={cartS.handle} />
                    <View style={cartS.header}>
                        <Text style={cartS.title}>My Cart ({cartItems.length} items)</Text>
                        <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                            <Ionicons name="close" size={24} color={C.dark} />
                        </TouchableOpacity>
                    </View>
                    {cartItems.length === 0 ? (
                        <View style={cartS.empty}>
                            <Ionicons name="cart-outline" size={56} color={C.border} />
                            <Text style={cartS.emptyTxt}>Your cart is empty</Text>
                        </View>
                    ) : (
                        <>
                            <ScrollView style={{ maxHeight: 320 }}>
                                {cartItems.map((p) => (
                                    <View key={p.id} style={cartS.row}>
                                        <Image source={{ uri: p.image }} style={cartS.img} />
                                        <View style={{ flex: 1 }}>
                                            <Text style={cartS.itemName}>{p.name}</Text>
                                            <Text style={cartS.itemUnit}>{p.unit}</Text>
                                        </View>
                                        <Text style={cartS.itemPrice}>₹{p.price * (qtys[p.id] || 0)}</Text>
                                    </View>
                                ))}
                            </ScrollView>
                            <View style={cartS.totalRow}>
                                <Text style={cartS.totalLbl}>Total</Text>
                                <Text style={cartS.totalAmt}>₹{total}</Text>
                            </View>
                            <TouchableOpacity style={cartS.checkoutBtn} onPress={onCheckout} activeOpacity={0.85}>
                                <MaterialCommunityIcons name="check-circle-outline" size={18} color={C.white} />
                                <Text style={cartS.checkoutTxt}>Proceed to Checkout</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </Modal>
        );
    };
const cartS = StyleSheet.create({
    sheet: { backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, shadowColor: C.shadow, shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 20 },
    handle: { width: 36, height: 4, backgroundColor: C.border, borderRadius: 2, alignSelf: "center", marginBottom: 16 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
    title: { fontSize: 17, fontWeight: "700", color: C.dark },
    empty: { alignItems: "center", paddingVertical: 40, gap: 12 },
    emptyTxt: { fontSize: 15, color: C.grey },
    row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border },
    img: { width: 48, height: 48, borderRadius: 8 },
    itemName: { fontSize: 14, fontWeight: "600", color: C.dark },
    itemUnit: { fontSize: 12, color: C.grey },
    itemPrice: { fontSize: 15, fontWeight: "700", color: C.dark },
    totalRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 14, borderTopWidth: 1, borderTopColor: C.border, marginTop: 8 },
    totalLbl: { fontSize: 16, fontWeight: "700", color: C.dark },
    totalAmt: { fontSize: 16, fontWeight: "800", color: C.green },
    checkoutBtn: { backgroundColor: C.green, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, paddingVertical: 15, borderRadius: 12, shadowColor: C.green, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    checkoutTxt: { color: C.white, fontWeight: "700", fontSize: 15 },
});

// ─── Login Modal ──────────────────────────────────────────────────────────────
const LoginModal: React.FC<{ visible: boolean; onClose: () => void }> =
    ({ visible, onClose }) => {
        const [phone, setPhone] = useState("");
        return (
            <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
                <Pressable style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" }} onPress={onClose}>
                    <Pressable style={loginS.card} onPress={() => { }}>
                        <View style={loginS.header}>
                            <Logo size={22} />
                            <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                                <Ionicons name="close" size={22} color={C.dark} />
                            </TouchableOpacity>
                        </View>
                        <Text style={loginS.title}>Login / Signup</Text>
                        <Text style={loginS.sub}>Enter your mobile number to continue</Text>
                        <View style={loginS.phoneRow}>
                            <View style={loginS.countryCode}>
                                <Text style={{ fontSize: 18 }}>🇮🇳</Text>
                                <Text style={loginS.plus}>+91</Text>
                            </View>
                            <TextInput
                                style={loginS.input}
                                placeholder="Mobile number"
                                placeholderTextColor="#9E9E9E"
                                keyboardType="phone-pad"
                                maxLength={10}
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </View>
                        <TouchableOpacity
                            style={[loginS.btn, phone.length < 10 && loginS.btnDisabled]}
                            onPress={() => phone.length === 10 && onClose()}
                            activeOpacity={0.85}
                        >
                            <Text style={loginS.btnTxt}>GET OTP</Text>
                        </TouchableOpacity>
                        <Text style={loginS.terms}>
                            By continuing, you agree to our{" "}
                            <Text style={{ color: C.green, fontWeight: "600" }}>Terms & Conditions</Text>
                            {" • "}
                            <Text style={{ color: C.green, fontWeight: "600" }}>Privacy Policy</Text>
                        </Text>
                    </Pressable>
                </Pressable>
            </Modal>
        );
    };
const loginS = StyleSheet.create({
    card: { backgroundColor: C.white, borderRadius: 20, padding: 28, width: "88%", maxWidth: 400, shadowColor: C.shadow, shadowOffset: { width: 0, height: 16 }, shadowOpacity: 0.2, shadowRadius: 32, elevation: 20 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
    title: { fontSize: 22, fontWeight: "700", color: C.dark, textAlign: "center", marginBottom: 6 },
    sub: { fontSize: 13, color: C.grey, textAlign: "center", marginBottom: 24 },
    phoneRow: { flexDirection: "row", borderWidth: 1.5, borderColor: C.border, borderRadius: 12, overflow: "hidden", marginBottom: 18, alignItems: "center" },
    countryCode: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 13, borderRightWidth: 1.5, borderRightColor: C.border, gap: 6 },
    plus: { fontSize: 15, fontWeight: "700", color: C.dark },
    input: { flex: 1, paddingHorizontal: 14, fontSize: 15, color: C.dark, outlineStyle: "none" as any },
    btn: { backgroundColor: C.green, borderRadius: 12, paddingVertical: 15, alignItems: "center", marginBottom: 16, shadowColor: C.green, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    btnDisabled: { backgroundColor: "#A5D6A7", shadowOpacity: 0, elevation: 0 },
    btnTxt: { color: C.white, fontWeight: "700", fontSize: 14, letterSpacing: 1.2 },
    terms: { fontSize: 11, color: C.grey, textAlign: "center" },
});

// ─── Hero Slider ──────────────────────────────────────────────────────────────
const Hero: React.FC<{ height: number }> = ({ height }) => {
    const [active, setActive] = useState(0);
    const scrollRef = useRef<ScrollView>(null);
    const { width } = useWindowDimensions();

    const goTo = (i: number) => {
        scrollRef.current?.scrollTo({ x: i * width, animated: true });
        setActive(i);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const nextSlide = (active + 1) % HERO_SLIDES.length;
            goTo(nextSlide);
        }, 5000);
        return () => clearInterval(interval);
    }, [active, width]);

    return (
        <View style={{ height, borderRadius: 16, overflow: "hidden", position: "relative" }}>
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(e) => {
                    setActive(Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width));
                }}
            >
                {HERO_SLIDES.map((s) => (
                    <View key={s.id} style={{ width, height }}>
                        <Image source={{ uri: s.image }} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
                        <View style={{ ...StyleSheet.absoluteFill, justifyContent: "flex-end", padding: 24, paddingBottom: 36 }}>
                            <View style={{ maxWidth: 420 }}>
                                <View style={{ flexDirection: "row", alignItems: "flex-end", marginBottom: 4 }}>
                                    <Text style={{ fontSize: 40, fontWeight: "900", color: C.greenDark, textShadowColor: "rgba(255,255,255,0.8)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 }}>Kasi</Text>
                                    <Text style={{ fontSize: 40, fontWeight: "900", color: C.orange, textShadowColor: "rgba(255,255,255,0.6)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 }}>Fresh</Text>
                                </View>
                                <Text style={{ fontSize: 17, fontWeight: "700", color: C.greenDark, marginBottom: 18, textShadowColor: "rgba(255,255,255,0.9)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3 }}>
                                    Fresh from Farm to Home
                                </Text>
                                <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
                                    {USP_ITEMS.map((u, i) => (
                                        <View key={i} style={{ flexDirection: "row", alignItems: "center", backgroundColor: "rgba(255,255,255,0.88)", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, gap: 6 }}>
                                            <MaterialCommunityIcons name={u.icon as any} size={16} color={C.green} />
                                            <Text style={{ fontSize: 11, fontWeight: "600", color: C.dark }}>{u.label.replace("\n", " ")}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>
            {/* Prev / Next arrows */}
            {active > 0 && (
                <TouchableOpacity style={heroS.arrowL} onPress={() => goTo(active - 1)} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="chevron-left" size={22} color={C.dark} />
                </TouchableOpacity>
            )}
            {active < HERO_SLIDES.length - 1 && (
                <TouchableOpacity style={heroS.arrowR} onPress={() => goTo(active + 1)} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="chevron-right" size={22} color={C.dark} />
                </TouchableOpacity>
            )}
            {/* Dots */}
            <View style={heroS.dots}>
                {HERO_SLIDES.map((_, i) => (
                    <TouchableOpacity key={i} onPress={() => goTo(i)} activeOpacity={0.8}>
                        <View style={[heroS.dot, i === active && heroS.dotActive]} />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};
const heroS = StyleSheet.create({
    arrowL: { position: "absolute", left: 12, top: "50%", marginTop: -20, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.88)", justifyContent: "center", alignItems: "center", shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 4 },
    arrowR: { position: "absolute", right: 12, top: "50%", marginTop: -20, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.88)", justifyContent: "center", alignItems: "center", shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 4 },
    dots: { position: "absolute", bottom: 14, alignSelf: "center", flexDirection: "row", gap: 6 },
    dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.5)" },
    dotActive: { backgroundColor: C.white, width: 22 },
});

// ─── Section Header ───────────────────────────────────────────────────────────
const SectionHead: React.FC<{ title: string; onViewAll?: () => void }> = ({ title, onViewAll }) => (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <Text style={{ fontSize: 18, fontWeight: "700", color: C.dark }}>{title}</Text>
        <TouchableOpacity onPress={onViewAll} activeOpacity={0.7} style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
            <Text style={{ fontSize: 13, color: C.green, fontWeight: "600" }}>View all</Text>
            <MaterialCommunityIcons name="chevron-right" size={16} color={C.green} />
        </TouchableOpacity>
    </View>
);

// ─── Category Card ────────────────────────────────────────────────────────────
const CatCard: React.FC<{ item: typeof CATEGORIES[0]; w: number; onPress: () => void }> = ({ item, w, onPress }) => (
    <TouchableOpacity style={[ccS.card, { width: w }]} onPress={onPress} activeOpacity={0.8}>
        <Image source={{ uri: item.image }} style={ccS.img} resizeMode="cover" />
        <Text style={ccS.name} numberOfLines={2}>{item.name}</Text>
    </TouchableOpacity>
);
const ccS = StyleSheet.create({
    card: { alignItems: "center", backgroundColor: C.white, borderRadius: 14, padding: 10, borderWidth: 1, borderColor: C.border, shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
    img: { width: 72, height: 72, borderRadius: 10, marginBottom: 8 },
    name: { fontSize: 11, fontWeight: "600", color: C.dark, textAlign: "center" },
});

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProdCard: React.FC<{ item: typeof PRODUCTS[0]; w: number; qty: number; onAdd: () => void; onInc: () => void; onDec: () => void; onWishlist: () => void; onPress?: () => void }> =
    ({ item, w, qty, onAdd, onInc, onDec, onWishlist, onPress }) => {
        const [wished, setWished] = useState(false);
        const handleWish = () => { setWished(!wished); onWishlist(); };
        return (
            <View style={[pcS.card, { width: w }]}>
                <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
                    <View style={pcS.imgWrap}>
                        {item.disc && (
                            <View style={pcS.discBadge}>
                                <Text style={pcS.discTxt}>{item.disc}</Text>
                            </View>
                        )}
                        <Image source={{ uri: item.image }} style={pcS.img} resizeMode="cover" />
                        <TouchableOpacity style={pcS.wishBtn} onPress={handleWish} activeOpacity={0.8}>
                            <Ionicons name={wished ? "heart" : "heart-outline"} size={18} color={wished ? C.red : C.grey} />
                        </TouchableOpacity>
                    </View>
                    <View style={pcS.info}>
                        <Text style={pcS.name} numberOfLines={2}>{item.name}</Text>
                        <View style={pcS.priceRow}>
                            <Text style={pcS.price}>₹{item.price}</Text>
                            <Text style={pcS.unit}> / {item.unit}</Text>
                            {item.orig && <Text style={pcS.orig}>₹{item.orig}</Text>}
                        </View>
                    </View>
                </TouchableOpacity>
                <View style={{ paddingHorizontal: 10, paddingBottom: 10 }}>
                    {qty === 0 ? (
                        <TouchableOpacity style={pcS.addBtn} onPress={onAdd} activeOpacity={0.85}>
                            <MaterialCommunityIcons name="plus" size={14} color={C.white} />
                            <Text style={pcS.addTxt}>Add</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={pcS.qtyRow}>
                            <TouchableOpacity style={pcS.qtyBtn} onPress={onDec} activeOpacity={0.8}>
                                <MaterialCommunityIcons name="minus" size={16} color={C.white} />
                            </TouchableOpacity>
                            <Text style={pcS.qtyNum}>{qty}</Text>
                            <TouchableOpacity style={pcS.qtyBtn} onPress={onInc} activeOpacity={0.8}>
                                <MaterialCommunityIcons name="plus" size={16} color={C.white} />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        );
    };
const pcS = StyleSheet.create({
    card: { backgroundColor: C.white, borderRadius: 14, overflow: "hidden", borderWidth: 1, borderColor: C.border, shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
    imgWrap: { position: "relative" },
    img: { width: "100%", height: 130 },
    discBadge: { position: "absolute", top: 8, left: 8, backgroundColor: C.yellow, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3, zIndex: 1 },
    discTxt: { fontSize: 10, fontWeight: "700", color: C.dark },
    wishBtn: { position: "absolute", top: 8, right: 8, backgroundColor: "rgba(255,255,255,0.88)", borderRadius: 16, width: 30, height: 30, justifyContent: "center", alignItems: "center", zIndex: 1 },
    info: { padding: 10 },
    name: { fontSize: 13, fontWeight: "600", color: C.dark, marginBottom: 4 },
    priceRow: { flexDirection: "row", alignItems: "baseline", marginBottom: 10, flexWrap: "wrap" },
    price: { fontSize: 15, fontWeight: "700", color: C.dark },
    unit: { fontSize: 11, color: C.grey },
    orig: { fontSize: 11, color: C.grey, textDecorationLine: "line-through", marginLeft: 4 },
    addBtn: { backgroundColor: C.green, borderRadius: 8, paddingVertical: 8, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, shadowColor: C.green, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
    addTxt: { color: C.white, fontWeight: "700", fontSize: 13 },
    qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: C.green, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 10 },
    qtyBtn: { padding: 2 },
    qtyNum: { color: C.white, fontWeight: "700", fontSize: 14 },
});

// ─── Promo Banner ─────────────────────────────────────────────────────────────
const PromoBanner: React.FC<{ item: typeof PROMOS[0]; w: number; onShop: () => void }> =
    ({ item, w, onShop }) => (
        <View style={[pbS.banner, { width: w }]}>
            <View style={pbS.text}>
                <Text style={pbS.title}>{item.title}</Text>
                <Text style={pbS.sub}>{item.sub}</Text>
                <TouchableOpacity style={pbS.btn} onPress={onShop} activeOpacity={0.85}>
                    <Text style={pbS.btnTxt}>Shop Now</Text>
                    <MaterialCommunityIcons name="arrow-right" size={14} color={C.white} />
                </TouchableOpacity>
            </View>
            <Image source={{ uri: item.image }} style={pbS.img} resizeMode="cover" />
        </View>
    );
const pbS = StyleSheet.create({
    banner: { backgroundColor: C.greenPale, borderRadius: 14, overflow: "hidden", flexDirection: "row", alignItems: "center", paddingLeft: 16, minHeight: 110, borderWidth: 1, borderColor: "#C8E6C9" },
    text: { flex: 1, paddingRight: 8 },
    title: { fontSize: 12, fontWeight: "700", color: C.dark, marginBottom: 2 },
    sub: { fontSize: 15, fontWeight: "800", color: C.greenDark, marginBottom: 12 },
    btn: { backgroundColor: C.green, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7, alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 4 },
    btnTxt: { color: C.white, fontWeight: "700", fontSize: 12 },
    img: { width: 100, height: 110 },
});

// ─── Bottom Nav ───────────────────────────────────────────────────────────────
const BottomNav: React.FC<{ cartCount: number; onCart: () => void }> = ({ cartCount, onCart }) => {
    const [active, setActive] = useState("home");
    const TABS = [
        { id: "home", icon: "home-outline", label: "Home" },
        { id: "categories", icon: "grid-outline", label: "Categories" },
        { id: "cart", icon: "cart-outline", label: "Cart", badge: cartCount },
        { id: "orders", icon: "receipt-outline", label: "Orders" },
        { id: "profile", icon: "person-outline", label: "Profile" },
    ] as const;

    return (
        <View style={bnS.nav}>
            {TABS.map((t) => {
                const isActive = active === t.id;
                return (
                    <TouchableOpacity
                        key={t.id}
                        style={bnS.tab}
                        onPress={() => { setActive(t.id); if (t.id === "cart") onCart(); }}
                        activeOpacity={0.7}
                    >
                        <View style={{ position: "relative" }}>
                            <Ionicons name={t.icon} size={24} color={isActive ? C.green : C.grey} />
                            {"badge" in t && (t.badge as number) > 0 && (
                                <View style={bnS.badge}>
                                    <Text style={bnS.badgeTxt}>{t.badge}</Text>
                                </View>
                            )}
                        </View>
                        <Text style={[bnS.label, isActive && bnS.labelActive]}>{t.label}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};
const bnS = StyleSheet.create({
    nav: { flexDirection: "row", backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 8, paddingBottom: Platform.OS === "ios" ? 24 : 8, shadowColor: C.shadow, shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 12 },
    tab: { flex: 1, alignItems: "center", gap: 3 },
    label: { fontSize: 10, color: C.grey, fontWeight: "500" },
    labelActive: { color: C.green, fontWeight: "700" },
    badge: { position: "absolute", top: -4, right: -6, backgroundColor: C.red, borderRadius: 8, minWidth: 16, height: 16, justifyContent: "center", alignItems: "center" },
    badgeTxt: { color: C.white, fontSize: 9, fontWeight: "700" },
});

export interface HomeScreenProps {
    isLoggedIn?: boolean;
    phoneNumber?: string;
    onLogout?: () => void;
    onLoginPress?: () => void;
    onNavigateToCart?: () => void;
    hideHeader?: boolean;
    onNavigateToCategories?: () => void;
    onNavigateToProductDetails?: (productId: string) => void;
}

// ─── Home Screen ──────────────────────────────────────────────────────────────
const HomeScreen = ({
    isLoggedIn = false,
    phoneNumber = "",
    onLogout,
    onLoginPress,
    onNavigateToCart,
    hideHeader = false,
    onNavigateToCategories,
    onNavigateToProductDetails,
}: HomeScreenProps) => {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const isDesktop = width >= 1024;

    const hPad = isMobile ? 16 : isTablet ? 24 : 32;
    const gap = isMobile ? 10 : 14;
    const heroH = isMobile ? 220 : isTablet ? 300 : 380;
    const catCols = isMobile ? 4 : isTablet ? 5 : 7;
    const prodCols = isMobile ? 2 : isTablet ? 3 : 6;
    const promoCols = isMobile ? 1 : isTablet ? 2 : 3;

    const catW = (width - hPad * 2 - gap * (catCols - 1)) / catCols;
    const prodW = (width - hPad * 2 - gap * (prodCols - 1)) / prodCols;
    const promoW = (width - hPad * 2 - gap * (promoCols - 1)) / promoCols;

    // ── State ──
    const [city, setCity] = useState("Bangalore, Karnataka");
    const [qtys, setQtys] = useState<Record<string, number>>({});
    const [showLoc, setShowLoc] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showDrawer, setShowDrawer] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const { msg, opacity, show } = useToast();

    const cartCount = Object.values(qtys).reduce((s, v) => s + v, 0);

    const setQty = (id: string, delta: number) =>
        setQtys((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));

    const handleLoginPress = () => {
        if (onLoginPress) {
            onLoginPress();
        } else {
            setShowLogin(true);
        }
    };

    const handleCartPress = () => {
        if (onNavigateToCart) {
            onNavigateToCart();
        } else {
            setShowCart(true);
        }
    };

    const filteredProducts = PRODUCTS.filter((p) => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();

        // Match by name
        if (p.name.toLowerCase().includes(q)) return true;

        // Match by tags (categories, colors, seasons)
        if (p.tags && p.tags.some(tag => tag.toLowerCase().includes(q))) return true;

        return false;
    });

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
            <StatusBar barStyle="dark-content" backgroundColor={C.white} />

            {/* Backdrop click handler to close active dropdowns */}
            {showLoc && (
                <Pressable
                    style={[StyleSheet.absoluteFill, { zIndex: 999, backgroundColor: "transparent" }]}
                    onPress={() => setShowLoc(false)}
                />
            )}

            {/* ── Header ── */}
            {!hideHeader && (isMobile ? (
                <MobileHeader
                    city={city}
                    cartCount={cartCount}
                    onMenu={() => setShowDrawer(true)}
                    showLoc={showLoc}
                    setShowLoc={setShowLoc}
                    onSelectCity={setCity}
                    onCart={handleCartPress}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
            ) : (
                <DesktopHeader
                    city={city}
                    cartCount={cartCount}
                    showLoc={showLoc}
                    setShowLoc={setShowLoc}
                    onSelectCity={setCity}
                    onCart={handleCartPress}
                    onLogin={handleLoginPress}
                    onOffers={() => show("🏷️ Checking latest offers...")}
                    onOrders={() => show("📋 Opening your orders...")}
                    isLoggedIn={isLoggedIn}
                    phoneNumber={phoneNumber}
                    onLogout={onLogout}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
            ))}

            {/* ── Main Content ── */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: hPad, paddingTop: 16, paddingBottom: hideHeader ? 32 : isMobile ? 90 : 40 }}
            >
                {/* Hero */}
                <View style={{ marginBottom: 20 }}>
                    <Hero height={heroH} />
                </View>

                {/* USP row – mobile only */}
                {isMobile && (
                    <View style={{ flexDirection: "row", gap: 10, marginBottom: 24 }}>
                        {USP_ITEMS.map((u, i) => (
                            <View key={i} style={{ flex: 1, alignItems: "center", backgroundColor: C.white, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.border, gap: 6 }}>
                                <MaterialCommunityIcons name={u.icon as any} size={22} color={C.green} />
                                <Text style={{ fontSize: 10, fontWeight: "600", color: C.dark, textAlign: "center" }}>{u.label}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Categories */}
                <View style={{ marginBottom: 28 }}>
                    <SectionHead
                        title="Shop by Categories"
                        onViewAll={() => {
                            if (onNavigateToCategories) {
                                onNavigateToCategories();
                            } else {
                                show("🛒 All categories coming soon!");
                            }
                        }}
                    />
                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
                        {CATEGORIES.map((c) => (
                            <CatCard
                                key={c.id}
                                item={c}
                                w={catW}
                                onPress={() => {
                                    if (onNavigateToCategories) {
                                        onNavigateToCategories();
                                    } else {
                                        show(`🌿 Opening ${c.name}...`);
                                    }
                                }}
                            />
                        ))}
                    </View>
                </View>

                {/* Featured Products */}
                <View style={{ marginBottom: 28 }}>
                    <SectionHead title="Featured Products" onViewAll={() => show("🥦 All products coming soon!")} />
                    {filteredProducts.length === 0 ? (
                        <View style={{ paddingVertical: 40, alignItems: "center", width: "100%", gap: 8 }}>
                            <MaterialCommunityIcons name="magnify-close" size={48} color={C.grey} />
                            <Text style={{ fontSize: 15, color: C.grey, fontWeight: "600" }}>
                                No products found matching "{searchQuery}"
                            </Text>
                        </View>
                    ) : (
                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
                            {filteredProducts.map((p) => (
                                <ProdCard
                                    key={p.id}
                                    item={p}
                                    w={prodW}
                                    qty={qtys[p.id] || 0}
                                    onAdd={() => { setQty(p.id, 1); show(`✅ ${p.name} added to cart!`); }}
                                    onInc={() => setQty(p.id, 1)}
                                    onDec={() => setQty(p.id, -1)}
                                    onWishlist={() => show(`❤️ Wishlist updated!`)}
                                    onPress={() => {
                                        if (onNavigateToProductDetails) {
                                            onNavigateToProductDetails(p.id);
                                        } else {
                                            show(`🔍 Opening details for ${p.name}...`);
                                        }
                                    }}
                                />
                            ))}
                        </View>
                    )}
                </View>

                {/* Promo Banners */}
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap, marginBottom: 8 }}>
                    {PROMOS.slice(0, promoCols).map((b) => (
                        <PromoBanner
                            key={b.id}
                            item={b}
                            w={promoW}
                            onShop={() => {
                                if (onNavigateToCategories) {
                                    onNavigateToCategories();
                                } else {
                                    show(`🛒 ${b.sub} deals loading...`);
                                }
                            }}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* ── Bottom Nav (mobile) ── */}
            {!hideHeader && isMobile && (
                <BottomNav cartCount={cartCount} onCart={handleCartPress} />
            )}

            {/* ── Modals & Toast ── */}
            <CartModal
                visible={showCart}
                items={PRODUCTS}
                qtys={qtys}
                onClose={() => setShowCart(false)}
                onCheckout={() => { setShowCart(false); show("🎉 Order placed successfully!"); }}
            />
            <LoginModal visible={showLogin} onClose={() => setShowLogin(false)} />
            <Drawer
                visible={showDrawer}
                onClose={() => setShowDrawer(false)}
                onLogin={() => { setShowDrawer(false); handleLoginPress(); }}
                isLoggedIn={isLoggedIn}
                phoneNumber={phoneNumber}
                onLogout={onLogout}
            />
            <Toast msg={msg} opacity={opacity} />
        </SafeAreaView>
    );
};

export default HomeScreen;