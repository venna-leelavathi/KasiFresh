import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  useWindowDimensions,
  StatusBar,
  SafeAreaView,
  Platform,
  Modal,
} from 'react-native';

// ─── Types ───────────────────────────────────────────────────────────────────
interface Order {
  id: string;
  number: string;
  status: 'Pending' | 'Delivered';
  items: string;
  amount: number;
  date: string;
  delivery?: string;
  rating?: number;
  image: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ORDERS: Order[] = [
  {
    id: '1',
    number: '#12345',
    status: 'Pending',
    items: 'Fresh Curry Leaves, Tomatoes, Onion, +3 Items',
    amount: 78,
    date: 'Apr 25, 11:00 AM',
    delivery: '11:45 AM – 12:00 PM',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80',
  },
  {
    id: '2',
    number: '#12344',
    status: 'Delivered',
    items: 'Fresh Curry Leaves, Tomatoes, Onion, +3 Items',
    amount: 165,
    date: 'Apr 24, 10:20 AM',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80',
  },
  {
    id: '3',
    number: '#12343',
    status: 'Delivered',
    items: 'Fresh Curry Leaves, Tomatoes, Onion, +3 Items',
    amount: 199,
    date: 'Apr 23, 5:20 PM',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80',
  },
];

// ─── Bootstrap Icon SVGs as Unicode / emoji substitutes via Text ──────────────
// We use Unicode symbols that closely match Bootstrap Icons
const Icon = ({ name, size = 16, color = '#333' }: { name: string; size?: number; color?: string }) => {
  const icons: Record<string, string> = {
    'arrow-left': '←',
    'cart3': '🛒',
    'house': '⌂',
    'grid': '⊞',
    'bag-check': '✓',
    'person': '👤',
    'calendar': '📅',
    'clock': '🕐',
    'chevron-right': '›',
    'star-fill': '★',
    'star': '☆',
    'headset': '🎧',
    'chat': '💬',
    'truck': '🚚',
    'check-circle': '✅',
    'tag': '🏷',
    'geo-alt': '📍',
    'credit-card': '💳',
    'gift': '🎁',
    'question-circle': '❓',
    'box-arrow-right': '↪',
    'receipt': '🧾',
  };
  return (
    <Text style={{ fontSize: size, color, lineHeight: size * 1.3 }}>
      {icons[name] ?? '•'}
    </Text>
  );
};

// ─── Star Rating ──────────────────────────────────────────────────────────────
const StarRating = ({ rating, max = 5, size = 14 }: { rating: number; max?: number; size?: number }) => (
  <View style={{ flexDirection: 'row', gap: 2 }}>
    {Array.from({ length: max }, (_, i) => (
      <Text key={i} style={{ fontSize: size, color: '#F5A623' }}>
        {i < rating ? '★' : '☆'}
      </Text>
    ))}
  </View>
);

// ─── Badge ────────────────────────────────────────────────────────────────────
const Badge = ({ status }: { status: 'Pending' | 'Delivered' }) => (
  <View
    style={[
      styles.badge,
      { backgroundColor: status === 'Pending' ? '#FFF7E6' : '#E8F5E9' },
    ]}
  >
    <Text
      style={[
        styles.badgeText,
        { color: status === 'Pending' ? '#E67E00' : '#2E7D32' },
      ]}
    >
      {status}
    </Text>
  </View>
);

// ─── Breakpoints ──────────────────────────────────────────────────────────────
const getBreakpoint = (width: number) => {
  if (width < 480) return 'mobile';
  if (width < 768) return 'tablet-sm';
  if (width < 1024) return 'tablet';
  if (width < 1280) return 'laptop';
  return 'desktop';
};

// ─── Order Card ───────────────────────────────────────────────────────────────
const OrderCard = ({
  order,
  breakpoint,
  onTrackOrder,
  onViewDetails,
}: {
  order: Order;
  breakpoint: string;
  onTrackOrder?: () => void;
  onViewDetails?: () => void;
}) => {
  const isDesktop = ['laptop', 'desktop'].includes(breakpoint);
  const isTablet = breakpoint === 'tablet' || breakpoint === 'tablet-sm';
  const imageSize = isDesktop ? 100 : isTablet ? 88 : 76;

  return (
    <View style={[styles.card, isDesktop && styles.cardDesktop]}>
      <Image
        source={{ uri: order.image }}
        style={[styles.orderImage, { width: imageSize, height: imageSize }]}
        resizeMode="cover"
      />
      <View style={styles.cardBody}>
        {/* Top row */}
        <View style={styles.cardTopRow}>
          <View style={styles.cardTitleRow}>
            <Text style={[styles.orderNumber, isDesktop && { fontSize: 17 }]}>
              Order {order.number}
            </Text>
            <Badge status={order.status} />
          </View>
          <Text style={[styles.orderAmount, isDesktop && { fontSize: 18 }]}>
            ₹{order.amount}
          </Text>
        </View>

        {/* Items */}
        <Text style={styles.orderItems} numberOfLines={2}>
          {order.items}
        </Text>

        {/* Date / Delivery */}
        <View style={styles.metaRow}>
          <Icon name="calendar" size={12} color="#888" />
          <Text style={styles.metaText}>
            {order.status === 'Pending' ? `Placed on ${order.date}` : `Delivered on ${order.date}`}
          </Text>
          {order.delivery && (
            <>
              <Text style={styles.metaDivider}>|</Text>
              <Icon name="clock" size={12} color="#888" />
              <Text style={styles.metaText}>{order.delivery}</Text>
            </>
          )}
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          {order.status === 'Pending' ? (
            <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.82} onPress={onTrackOrder}>
              <Icon name="truck" size={13} color="#fff" />
              <Text style={styles.btnPrimaryText}>Track Order</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.deliveredActions}>
              <TouchableOpacity style={styles.btnOutline} activeOpacity={0.82} onPress={onViewDetails}>
                <Icon name="receipt" size={13} color="#2E7D32" />
                <Text style={styles.btnOutlineText}>View Details</Text>
              </TouchableOpacity>
              {order.rating !== undefined && (
                <View style={styles.ratingBlock}>
                  <Text style={styles.rateLabel}>Rate Order</Text>
                  <StarRating rating={order.rating} size={isDesktop ? 16 : 14} />
                </View>
              )}
            </View>
          )}
          <TouchableOpacity style={styles.chevronBtn} activeOpacity={0.7} onPress={onViewDetails}>
            <Icon name="chevron-right" size={20} color="#555" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// ─── Bottom Nav Bar (mobile / small tablet) ───────────────────────────────────
const BottomNav = () => (
  <View style={styles.bottomNav}>
    {[
      { icon: 'house', label: 'Home' },
      { icon: 'grid', label: 'Categories' },
      { icon: 'cart3', label: 'Cart', badge: 3 },
      { icon: 'bag-check', label: 'Orders', active: true },
      { icon: 'person', label: 'Profile' },
    ].map((item) => (
      <TouchableOpacity key={item.label} style={styles.navItem} activeOpacity={0.75}>
        <View style={styles.navIconWrap}>
          {item.icon === 'cart3' ? (
            <>
              <Icon name={item.icon} size={22} color={item.active ? '#2E7D32' : '#666'} />
              <View style={styles.navBadge}>
                <Text style={styles.navBadgeText}>{item.badge}</Text>
              </View>
            </>
          ) : (
            <Icon name={item.icon} size={22} color={item.active ? '#2E7D32' : '#666'} />
          )}
        </View>
        <Text style={[styles.navLabel, item.active && { color: '#2E7D32', fontWeight: '600' }]}>
          {item.label}
        </Text>
        {item.active && <View style={styles.navActiveLine} />}
      </TouchableOpacity>
    ))}
  </View>
);

// ─── Top Bar for desktop/laptop (no sidebar) ──────────────────────────────────
const TopBar = ({ cartCount = 3 }: { cartCount?: number }) => (
  <View style={styles.topBar}>
    <View style={styles.topBarLeft}>
      <Text style={styles.topBarLogo}>🛒</Text>
      <Text style={styles.topBarBrand}>FreshCart</Text>
    </View>
    <View style={styles.topBarRight}>
      {[
        { icon: 'tag', label: 'Offers' },
        { icon: 'bag-check', label: 'Orders', active: true },
        { icon: 'person', label: 'Profile' },
      ].map((item) => (
        <TouchableOpacity key={item.label} style={styles.topBarItem} activeOpacity={0.8}>
          <Icon name={item.icon} size={18} color={item.active ? '#2E7D32' : '#555'} />
          <Text style={[styles.topBarItemLabel, item.active && { color: '#2E7D32' }]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.topBarItem} activeOpacity={0.8}>
        <View style={styles.navIconWrap}>
          <Icon name="cart3" size={18} color="#555" />
          <View style={styles.navBadge}>
            <Text style={styles.navBadgeText}>{cartCount}</Text>
          </View>
        </View>
        <Text style={styles.topBarItemLabel}>Cart</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─── Help Banner ──────────────────────────────────────────────────────────────
const HelpBanner = ({ onPressHelp }: { onPressHelp?: () => void }) => (
  <View style={styles.helpBanner}>
    <Icon name="gift" size={28} color="#2E7D32" />
    <View style={{ flex: 1 }}>
      <Text style={styles.helpTitle}>Need help with your order?</Text>
      <Text style={styles.helpSub}>
        Chat with us or visit{' '}
        <Text style={{ color: '#2E7D32', fontWeight: '600' }} onPress={onPressHelp}>Help Center</Text>
      </Text>
    </View>
    <Icon name="headset" size={26} color="#2E7D32" />
  </View>
);

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function ProfileScreen({
  hideHeader = false,
  onTrackOrder,
  onNavigate,
}: {
  hideHeader?: boolean;
  onTrackOrder?: () => void;
  onNavigate?: (screen: string) => void;
}) {
  const { width, height } = useWindowDimensions();
  const breakpoint = getBreakpoint(width);
  const isDesktopOrLaptop = ['laptop', 'desktop'].includes(breakpoint);
  const isMobileOrTabletSm = ['mobile', 'tablet-sm'].includes(breakpoint);

  const [activeTab, setActiveTab] = useState<'Pending' | 'Delivered'>('Pending');
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const pendingOrders = ORDERS.filter((o) => o.status === 'Pending');
  const deliveredOrders = ORDERS.filter((o) => o.status === 'Delivered');

  // Responsive content width
  const contentMaxWidth =
    breakpoint === 'desktop'
      ? 900
      : breakpoint === 'laptop'
      ? 780
      : breakpoint === 'tablet'
      ? 640
      : '100%';

  const contentPaddingH =
    breakpoint === 'desktop' || breakpoint === 'laptop'
      ? 32
      : breakpoint === 'tablet'
      ? 24
      : 16;

  const handleOpenDetails = (order: Order) => {
    setSelectedOrder(order);
    setDetailsModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Top Bar for desktop/laptop only */}
      {!hideHeader && isDesktopOrLaptop && <TopBar />}

      {/* Page Header Row (back button + title + cart) */}
      <View
        style={[
          styles.pageHeader,
          { paddingHorizontal: contentPaddingH },
          isDesktopOrLaptop && styles.pageHeaderDesktop,
        ]}
      >
        {!hideHeader && !isDesktopOrLaptop && (
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.75} onPress={() => onNavigate?.('home')}>
            <Icon name="arrow-left" size={20} color="#222" />
          </TouchableOpacity>
        )}
        <Text style={[styles.pageTitle, isDesktopOrLaptop && { fontSize: 26 }]}>
          My Orders
        </Text>
        {!hideHeader && !isDesktopOrLaptop && (
          <TouchableOpacity style={styles.cartBtn} activeOpacity={0.8} onPress={() => onNavigate?.('cart')}>
            <Icon name="cart3" size={22} color="#222" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Tab Toggle */}
      <View
        style={[
          styles.tabWrap,
          { paddingHorizontal: contentPaddingH },
          isDesktopOrLaptop && { alignSelf: 'center', width: contentMaxWidth },
        ]}
      >
        {(['Pending', 'Delivered'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: contentPaddingH,
            paddingBottom: hideHeader ? 32 : isMobileOrTabletSm ? 90 : 32,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            isDesktopOrLaptop && {
              alignSelf: 'center',
              width: contentMaxWidth,
            },
          ]}
        >
          {/* Pending Section */}
          {(activeTab === 'Pending' || isDesktopOrLaptop) && pendingOrders.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pending Orders</Text>
              {pendingOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  breakpoint={breakpoint}
                  onTrackOrder={onTrackOrder}
                  onViewDetails={() => handleOpenDetails(order)}
                />
              ))}
            </>
          )}

          {/* Delivered Section */}
          {(activeTab === 'Delivered' || isDesktopOrLaptop) && deliveredOrders.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Delivered Orders</Text>
              {deliveredOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  breakpoint={breakpoint}
                  onTrackOrder={onTrackOrder}
                  onViewDetails={() => handleOpenDetails(order)}
                />
              ))}
            </>
          )}

