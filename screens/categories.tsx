import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Category {
  id: string;
  name: string;
  itemCount: number;
  image: string;
  color: string;
  subcategories: string[];
}

const CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Fresh Vegetables',
    itemCount: 42,
    image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80',
    color: '#E8F5E9',
    subcategories: ['Potato & Onion', 'Tomato & Chilli', 'Root Vegetables', 'Beans & Gourd'],
  },
  {
    id: '2',
    name: 'Leafy Vegetables',
    itemCount: 18,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80',
    color: '#F1FAF1',
    subcategories: ['Spinach & Amaranthus', 'Coriander & Mint', 'Cabbage & Lettuce', 'Exotic Greens'],
  },
  {
    id: '3',
    name: 'Fresh Fruits',
    itemCount: 35,
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&q=80',
    color: '#FFFDE7',
    subcategories: ['Apples & Pears', 'Bananas & Grapes', 'Citrus & Melons', 'Seasonal Fruits'],
  },
  {
    id: '4',
    name: 'Pooja Flowers',
    itemCount: 24,
    image: 'https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=400&q=80',
    color: '#FFF3E0',
    subcategories: ['Jasmine & Rose', 'Marigold & Lily', 'Garlands', 'Lotus'],
  },
  {
    id: '5',
    name: 'Fresh Herbs',
    itemCount: 15,
    image: 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=400&q=80',
    color: '#E0F2F1',
    subcategories: ['Curry Leaves', 'Ginger & Garlic', 'Lemongrass', 'Tulsi'],
  },
  {
    id: '6',
    name: 'Organic Products',
    itemCount: 29,
    image: 'https://images.unsplash.com/photo-1472796890597-75d0b8d77d42?w=400&q=80',
    color: '#F3E5F5',
    subcategories: ['Organic Veggies', 'Organic Fruits', 'Grains & Pulses', 'Cold Pressed Oils'],
  },
  {
    id: '7',
    name: 'Seasonal Specials',
    itemCount: 12,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80',
    color: '#EAF3E8',
    subcategories: ['Mango Special', 'Monsoon Veggies', 'Winter Roots', 'Festival Packs'],
  },
];

interface Product {
  id: string;
  categoryId: string;
  subcategory: string;
  name: string;
  price: number;
  origPrice?: number;
  discount?: string;
  unit: string;
  image: string;
  deliveryTime?: string;
}

