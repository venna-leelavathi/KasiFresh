import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Modal,
  useWindowDimensions,
  Platform,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Import real screen components
import HomeScreen from "./homepage";
import ProductDetailsScreen from "./Productdetails";
import Cart from "./cart";
import MyOrders from "./myorders"; // default ProfileScreen (My Orders)
import Profile from "./profile"; // default Profile
import HelpSupport from "./helpsupport"; // default Cart (Help & Support)
import AddressScreen from "./addressscreen";
import CategoriesScreen from "./categories";
import FaqsScreen from "./faqs";
import OrderConfirmationScreen from "./orderconfirmation";

export type Page =
  | "home"
  | "categories"
  | "productdetails"
  | "cart"
  | "orderconfirmation"
  | "orders"
  | "account"
  | "addresses"
  | "payment"
  | "offers"
  | "help"
  | "faqs";

// ─── SVG / Vector Icon Component (Unified mapping to Ionicons) ────────────────────────────────────
const Icon = ({ name, size = 20, color = "#555" }: { name: string; size?: number; color?: string }) => {
  const mapping: Record<string, keyof typeof Ionicons.glyphMap> = {
    home: "home-outline",
    "home-fill": "home",
    grid: "grid-outline",
    "grid-fill": "grid",
    person: "person-outline",
    "person-fill": "person",
    list: "list-outline",
    "list-fill": "list",
    "list-check": "list-circle-outline",
    "geo-alt": "location-outline",
    "geo-alt-fill": "location",
    location: "location-outline",
    "credit-card": "card-outline",
    tag: "pricetag-outline",
    "tag-fill": "pricetag",
    "question-circle": "help-circle-outline",
    "box-arrow-right": "log-out-outline",
    search: "search-outline",
    gift: "gift-outline",
    cart3: "cart-outline",
    bag: "bag-handle-outline",
    "chevron-down": "chevron-down",
    "clipboard-check": "checkbox-outline",
    "headset": "headset-outline",
  };

  const ioniconName = mapping[name] || "help-circle-outline";
  return <Ionicons name={ioniconName} size={size} color={color} />;
};

const DELIVERY_ADDRESSES = ["Home – Kavuri Hills", "Work – Hitech City", "Parents – Begumpet"];

const SIDEBAR_CATEGORIES = [
  { id: "1", name: "Fresh Vegetables" },
  { id: "2", name: "Leafy Vegetables" },
  { id: "3", name: "Fresh Fruits" },
  { id: "4", name: "Pooja Flowers" },
  { id: "5", name: "Fresh Herbs" },
  { id: "6", name: "Organic Products" },
  { id: "7", name: "Seasonal Specials" },
];

const NAV_ITEMS = [
  { key: "home" as Page, label: "Home Page", icon: "home", iconColor: "#2E7D32" },
  { key: "categories" as Page, label: "Shop Categories", icon: "grid", iconColor: "#E65100" },
  { key: "account" as Page, label: "My Profile", icon: "person", iconColor: "#757575" },
  { key: "orders" as Page, label: "My Orders", icon: "list-check", iconColor: "#2E7D32" },
  { key: "addresses" as Page, label: "Saved Addresses", icon: "geo-alt", iconColor: "#1565C0" },
  { key: "offers" as Page, label: "Offers & Coupons", icon: "tag", iconColor: "#E65100" },
  { key: "help" as Page, label: "Help & Support", icon: "question-circle", iconColor: "#0288d1" },
];

const GREEN = "#2e7d32";
const GREEN_LIGHT = "#f1f8e9";
const BORDER = "#e8e8e8";

// ─── Local Subpage Components (For views that don't have dedicated files) ─────────
const PaymentPage = () => (
  <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingVertical: 10 }}>
    <Text style={styles.pageTitle}>Payment Methods</Text>
    <View style={styles.card}>
      <Text style={{ fontSize: 16, fontWeight: "700", color: "#2E7D32", marginBottom: 12 }}>Saved Cards</Text>
      <Text style={{ fontSize: 13, color: "#666", lineHeight: 20 }}>
        No saved cards found. You can easily add and save cards securely during the checkout process.
      </Text>
    </View>
  </ScrollView>
);