          <HelpBanner onPressHelp={() => onNavigate?.('help')} />
        </View>
      </ScrollView>

      {/* Bottom Nav for mobile / small tablet */}
      {!hideHeader && isMobileOrTabletSm && <BottomNav />}

      {/* ORDER DETAILS MODAL */}
      <Modal
        visible={detailsModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setDetailsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Order Details ({selectedOrder?.number})</Text>
              <TouchableOpacity onPress={() => setDetailsModalVisible(false)}>
                <Text style={{ fontSize: 18, color: '#333', fontWeight: 'bold', padding: 4 }}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              {selectedOrder && (
                <View style={{ gap: 14 }}>
                  <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                    <Image source={{ uri: selectedOrder.image }} style={{ width: 64, height: 64, borderRadius: 8 }} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 16, fontWeight: '700', color: '#1C2A1B' }}>Order {selectedOrder.number}</Text>
                      <Text style={{ fontSize: 13, color: '#6B7568', marginTop: 2 }}>{selectedOrder.date}</Text>
                    </View>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Status</Text>
                    <Badge status={selectedOrder.status} />
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Total Amount</Text>
                    <Text style={{ fontSize: 16, fontWeight: '800', color: '#2E7D32' }}>₹{selectedOrder.amount}</Text>
                  </View>

                  <View style={{ borderTopWidth: 1, borderTopColor: '#E8EDE8', paddingTop: 12 }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#1C2A1B', marginBottom: 6 }}>Items Ordered</Text>
                    <Text style={{ fontSize: 13, color: '#444', lineHeight: 20 }}>{selectedOrder.items}</Text>
                  </View>

                  {selectedOrder.delivery && (
                    <View style={{ borderTopWidth: 1, borderTopColor: '#E8EDE8', paddingTop: 12 }}>
                      <Text style={{ fontSize: 14, fontWeight: '700', color: '#1C2A1B', marginBottom: 6 }}>Delivery Estimate</Text>
                      <Text style={{ fontSize: 13, color: '#444' }}>{selectedOrder.delivery}</Text>
                    </View>
                  )}

                  <TouchableOpacity style={styles.closeModalBtn} onPress={() => setDetailsModalVisible(false)}>
                    <Text style={styles.closeModalBtnText}>Close Details</Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const GREEN = '#2E7D32';
const GREEN_LIGHT = '#E8F5E9';
const SURFACE = '#F7FAF7';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: SURFACE,
  },

  // ── Top Bar (desktop) ────────────────────────────────────────────────────
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE8',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarLogo: {
    fontSize: 24,
  },
  topBarBrand: {
    fontSize: 20,
    fontWeight: '700',
    color: GREEN,
    letterSpacing: 0.3,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  topBarItem: {
    alignItems: 'center',
    gap: 3,
  },
  topBarItemLabel: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },

  // ── Page Header ──────────────────────────────────────────────────────────
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE8',
  },
  pageHeaderDesktop: {
    backgroundColor: SURFACE,
    borderBottomWidth: 0,
    paddingTop: 24,
    paddingBottom: 8,
  },
  backBtn: {
    padding: 4,
  },
  pageTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  cartBtn: {
    padding: 4,
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: GREEN,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  // ── Tabs ─────────────────────────────────────────────────────────────────
  tabWrap: {
    flexDirection: 'row',
    backgroundColor: '#ECEEE8',
    borderRadius: 24,
    padding: 4,
    marginVertical: 14,
  },
  tab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 20,
  },
  tabActive: {
    backgroundColor: GREEN,
    shadowColor: GREEN,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tabTextActive: {
    color: '#fff',
  },

  // ── Scroll ───────────────────────────────────────────────────────────────
  scrollContent: {
    paddingTop: 8,
  },

  // ── Section Title ─────────────────────────────────────────────────────────
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
    marginBottom: 10,
    marginTop: 4,
    letterSpacing: 0.1,
  },

  // ── Order Card ───────────────────────────────────────────────────────────
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    padding: 12,
    gap: 12,
  },
  cardDesktop: {
    padding: 16,
    gap: 16,
    borderRadius: 16,
  },
  orderImage: {
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  cardBody: {
    flex: 1,
    gap: 5,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  orderNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  orderItems: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 12,
    color: '#888',
  },
  metaDivider: {
    fontSize: 12,
    color: '#CCC',
    marginHorizontal: 2,
  },

  // ── Actions ───────────────────────────────────────────────────────────────
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    gap: 8,
  },
  deliveredActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    flexWrap: 'wrap',
  },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: GREEN,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  btnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: GREEN,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  btnOutlineText: {
    color: GREEN,
    fontSize: 13,
    fontWeight: '600',
  },
  ratingBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rateLabel: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },
  chevronBtn: {
    padding: 4,
  },

  // ── Badge ─────────────────────────────────────────────────────────────────
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Help Banner ───────────────────────────────────────────────────────────
  helpBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: GREEN_LIGHT,
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
  },
  helpTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  helpSub: {
    fontSize: 13,
    color: '#555',
  },

  // ── Bottom Nav ────────────────────────────────────────────────────────────
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E8EDE8',
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    paddingHorizontal: 4,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    position: 'relative',
  },
  navIconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBadge: {
    position: 'absolute',
    top: -5,
    right: -8,
    backgroundColor: GREEN,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  navBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },
  navLabel: {
    fontSize: 10,
    color: '#888',
    fontWeight: '500',
  },
  navActiveLine: {
    position: 'absolute',
    top: -9,
    width: 28,
    height: 3,
    backgroundColor: GREEN,
    borderRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 480,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE8',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  modalBody: {
    padding: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  detailLabel: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  closeModalBtn: {
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 8,
  },
  closeModalBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});