const CATEGORY_PRODUCTS: Product[] = [
  // Fresh Vegetables (id: '1')
  { id: 'p1', categoryId: '1', subcategory: 'Potato & Onion', name: 'Potatoes', price: 45, origPrice: 60, discount: '25% OFF', unit: '1 kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&q=80', deliveryTime: '8 mins' },
  { id: 'p2', categoryId: '1', subcategory: 'Tomato & Chilli', name: 'Tomatoes', price: 24, origPrice: 35, discount: '30% OFF', unit: '500g', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&q=80', deliveryTime: '8 mins' },
  { id: 'p3', categoryId: '1', subcategory: 'Potato & Onion', name: 'Onions', price: 26, origPrice: 40, discount: '35% OFF', unit: '500g', image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=300&q=80', deliveryTime: '10 mins' },
  { id: 'p4', categoryId: '1', subcategory: 'Root Vegetables', name: 'Green Peas', price: 60, origPrice: 80, discount: '25% OFF', unit: '500g', image: 'https://images.unsplash.com/photo-1592394503753-115b1457b47d?w=300&q=80', deliveryTime: '9 mins' },
  { id: 'p5', categoryId: '1', subcategory: 'Root Vegetables', name: 'Fresh Carrots', price: 40, origPrice: 50, discount: '20% OFF', unit: '500g', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80', deliveryTime: '9 mins' },

  // Leafy Vegetables (id: '2')
  { id: 'p6', categoryId: '2', subcategory: 'Spinach & Amaranthus', name: 'Baby Spinach', price: 20, origPrice: 28, discount: '28% OFF', unit: '250g', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80', deliveryTime: '7 mins' },
  { id: 'p7', categoryId: '2', subcategory: 'Coriander & Mint', name: 'Fresh Coriander', price: 15, origPrice: 20, discount: '25% OFF', unit: '100g', image: 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=300&q=80', deliveryTime: '8 mins' },
  { id: 'p8', categoryId: '2', subcategory: 'Coriander & Mint', name: 'Mint Leaves', price: 12, origPrice: 18, discount: '33% OFF', unit: '100g', image: 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=300&q=80', deliveryTime: '8 mins' },

  // Fresh Fruits (id: '3')
  { id: 'p9', categoryId: '3', subcategory: 'Seasonal Fruits', name: 'Alphonso Mangoes', price: 250, origPrice: 350, discount: '28% OFF', unit: '1 kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80', deliveryTime: '12 mins' },
  { id: 'p10', categoryId: '3', subcategory: 'Apples & Pears', name: 'Red Apples', price: 180, origPrice: 220, discount: '18% OFF', unit: '1 kg', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&q=80', deliveryTime: '10 mins' },
  { id: 'p11', categoryId: '3', subcategory: 'Bananas & Grapes', name: 'Fresh Bananas', price: 50, origPrice: 65, discount: '23% OFF', unit: '1 kg', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80', deliveryTime: '8 mins' },
  { id: 'p12', categoryId: '3', subcategory: 'Citrus & Melons', name: 'Sweet Oranges', price: 90, origPrice: 110, discount: '18% OFF', unit: '1 kg', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&q=80', deliveryTime: '9 mins' },

  // Pooja Flowers (id: '4')
  { id: 'p13', categoryId: '4', subcategory: 'Jasmine & Rose', name: 'Jasmine Flowers', price: 119, origPrice: 150, discount: '20% OFF', unit: '150g', image: 'https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=300&q=80', deliveryTime: '11 mins' },
  { id: 'p14', categoryId: '4', subcategory: 'Marigold & Lily', name: 'Marigold Flowers', price: 80, origPrice: 100, discount: '20% OFF', unit: '250g', image: 'https://images.unsplash.com/photo-1596720426673-e48ac1792197?w=300&q=80', deliveryTime: '10 mins' },
  { id: 'p15', categoryId: '4', subcategory: 'Jasmine & Rose', name: 'Red Roses', price: 150, origPrice: 180, discount: '16% OFF', unit: '20 pcs', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80', deliveryTime: '9 mins' },

  // Fresh Herbs (id: '5')
  { id: 'p16', categoryId: '5', subcategory: 'Curry Leaves', name: 'Fresh Curry Leaves', price: 15, origPrice: 20, discount: '25% OFF', unit: '100g', image: 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=300&q=80', deliveryTime: '8 mins' },
  { id: 'p17', categoryId: '5', subcategory: 'Ginger & Garlic', name: 'Ginger', price: 40, origPrice: 60, discount: '33% OFF', unit: '250g', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80', deliveryTime: '9 mins' },
  { id: 'p18', categoryId: '5', subcategory: 'Ginger & Garlic', name: 'Garlic', price: 50, origPrice: 70, discount: '28% OFF', unit: '250g', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80', deliveryTime: '9 mins' },

  // Organic Products (id: '6')
  { id: 'p19', categoryId: '6', subcategory: 'Organic Veggies', name: 'Organic Honey', price: 199, origPrice: 250, discount: '20% OFF', unit: '250g', image: 'https://images.unsplash.com/photo-1472796890597-75d0b8d77d42?w=300&q=80', deliveryTime: '15 mins' },
  { id: 'p20', categoryId: '6', subcategory: 'Grains & Pulses', name: 'Organic Ghee', price: 399, origPrice: 450, discount: '11% OFF', unit: '500ml', image: 'https://images.unsplash.com/photo-1472796890597-75d0b8d77d42?w=300&q=80', deliveryTime: '14 mins' },

  // Seasonal Specials (id: '7')
  { id: 'p21', categoryId: '7', subcategory: 'Mango Special', name: 'Mango Special Box', price: 499, origPrice: 650, discount: '23% OFF', unit: '3 kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80', deliveryTime: '12 mins' },
  { id: 'p22', categoryId: '7', subcategory: 'Monsoon Veggies', name: 'Monsoon Immunity Pack', price: 299, origPrice: 399, discount: '25% OFF', unit: '1 Pack', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&q=80', deliveryTime: '10 mins' },
];

export default function CategoriesScreen({
  onBack,
  onSelectCategory,
  initialCategoryId,
  onChangeCategory,
  onAddToCart,
  onBuyNow,
  hideHeader = false,
}: {
  onBack?: () => void;
  onSelectCategory?: (categoryName: string) => void;
  initialCategoryId?: string;
  onChangeCategory?: (categoryId: string) => void;
  onAddToCart?: (productName: string) => void;
  onBuyNow?: (productName: string) => void;
  hideHeader?: boolean;
}) {
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMainCat, setSelectedMainCat] = useState<string>(initialCategoryId || '1');
  const [mobileViewMode, setMobileViewMode] = useState<'grid' | 'products'>('grid');
  const [activeSubcat, setActiveSubcat] = useState<string>('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    if (initialCategoryId) {
      setSelectedMainCat(initialCategoryId);
      setMobileViewMode('products');
    }
  }, [initialCategoryId]);

  useEffect(() => {
    setActiveSubcat('All');
  }, [selectedMainCat]);

  // Columns layout based on screen width
  const getNumColumns = () => {
    if (width >= 1024) return 4;
    if (width >= 768) return 3;
    return 2;
  };

  const numCols = getNumColumns();
  const isDesktop = width >= 768;

  const filteredCategories = CATEGORIES.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCategory = CATEGORIES.find((cat) => cat.id === selectedMainCat) || CATEGORIES[0];

  const categoryProducts = CATEGORY_PRODUCTS.filter(
    (prod) =>
      prod.categoryId === selectedMainCat &&
      (activeSubcat === 'All' || prod.subcategory === activeSubcat) &&
      prod.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQuantityChange = (prodId: string, prodName: string, delta: number) => {
    setQuantities((prev) => {
      const currentQty = prev[prodId] || 0;
      const newQty = Math.max(0, currentQty + delta);
      if (delta > 0) {
        onAddToCart?.(prodName);
      }
      return {
        ...prev,
        [prodId]: newQty,
      };
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FDF5" />

      {/* Header */}
      {!hideHeader && (
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              onPress={() => {
                if (!isDesktop && mobileViewMode === 'products') {
                  setMobileViewMode('grid');
                } else {
                  onBack?.();
                }
              }}
              style={styles.backBtn}
            >
              <Ionicons name="arrow-back" size={24} color="#1A2E1A" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {!isDesktop && mobileViewMode === 'products' ? activeCategory.name : 'All Categories'}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.searchBarContainer}>
            <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={
                !isDesktop && mobileViewMode === 'products'
                  ? `Search in ${activeCategory.name}...`
                  : 'Search categories...'
              }
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color="#757575" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {isDesktop ? (
        /* Desktop Split View Mode */
        <View style={styles.desktopLayout}>
          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.sidebarItem,
                    selectedMainCat === cat.id && styles.sidebarItemActive,
                  ]}
                  onPress={() => {
                    setSelectedMainCat(cat.id);
                    onChangeCategory?.(cat.id);
                  }}
                >
                  <Text
                    style={[
                      styles.sidebarItemText,
                      selectedMainCat === cat.id && styles.sidebarItemTextActive,
                    ]}
                  >
                    {cat.name}
                  </Text>
                  {selectedMainCat === cat.id && <View style={styles.sidebarIndicator} />}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.desktopMainContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.desktopBanner}>
                <Image source={{ uri: activeCategory.image }} style={styles.desktopBannerImg as any} />
                <View style={styles.bannerOverlay}>
                  <Text style={styles.bannerTitle}>{activeCategory.name}</Text>
                  <Text style={styles.bannerSubtitle}>{activeCategory.itemCount} items available</Text>
                </View>
              </View>

              <Text style={styles.sectionTitle}>Subcategories</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mobileSubcatScroll}>
                <TouchableOpacity
                  style={[
                    styles.mobileSubcatCard,
                    activeSubcat === 'All' && styles.mobileSubcatCardActive,
                  ]}
                  onPress={() => setActiveSubcat('All')}
                >
                  <Ionicons name="apps-outline" size={16} color={activeSubcat === 'All' ? '#FFF' : '#2E7D32'} />
                  <Text style={[styles.mobileSubcatName, activeSubcat === 'All' && styles.mobileSubcatNameActive]}>All</Text>
                </TouchableOpacity>
                {activeCategory.subcategories.map((sub, idx) => {
                  const isActive = activeSubcat === sub;
                  return (
                    <TouchableOpacity
                      key={idx}
                      style={[
                        styles.mobileSubcatCard,
                        isActive && styles.mobileSubcatCardActive,
                      ]}
                      onPress={() => setActiveSubcat(sub)}
                    >
                      <Ionicons name="leaf" size={16} color={isActive ? '#FFF' : '#2E7D32'} />
                      <Text style={[styles.mobileSubcatName, isActive && styles.mobileSubcatNameActive]}>{sub}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Products in {activeCategory.name}</Text>
              <View style={styles.productGrid}>
                {categoryProducts.map((prod) => {
                  const qty = quantities[prod.id] || 0;
                  return (
                    <View key={prod.id} style={styles.productCard}>
                      <View style={styles.productImageContainer}>
                        <Image source={{ uri: prod.image }} style={styles.productImage as any} />
                        {prod.discount && (
                          <View style={styles.discountBadge}>
                            <Text style={styles.discountBadgeText}>{prod.discount}</Text>
                          </View>
                        )}
                        {prod.deliveryTime && (
                          <View style={styles.deliveryTimeTag}>
                            <Ionicons name="time-outline" size={10} color="#333" />
                            <Text style={styles.deliveryTimeText}>{prod.deliveryTime}</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.productInfo}>
                        <Text style={styles.productName} numberOfLines={1}>{prod.name}</Text>
                        <Text style={styles.productUnit}>{prod.unit}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.productPrice}>₹{prod.price}</Text>
                          {prod.origPrice && (
                            <Text style={styles.productOrigPrice}>₹{prod.origPrice}</Text>
                          )}
                        </View>
                        <View style={styles.actionRow}>
                          {qty > 0 ? (
                            <View style={styles.quantitySelector}>
                              <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => handleQuantityChange(prod.id, prod.name, -1)}
                              >
                                <Ionicons name="remove" size={12} color="#FFF" />
                              </TouchableOpacity>
                              <Text style={styles.qtyText}>{qty}</Text>
                              <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => handleQuantityChange(prod.id, prod.name, 1)}
                              >
                                <Ionicons name="add" size={12} color="#FFF" />
                              </TouchableOpacity>
                            </View>
                          ) : (
                            <TouchableOpacity
                              style={styles.addToCartBtn}
                              onPress={() => handleQuantityChange(prod.id, prod.name, 1)}
                            >
                              <Ionicons name="add" size={14} color="#2E7D32" />
                              <Text style={styles.addToCartBtnText}>ADD</Text>
                            </TouchableOpacity>
                          )}
                          <TouchableOpacity
                            style={styles.buyNowBtn}
                            onPress={() => {
                              if (qty === 0) {
                                handleQuantityChange(prod.id, prod.name, 1);
                              }
                              onBuyNow?.(prod.name);
                            }}
                          >
                            <Text style={styles.buyNowBtnText}>Buy Now</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>
      ) : (
        /* Mobile Scroll Grid Mode */
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {mobileViewMode === 'grid' ? (
            <View style={styles.grid}>
              {filteredCategories.map((cat) => {
                const cardWidth = (width - 48) / numCols;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[styles.card, { width: cardWidth }]}
                    onPress={() => {
                      setSelectedMainCat(cat.id);
                      onChangeCategory?.(cat.id);
                      setMobileViewMode('products');
                    }}
                  >
                    <View style={[styles.imageContainer, { backgroundColor: cat.color }]}>
                      <Image source={{ uri: cat.image }} style={styles.cardImage as any} />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardName} numberOfLines={1}>
                        {cat.name}
                      </Text>
                      <Text style={styles.cardCount}>{cat.itemCount} items</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            /* Mobile Category Products View */
            <View>
              <View style={styles.desktopBanner}>
                <Image source={{ uri: activeCategory.image }} style={styles.desktopBannerImg as any} />
                <View style={styles.bannerOverlay}>
                  <Text style={styles.bannerTitle}>{activeCategory.name}</Text>
                  <Text style={styles.bannerSubtitle}>{activeCategory.itemCount} items available</Text>
                </View>
              </View>

              <Text style={styles.sectionTitle}>Subcategories</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mobileSubcatScroll}>
                <TouchableOpacity
                  style={[
                    styles.mobileSubcatCard,
                    activeSubcat === 'All' && styles.mobileSubcatCardActive,
                  ]}
                  onPress={() => setActiveSubcat('All')}
                >
                  <Ionicons name="apps-outline" size={16} color={activeSubcat === 'All' ? '#FFF' : '#2E7D32'} />
                  <Text style={[styles.mobileSubcatName, activeSubcat === 'All' && styles.mobileSubcatNameActive]}>All</Text>
                </TouchableOpacity>
                {activeCategory.subcategories.map((sub, idx) => {
                  const isActive = activeSubcat === sub;
                  return (
                    <TouchableOpacity
                      key={idx}
                      style={[
                        styles.mobileSubcatCard,
                        isActive && styles.mobileSubcatCardActive,
                      ]}
                      onPress={() => setActiveSubcat(sub)}
                    >
                      <Ionicons name="leaf" size={16} color={isActive ? '#FFF' : '#2E7D32'} />
                      <Text style={[styles.mobileSubcatName, isActive && styles.mobileSubcatNameActive]}>{sub}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Products</Text>
              <View style={styles.productGrid}>
                {categoryProducts.map((prod) => {
                  const qty = quantities[prod.id] || 0;
                  return (
                    <View key={prod.id} style={styles.productCard}>
                      <View style={styles.productImageContainer}>
                        <Image source={{ uri: prod.image }} style={styles.productImage as any} />
                        {prod.discount && (
                          <View style={styles.discountBadge}>
                            <Text style={styles.discountBadgeText}>{prod.discount}</Text>
                          </View>
                        )}
                        {prod.deliveryTime && (
                          <View style={styles.deliveryTimeTag}>
                            <Ionicons name="time-outline" size={10} color="#333" />
                            <Text style={styles.deliveryTimeText}>{prod.deliveryTime}</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.productInfo}>
                        <Text style={styles.productName} numberOfLines={1}>{prod.name}</Text>
                        <Text style={styles.productUnit}>{prod.unit}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.productPrice}>₹{prod.price}</Text>
                          {prod.origPrice && (
                            <Text style={styles.productOrigPrice}>₹{prod.origPrice}</Text>
                          )}
                        </View>
                        <View style={styles.actionRow}>
                          {qty > 0 ? (
                            <View style={styles.quantitySelector}>
                              <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => handleQuantityChange(prod.id, prod.name, -1)}
                              >
                                <Ionicons name="remove" size={12} color="#FFF" />
                              </TouchableOpacity>
                              <Text style={styles.qtyText}>{qty}</Text>
                              <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => handleQuantityChange(prod.id, prod.name, 1)}
                              >
                                <Ionicons name="add" size={12} color="#FFF" />
                              </TouchableOpacity>
                            </View>
                          ) : (
                            <TouchableOpacity
                              style={styles.addToCartBtn}
                              onPress={() => handleQuantityChange(prod.id, prod.name, 1)}
                            >
                              <Ionicons name="add" size={14} color="#2E7D32" />
                              <Text style={styles.addToCartBtnText}>ADD</Text>
                            </TouchableOpacity>
                          )}
                          <TouchableOpacity
                            style={styles.buyNowBtn}
                            onPress={() => {
                              if (qty === 0) {
                                handleQuantityChange(prod.id, prod.name, 1);
                              }
                              onBuyNow?.(prod.name);
                            }}
                          >
                            <Text style={styles.buyNowBtnText}>Buy Now</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8F5E9',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
    padding: 0,
    borderWidth: 0,
  },
  scrollContent: {
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  imageContainer: {
    height: 120,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  cardInfo: {
    padding: 12,
    alignItems: 'center',
  },
  cardName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 4,
  },
  cardCount: {
    fontSize: 11,
    color: '#757575',
    fontWeight: '600',
  },
  /* Desktop Split View Mode Styles */
  desktopLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 250,
    borderRightWidth: 1,
    borderRightColor: '#E8F5E9',
    backgroundColor: '#FFFFFF',
  },
  sidebarItem: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    position: 'relative',
  },
  sidebarItemActive: {
    backgroundColor: '#F1FAF1',
  },
  sidebarItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666666',
  },
  sidebarItemTextActive: {
    color: '#2E7D32',
    fontWeight: '700',
  },
  sidebarIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#2E7D32',
  },
  desktopMainContent: {
    flex: 1,
    padding: 24,
  },
  desktopBanner: {
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 24,
  },
  desktopBannerImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
    padding: 20,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#E8F5E9',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 16,
  },
  subcategoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  subcatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    gap: 12,
  },
  subcatIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subcatName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },
  mobileSubcatScroll: {
    marginBottom: 8,
  },
  mobileSubcatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7EAE3',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    gap: 6,
  },
  mobileSubcatName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    overflow: 'hidden',
    width: '47%',
    flexGrow: Platform.OS === 'web' ? 1 : undefined,
    flexShrink: Platform.OS === 'web' ? 1 : undefined,
    flexBasis: Platform.OS === 'web' ? 200 : undefined,
    maxWidth: Platform.OS === 'web' ? 240 : undefined,
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  productImageContainer: {
    height: 120,
    width: '100%',
    position: 'relative',
    backgroundColor: '#F9FAF9',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF4F5A',
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 2,
  },
  productUnit: {
    fontSize: 11,
    color: '#757575',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2E7D32',
  },
  productOrigPrice: {
    fontSize: 12,
    color: '#9E9E9E',
    textDecorationLine: 'line-through',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 6,
  },
  addToCartBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2E7D32',
    borderRadius: 6,
    paddingVertical: 6,
    gap: 4,
    backgroundColor: '#FFFFFF',
  },
  addToCartBtnText: {
    color: '#2E7D32',
    fontSize: 11,
    fontWeight: '700',
  },
  buyNowBtn: {
    flex: 1.2,
    backgroundColor: '#2E7D32',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  buyNowBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  mobileSubcatCardActive: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  mobileSubcatNameActive: {
    color: '#FFFFFF',
  },
  deliveryTimeTag: {
    position: 'absolute',
    bottom: 6,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 2,
    paddingHorizontal: 5,
    borderRadius: 4,
  },
  deliveryTimeText: {
    color: '#333333',
    fontSize: 9,
    fontWeight: '700',
  },
  quantitySelector: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2E7D32',
    borderRadius: 6,
    paddingHorizontal: 6,
    height: 28,
  },
  qtyBtn: {
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
