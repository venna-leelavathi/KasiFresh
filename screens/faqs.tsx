import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Enable layout animations for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FAQItem {
  id: string;
  category: 'Orders' | 'Delivery' | 'Payments' | 'Refunds';
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: '1',
    category: 'Orders',
    question: 'How do I place an order on KasiFresh?',
    answer: 'Simply browse our categories, add items to your cart, select your preferred delivery address, and proceed to checkout to place your order.',
  },
  {
    id: '2',
    category: 'Orders',
    question: 'Can I modify or cancel my order after placing it?',
    answer: 'Orders can only be modified or cancelled within 15 minutes of placement. After that, our team starts harvesting and packaging your items to ensure freshness.',
  },
  {
    id: '3',
    category: 'Delivery',
    question: 'What are your delivery hours and charges?',
    answer: 'We deliver fresh produce daily from 6:00 AM to 9:00 PM. Delivery is free for orders above ₹299. For smaller orders, a flat delivery fee of ₹29 applies.',
  },
  {
    id: '4',
    category: 'Delivery',
    question: 'How can I track my order delivery?',
    answer: 'You can check your current active orders under the "My Orders" tab on the profile page or home page. You will also receive SMS updates with the driver contact number.',
  },
  {
    id: '5',
    category: 'Payments',
    question: 'What payment options do you support?',
    answer: 'We accept UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, Net Banking, and Cash on Delivery (COD).',
  },
  {
    id: '6',
    category: 'Payments',
    question: 'My payment failed, but money got debited. What should I do?',
    answer: 'Do not worry! In case of a failed transaction, the money is usually reverted to your account by your bank within 3 to 5 business days automatically.',
  },
  {
    id: '7',
    category: 'Refunds',
    question: 'What is your return & refund policy for fresh produce?',
    answer: 'We offer a "No Questions Asked" return policy. If you are not satisfied with the quality of any items at the time of delivery, you can return them to the delivery partner and a refund will be processed immediately.',
  },
  {
    id: '8',
    category: 'Refunds',
    question: 'How long does a refund take to reach my account?',
    answer: 'UPI refunds are processed instantly. Credit/Debit card refunds might take 2-4 business days depending on your bank.',
  },
];

export default function FaqsScreen({
  onBack,
}: {
  onBack?: () => void;
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ['All', 'Orders', 'Delivery', 'Payments', 'Refunds'];

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FDF5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A2E1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & FAQs</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.mainLayout, isDesktop && styles.desktopLayout]}>
          {/* Left panel / Sticky search */}
          <View style={[styles.searchPanel, isDesktop && styles.desktopSearchPanel]}>
            <Text style={styles.panelTitle}>How can we help you?</Text>
            <Text style={styles.panelSubtitle}>
              Find answers to frequently asked questions about KasiFresh.
            </Text>

            <View style={styles.searchBarContainer}>
              <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search keywords..."
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={18} color="#757575" />
                </TouchableOpacity>
              )}
            </View>

            {/* Category selection */}
            <View style={[styles.categoryContainer, isDesktop && styles.desktopCategoryList]}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryTab,
                    selectedCategory === cat && styles.categoryTabActive,
                    isDesktop && styles.desktopCategoryTab,
                  ]}
                  onPress={() => {
                    setSelectedCategory(cat);
                    setExpandedId(null);
                  }}
                >
                  <Text
                    style={[
                      styles.categoryTabText,
                      selectedCategory === cat && styles.categoryTabTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Right panel / Accordion FAQs */}
          <View style={styles.faqListContainer}>
            {filteredFaqs.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Ionicons name="help-circle-outline" size={48} color="#C2C2C2" />
                <Text style={styles.emptyTitle}>No matching FAQs found</Text>
                <Text style={styles.emptySubtitle}>
                  Try using different search terms or categories.
                </Text>
              </View>
            ) : (
              filteredFaqs.map((faq) => {
                const isExpanded = expandedId === faq.id;
                return (
                  <View key={faq.id} style={[styles.faqCard, isExpanded && styles.faqCardExpanded]}>
                    <TouchableOpacity
                      style={styles.questionRow}
                      onPress={() => toggleExpand(faq.id)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.questionTextContainer}>
                        <View style={styles.badgeRow}>
                          <Text style={styles.categoryBadge}>{faq.category.toUpperCase()}</Text>
                        </View>
                        <Text style={styles.questionText}>{faq.question}</Text>
                      </View>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color="#2E7D32"
                      />
                    </TouchableOpacity>

                    {isExpanded && (
                      <View style={styles.answerRow}>
                        <Text style={styles.answerText}>{faq.answer}</Text>
                      </View>
                    )}
                  </View>
                );
              })
            )}

            {/* Support section */}
            <View style={styles.supportBox}>
              <Ionicons name="headset-outline" size={32} color="#2E7D32" />
              <View style={styles.supportInfo}>
                <Text style={styles.supportTitle}>Still need help?</Text>
                <Text style={styles.supportDesc}>
                  Our customer support team is available from 8 AM to 10 PM.
                </Text>
              </View>
              <TouchableOpacity style={styles.contactBtn}>
                <Text style={styles.contactBtnText}>Chat Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8F5E9',
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
  },
  scrollContent: {
    padding: 16,
    flexGrow: 1,
  },
  mainLayout: {
    flex: 1,
    gap: 20,
  },
  desktopLayout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  searchPanel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  desktopSearchPanel: {
    width: 320,
    position: 'sticky' as any,
    top: 16,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 6,
  },
  panelSubtitle: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 16,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
    marginBottom: 16,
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
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  desktopCategoryList: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 6,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 16,
  },
  categoryTab: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  desktopCategoryTab: {
    borderRadius: 8,
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  categoryTabActive: {
    backgroundColor: '#E8F5E9',
  },
  categoryTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  categoryTabTextActive: {
    color: '#2E7D32',
    fontWeight: '700',
  },
  faqListContainer: {
    flex: 1,
    gap: 12,
  },
  faqCard: {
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
  faqCardExpanded: {
    borderColor: '#2E7D32',
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    gap: 12,
  },
  questionTextContainer: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  categoryBadge: {
    fontSize: 9,
    fontWeight: '800',
    color: '#2E7D32',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  questionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A2E1A',
    lineHeight: 20,
  },
  answerRow: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingTop: 12,
  },
  answerText: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 22,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
    marginTop: 12,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#666666',
  },
  supportBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    padding: 16,
    marginTop: 16,
    gap: 12,
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 2,
  },
  supportDesc: {
    fontSize: 12.5,
    color: '#666666',
    lineHeight: 16,
  },
  contactBtn: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  contactBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});