const OffersPage = () => (
  <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingVertical: 10 }}>
    <Text style={styles.pageTitle}>Offers & Coupons</Text>
    {[
      { code: "FRESH20", desc: "20% off on your first order", valid: "Valid till May 31", bg: "#fff8e1", bc: "#ffd54f", tc: "#f57f17" },
      { code: "VEGGIE10", desc: "₹10 off on vegetables above ₹100", valid: "Valid till Apr 30", bg: "#e8f5e9", bc: "#a5d6a7", tc: "#2e7d32" },
      { code: "SAVE50", desc: "Flat ₹50 off on orders above ₹300", valid: "Valid till Jun 15", bg: "#e3f2fd", bc: "#90caf9", tc: "#1565c0" },
    ].map((o) => (
      <View key={o.code} style={[styles.couponCard, { backgroundColor: o.bg, borderColor: o.bc }]}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: "700", color: o.tc }}>{o.code}</Text>
          <Text style={{ fontSize: 13, color: "#444", marginTop: 4 }}>{o.desc}</Text>
          <Text style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{o.valid}</Text>
        </View>
      </View>
    ))}
  </ScrollView>
);

// ─── Main Shell Component ───────────────────────────────────────────────────────────
export default function FreshCartLayout({
  activePage = "home",
  onNavigate,
  onLogout,
}: {
  activePage?: Page;
  onNavigate?: (page: Page, path: string) => void;
  onLogout?: () => void;
}) {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 768;

  const [cartCount, setCartCount] = useState(3);
  const [selectedLocation, setSelectedLocation] = useState(DELIVERY_ADDRESSES[0]);

  const [locationDropdownVisible, setLocationDropdownVisible] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const [selectedSidebarCategoryId, setSelectedSidebarCategoryId] = useState<string>("1");

  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    setLocationDropdownVisible(false);

    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            const addr = data?.address || {};
            const area =
              addr.suburb ||
              addr.neighbourhood ||
              addr.road ||
              addr.town ||
              addr.village ||
              addr.city ||
              'Current Location';
            const city = addr.city || addr.state_district || addr.state || '';
            const label = city && city !== area ? `${area}, ${city}` : area;
            setSelectedLocation(label);
          } catch {
            setSelectedLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          } finally {
            setIsDetectingLocation(false);
          }
        },
        (error) => {
          setIsDetectingLocation(false);
          window.alert(
            error.message ||
              'Unable to detect current GPS location. Please allow location permission in your browser.'
          );
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setIsDetectingLocation(false);
      alert('GPS location is not available on this device.');
    }
  };

  const HEADER_TABS: { key: Page; label: string; icon: string }[] = [
    { key: "offers", label: "Offers", icon: "gift" },
    { key: "orders", label: "Orders", icon: "list" },
    { key: "account", label: "Profile", icon: "person" },
    { key: "cart", label: "Cart", icon: "cart3" },
  ];

  const handleNavigate = (page: Page) => {
    if (onNavigate) {
      const routeMap: Record<Page, string> = {
        home: "/",
        categories: "/categories",
        productdetails: "/productdetails",
        cart: "/cart",
        orderconfirmation: "/orderconfirmation",
        orders: "/orders",
        account: "/profile",
        addresses: "/address",
        payment: "/payment",
        offers: "/offers",
        help: "/helpsupport",
        faqs: "/faqs",
      };
      onNavigate(page, routeMap[page]);
    }
  };

  const renderPage = () => {
    if (searchText.length > 2) {
      return (
        <View style={{ flex: 1, padding: isMobile ? 16 : 28 }}>
          <Text style={styles.pageTitle}>Search Results</Text>
          <Text style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>
            Showing results for "{searchText}"
          </Text>
          {["🍅 Potatoes", "🥬 Curry Leaves", "🧅 Onions"].map((item) => (
            <View key={item} style={[styles.card, styles.rowBetween, { marginBottom: 10 }]}>
              <Text style={{ fontSize: 13, fontWeight: "600" }}>{item}</Text>
              <TouchableOpacity style={styles.btnGreen} onPress={() => setCartCount((c) => c + 1)}>
                <Text style={styles.btnGreenTxt}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      );
    }

    switch (activePage) {
      case "home":
        return (
          <HomeScreen
            isLoggedIn={true}
            onLogout={onLogout}
            onNavigateToCart={() => handleNavigate("cart")}
            onLoginPress={onLogout}
            hideHeader={true}
            onNavigateToCategories={() => handleNavigate("categories")}
            onNavigateToProductDetails={() => handleNavigate("productdetails")}
          />
        );
      case "categories":
        return (
          <CategoriesScreen
            hideHeader={true}
            initialCategoryId={selectedSidebarCategoryId}
            onChangeCategory={(catId) => {
              setSelectedSidebarCategoryId(catId);
            }}
            onBack={() => handleNavigate("home")}
            onSelectCategory={(catName) => {
              alert(`Navigating to category: ${catName}`);
              handleNavigate("home");
            }}
            onAddToCart={(prodName) => {
              setCartCount((c) => c + 1);
              alert(`${prodName} added to cart!`);
            }}
            onBuyNow={(prodName) => {
              setCartCount((c) => c + 1);
              handleNavigate("orderconfirmation");
            }}
          />
        );
      case "productdetails":
        return (
          <ProductDetailsScreen
            onCheckout={() => handleNavigate("orderconfirmation")}
          />
        );
      case "cart":
        return (
          <Cart
            onNavigateToHome={() => handleNavigate("home")}
            onNavigateToLogin={onLogout}
            onBuyNow={() => {
              setCartCount((c) => c + 1);
              handleNavigate("orderconfirmation");
            }}
          />
        );
      case "orderconfirmation":
        return (
          <OrderConfirmationScreen
            onNavigate={(screen) => handleNavigate(screen)}
          />
        );
      case "orders":
        return (
          <MyOrders
            hideHeader={true}
            onTrackOrder={() => handleNavigate("orderconfirmation")}
            onNavigate={(screen) => handleNavigate(screen === "helpsupport" ? "help" : screen as Page)}
          />
        );
      case "account":
        return (
          <Profile
            hideHeader={true}
            onNavigate={(screen) => handleNavigate(screen === "helpsupport" ? "help" : screen as Page)}
          />
        );
      case "addresses":
        return <AddressScreen onBack={() => handleNavigate("account")} />;
      case "payment":
        return <PaymentPage />;
      case "offers":
        return <OffersPage />;
      case "help":
        return (
          <HelpSupport
            hideHeader={true}
            onNavigate={(screen) => handleNavigate(screen as Page)}
          />
        );
      case "faqs":
        return <FaqsScreen onBack={() => handleNavigate("help")} />;
      default:
        return (
          <HomeScreen
            isLoggedIn={true}
            onLogout={onLogout}
            onNavigateToCart={() => handleNavigate("cart")}
            hideHeader={true}
            onNavigateToCategories={() => handleNavigate("categories")}
            onNavigateToProductDetails={() => handleNavigate("productdetails")}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.app}>
      {/* ── HEADER (Desktop/Tablet Only) ── */}
      {!isMobile && (
        <View style={styles.header}>
          <TouchableOpacity style={styles.logoArea} onPress={() => handleNavigate("home")}>
            <View style={styles.logoBadge}><Icon name="bag" size={22} color="#fff" /></View>
            <Text style={styles.logoText}>
              <Text style={{ color: GREEN }}>Kasi</Text>
              <Text style={{ color: "#E65100" }}>Fresh</Text>
            </Text>
          </TouchableOpacity>

          {locationDropdownVisible && (
            <TouchableOpacity
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: width,
                height: height,
                backgroundColor: "transparent",
                zIndex: 45,
              }}
              activeOpacity={1}
              onPress={() => setLocationDropdownVisible(false)}
            />
          )}

          <View style={{ position: "relative", zIndex: 50 }}>
            <TouchableOpacity
              style={styles.deliveryBtn}
              onPress={() => setLocationDropdownVisible(!locationDropdownVisible)}
            >
              <Text style={styles.deliveryLabel}>Deliver to</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                <Icon name="geo-alt" size={13} color={GREEN} />
                <Text style={styles.deliveryAddr}>
                  {isDetectingLocation ? "Detecting..." : selectedLocation}
                </Text>
                <Icon name="chevron-down" size={13} color={GREEN} />
              </View>
            </TouchableOpacity>

            {locationDropdownVisible && (
              <View style={styles.locationDropdown}>
                <TouchableOpacity
                  style={styles.detectLocationOption}
                  onPress={handleDetectLocation}
                >
                  <View style={styles.detectIconCircle}>
                    <Ionicons name="locate" size={18} color="#FF4F5A" />
                  </View>
                  <View style={{ marginLeft: 8, flex: 1 }}>
                    <Text style={styles.detectLocationText}>Detect current location</Text>
                    <Text style={styles.detectLocationSubtext}>Using GPS</Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.dropdownDivider} />

                <Text style={styles.savedAddressesTitle}>Saved Addresses</Text>
                {DELIVERY_ADDRESSES.map((addr) => {
                  const isActive = selectedLocation === addr;
                  let iconName: keyof typeof Ionicons.glyphMap = "location-outline";
                  if (addr.toLowerCase().includes("home")) {
                    iconName = "home-outline";
                  } else if (addr.toLowerCase().includes("work")) {
                    iconName = "briefcase-outline";
                  } else if (addr.toLowerCase().includes("parents")) {
                    iconName = "people-outline";
                  }

                  return (
                    <TouchableOpacity
                      key={addr}
                      style={[
                        styles.addressOption,
                        isActive && styles.activeAddressOption,
                      ]}
                      onPress={() => {
                        setSelectedLocation(addr);
                        setLocationDropdownVisible(false);
                      }}
                    >
                      <Ionicons
                        name={iconName}
                        size={16}
                        color={isActive ? GREEN : "#666"}
                      />
                      <Text
                        style={[
                          styles.addressOptionText,
                          isActive && styles.activeAddressOptionText,
                        ]}
                        numberOfLines={1}
                      >
                        {addr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>

          <View style={styles.searchBar}>
            <Icon name="search" size={16} color="#9ca3af" />
            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search for vegetables, fruits, groceries..."
              placeholderTextColor="#9ca3af"
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText("")}>
                <Text style={{ color: "#9ca3af", fontSize: 16, paddingHorizontal: 4 }}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.headerActions}>
            {HEADER_TABS.map((tab) => {
              const isActive = activePage === tab.key;
              return (
                <TouchableOpacity
                  key={tab.key}
                  style={[styles.hBtn, isActive && styles.hBtnActive]}
                  onPress={() => {
                    handleNavigate(tab.key);
                    setSearchText("");
                  }}
                >
                  {tab.key === "cart" ? (
                    <View style={{ position: "relative" }}>
                      <Icon name={tab.icon} size={22} color={isActive ? GREEN : "#555"} />
                      <View style={styles.cartBadge}>
                        <Text style={styles.cartBadgeTxt}>{cartCount}</Text>
                      </View>
                    </View>
                  ) : (
                    <Icon name={tab.icon} size={22} color={isActive ? GREEN : "#555"} />
                  )}
                  <Text style={[styles.hBtnLabel, isActive && styles.hBtnLabelActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* ── BODY ── */}
      <View style={styles.body}>
        {/* SIDEBAR (Desktop/Tablet Only) */}
        {!isMobile && (
          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {NAV_ITEMS.map((item) => {
                const isCategories = item.key === "categories";
                const isActive = activePage === item.key && searchText.length <= 2;

                if (isCategories) {
                  return (
                    <View key={item.key}>
                      <TouchableOpacity
                        style={[styles.navItem, isActive && styles.navItemActive]}
                        onPress={() => {
                          setCategoriesExpanded(!categoriesExpanded);
                          handleNavigate("categories");
                          setSearchText("");
                        }}
                      >
                        <View style={{ flexDirection: "row", alignItems: "center", flex: 1, gap: 12 }}>
                          <Icon name={item.icon} size={17} color={isActive ? GREEN : item.iconColor} />
                          <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                            {item.label}
                          </Text>
                        </View>
                        <Ionicons
                          name={categoriesExpanded ? "chevron-down" : "chevron-forward"}
                          size={14}
                          color={isActive ? GREEN : "#888"}
                        />
                      </TouchableOpacity>

                      {categoriesExpanded && (
                        <View style={styles.submenuContainer}>
                          {SIDEBAR_CATEGORIES.map((cat) => {
                            const isCatActive = activePage === "categories" && selectedSidebarCategoryId === cat.id;
                            return (
                              <TouchableOpacity
                                key={cat.id}
                                style={[
                                  styles.submenuItem,
                                  isCatActive && styles.submenuItemActive,
                                ]}
                                onPress={() => {
                                  setSelectedSidebarCategoryId(cat.id);
                                  handleNavigate("categories");
                                  setSearchText("");
                                }}
                              >
                                <View style={[styles.submenuDot, isCatActive && styles.submenuDotActive]} />
                                <Text
                                  style={[
                                    styles.submenuLabel,
                                    isCatActive && styles.submenuLabelActive,
                                  ]}
                                  numberOfLines={1}
                                >
                                  {cat.name}
                                </Text>
                              </TouchableOpacity>
                            );
                          })}
                        </View>
                      )}
                    </View>
                  );
                }

                return (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.navItem, isActive && styles.navItemActive]}
                    onPress={() => {
                      handleNavigate(item.key);
                      setSearchText("");
                      setCategoriesExpanded(false);
                    }}
                  >
                    <Icon name={item.icon} size={17} color={isActive ? GREEN : item.iconColor} />
                    <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <View style={styles.navDivider} />
              <TouchableOpacity style={styles.navItem} onPress={() => setLogoutVisible(true)}>
                <Icon name="box-arrow-right" size={17} color="#c62828" />
                <Text style={[styles.navLabel, { color: "#c62828" }]}>Logout</Text>
              </TouchableOpacity>
              <View style={styles.promoBanner}>
                <Text style={styles.promoTitle}>Farm Fresh{"\n"}Delivered to{"\n"}your Home</Text>
                <Text style={{ fontSize: 30, letterSpacing: 4, textAlign: "center", marginTop: 10 }}>🌿🍅🍊</Text>
              </View>
            </ScrollView>
          </View>
        )}

        {/* CONTENT PANEL */}
        <View style={styles.contentContainer}>{renderPage()}</View>
      </View>

      {/* ── MOBILE BOTTOM NAVIGATION BAR (Mobile Only) ── */}
      {isMobile && (
        <View style={styles.mobileBottomNav}>
          {[
            { key: "home" as Page, label: "Home", icon: "home" },
            { key: "categories" as Page, label: "Categories", icon: "grid" },
            { key: "cart" as Page, label: "Cart", icon: "cart3", badge: true },
            { key: "orders" as Page, label: "Orders", icon: "list-check" },
            { key: "account" as Page, label: "Profile", icon: "person" },
          ].map((item) => {
            const isActive = activePage === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={styles.mobileTab}
                onPress={() => handleNavigate(item.key)}
                activeOpacity={0.7}
              >
                <View style={{ position: "relative" }}>
                  <Icon name={item.icon} size={22} color={isActive ? GREEN : "#666"} />
                  {item.badge && cartCount > 0 && (
                    <View style={styles.cartBadge}>
                      <Text style={styles.cartBadgeTxt}>{cartCount}</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.mobileTabLabel, isActive && styles.mobileTabLabelActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* LOGOUT MODAL */}
      <Modal visible={logoutVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalBody}>Are you sure you want to log out of KasiFresh?</Text>
            <View style={{ flexDirection: "row", gap: 10, justifyContent: "center" }}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => setLogoutVisible(false)}>
                <Text style={{ fontSize: 13, fontWeight: "600", color: "#444" }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnLogout}
                onPress={() => {
                  setLogoutVisible(false);
                  onLogout?.();
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: "600", color: "#fff" }}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: "#F8FDF5",
  },
  header: {
    height: 68,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 14,
    /* @ts-ignore */
    position: "sticky" as any,
    top: 0,
    zIndex: 50,
    boxShadow: "0 1px 3px rgba(0,0,0,.06)" as any,
  },
  logoArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  deliveryBtn: {
    flexDirection: "column",
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  deliveryLabel: {
    fontSize: 10,
    color: "#9ca3af",
    marginBottom: 2,
  },
  deliveryAddr: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
  },
  locationDropdown: {
    position: "absolute",
    top: 50,
    left: 0,
    width: 280,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 12,
    paddingHorizontal: 8,
    /* @ts-ignore */
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)" as any,
    elevation: 5,
    zIndex: 100,
  },
  detectLocationOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  detectIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFF0F0",
    alignItems: "center",
    justifyContent: "center",
  },
  detectLocationText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF4F5A",
  },
  detectLocationSubtext: {
    fontSize: 11,
    color: "#828282",
    marginTop: 1,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  savedAddressesTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#828282",
    paddingHorizontal: 12,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  addressOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 10,
  },
  activeAddressOption: {
    backgroundColor: GREEN_LIGHT,
  },
  addressOptionText: {
    fontSize: 13,
    color: "#333",
    flex: 1,
  },
  activeAddressOptionText: {
    fontWeight: "600",
    color: GREEN,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4f5f7",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 38,
    gap: 8,
    borderWidth: 1,
    borderColor: BORDER,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#333",
    outlineStyle: "none",
    borderWidth: 0,
    backgroundColor: "transparent",
  } as any,
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  hBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    minWidth: 52,
    borderRadius: 8,
  },
  hBtnActive: {
    borderBottomWidth: 2,
    borderBottomColor: GREEN,
    borderRadius: 0,
  },
  hBtnLabel: {
    fontSize: 10,
    color: "#555",
    marginTop: 2,
    fontWeight: "500",
  },
  hBtnLabelActive: {
    color: GREEN,
    fontWeight: "700",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -7,
    backgroundColor: GREEN,
    borderRadius: 10,
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  cartBadgeTxt: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
  },
  body: {
    flex: 1,
    flexDirection: "row",
  },
  sidebar: {
    width: 220,
    backgroundColor: "#fff",
    borderRightWidth: 1,
    borderRightColor: BORDER,
    /* @ts-ignore */
    minHeight: "calc(100vh - 68px)" as any,
    paddingTop: 8,
    paddingBottom: 16,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 18,
    gap: 12,
    borderLeftWidth: 3,
    borderLeftColor: "transparent",
  },
  navItemActive: {
    backgroundColor: GREEN_LIGHT,
    borderLeftColor: GREEN,
  },
  navLabel: {
    fontSize: 13.5,
    color: "#444",
    fontWeight: "500",
  },
  navLabelActive: {
    color: GREEN,
    fontWeight: "700",
  },
  navDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 6,
  },
  promoBanner: {
    margin: 12,
    marginTop: 20,
    backgroundColor: GREEN_LIGHT,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#c8e6c9",
  },
  promoTitle: {
    fontSize: 12.5,
    fontWeight: "700",
    color: GREEN,
    lineHeight: 20,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: "#F8FDF5",
  },
  /* Mobile Bottom Navigation */
  mobileBottomNav: {
    flexDirection: "row",
    height: 60,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: BORDER,
    paddingBottom: Platform.OS === "ios" ? 12 : 4,
    paddingTop: 4,
  },
  mobileTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileTabLabel: {
    fontSize: 10,
    color: "#666666",
    fontWeight: "500",
    marginTop: 2,
  },
  mobileTabLabelActive: {
    color: GREEN,
    fontWeight: "700",
  },
  /* Placeholder & styles */
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 20,
  },
  couponCard: {
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  btnGreen: {
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  btnGreenTxt: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 28,
    width: 320,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#c62828",
    marginBottom: 8,
    textAlign: "center",
  },
  modalBody: {
    fontSize: 13,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },
  btnCancel: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  btnLogout: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 8,
    backgroundColor: "#c62828",
  },
  submenuContainer: {
    paddingLeft: 36,
    paddingVertical: 4,
    backgroundColor: "#F9FBF8",
  },
  submenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingRight: 16,
    gap: 8,
  },
  submenuItemActive: {
    backgroundColor: GREEN_LIGHT,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  submenuDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#bbb",
  },
  submenuDotActive: {
    backgroundColor: GREEN,
  },
  submenuLabel: {
    fontSize: 12.5,
    color: "#666",
    fontWeight: "500",
  },
  submenuLabelActive: {
    color: GREEN,
    fontWeight: "700",
  },
});