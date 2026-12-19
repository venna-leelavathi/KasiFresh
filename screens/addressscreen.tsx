import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface Address {
  id: string;
  name: string;
  type: 'Home' | 'Work' | 'Other';
  phone: string;
  houseNo: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

const INITIAL_ADDRESSES: Address[] = [
  {
    id: '1',
    name: 'Venkata Leelavathi',
    type: 'Home',
    phone: '9876543210',
    houseNo: 'Flat 402, Green Meadows',
    street: 'Kavuri Hills, Phase 2',
    landmark: 'Near D-Mart',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    isDefault: true,
  },
  {
    id: '2',
    name: 'Venkata Leelavathi',
    type: 'Work',
    phone: '9876543211',
    houseNo: 'Level 5, Building 12A',
    street: 'Mindspace IT Park, Hitech City',
    landmark: 'Opposite Westin Hotel',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    isDefault: false,
  },
];

export default function AddressScreen({
  onBack,
}: {
  onBack?: () => void;
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [houseNo, setHouseNo] = useState('');
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [state, setState] = useState('Telangana');
  const [pincode, setPincode] = useState('');
  const [type, setType] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [isDefault, setIsDefault] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  const handleAutoFillFromGps = () => {
    setGpsMessage(null);
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.geolocation) {
      setGpsLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            const addr = data?.address || {};

            const autoHouse =
              [addr.house_number, addr.building, addr.amenity].filter(Boolean).join(', ') ||
              addr.neighbourhood ||
              '';
            const autoStreet =
              [addr.road, addr.suburb, addr.residential].filter(Boolean).join(', ') ||
              addr.village ||
              addr.town ||
              '';
            const autoLandmark = addr.suburb || addr.quarter || addr.county || '';
            const autoCity = addr.city || addr.town || addr.village || addr.state_district || '';
            const autoState = addr.state || '';
            const autoPincode = addr.postcode || '';

            if (autoHouse) setHouseNo(autoHouse);
            if (autoStreet) setStreet(autoStreet);
            if (autoLandmark) setLandmark(autoLandmark);
            if (autoCity) setCity(autoCity);
            if (autoState) setState(autoState);
            if (autoPincode) setPincode(autoPincode);

            setGpsMessage({
              text: 'Address fields auto-filled from your current GPS location!',
            });
          } catch {
            setGpsMessage({
              text: `GPS captured (${latitude.toFixed(4)}, ${longitude.toFixed(4)}), but could not auto-fill address. Please enter manually.`,
              isError: true,
            });
          } finally {
            setGpsLoading(false);
          }
        },
        (error) => {
          setGpsLoading(false);
          setGpsMessage({
            text: error.message || 'Location permission denied. Please enter address manually.',
            isError: true,
          });
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setGpsMessage({
        text: 'GPS is not available on this device. Please enter address manually.',
        isError: true,
      });
    }
  };

  const openAddModal = () => {
    setEditingAddress(null);
    setName('');
    setPhone('');
    setHouseNo('');
    setStreet('');
    setLandmark('');
    setCity('Hyderabad');
    setState('Telangana');
    setPincode('');
    setType('Home');
    setIsDefault(false);
    setModalVisible(true);
  };

  const openEditModal = (address: Address) => {
    setEditingAddress(address);
    setName(address.name);
    setPhone(address.phone);
    setHouseNo(address.houseNo);
    setStreet(address.street);
    setLandmark(address.landmark);
    setCity(address.city);
    setState(address.state);
    setPincode(address.pincode);
    setType(address.type);
    setIsDefault(address.isDefault);
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter((addr) => addr.id !== id));
  };

  const handleSave = () => {
    if (!name || !phone || !houseNo || !street || !pincode) {
      alert('Please fill in all required fields');
      return;
    }

    let updatedAddresses = [...addresses];

    if (isDefault) {
      // Set all others to false
      updatedAddresses = updatedAddresses.map((a) => ({ ...a, isDefault: false }));
    }

    if (editingAddress) {
      updatedAddresses = updatedAddresses.map((addr) =>
        addr.id === editingAddress.id
          ? {
              ...addr,
              name,
              phone,
              houseNo,
              street,
              landmark,
              city,
              state,
              pincode,
              type,
              isDefault,
            }
          : addr
      );
    } else {
      const newAddress: Address = {
        id: Math.random().toString(),
        name,
        phone,
        houseNo,
        street,
        landmark,
        city,
        state,
        pincode,
        type,
        isDefault: updatedAddresses.length === 0 ? true : isDefault,
      };
      updatedAddresses.push(newAddress);
    }

    setAddresses(updatedAddresses);
    setModalVisible(false);
  };

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FDF5" />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1A2E1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Saved Addresses</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add New</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.mainLayout, isDesktop && styles.desktopLayout]}>
          <View style={styles.addressListContainer}>
            {addresses.length === 0 ? (
              <View style={styles.emptyContainer}>
                <MaterialCommunityIcons name="map-marker-off" size={64} color="#C2C2C2" />
                <Text style={styles.emptyTitle}>No Addresses Saved</Text>
                <Text style={styles.emptySubtitle}>
                  Please add a delivery address to complete your order.
                </Text>
                <TouchableOpacity style={styles.emptyAddButton} onPress={openAddModal}>
                  <Text style={styles.emptyAddButtonText}>Add New Address</Text>
                </TouchableOpacity>
              </View>
            ) : (
              addresses.map((addr) => (
                <View key={addr.id} style={[styles.addressCard, addr.isDefault && styles.defaultCard]}>
                  <View style={styles.cardHeader}>
                    <View style={styles.typeBadgeContainer}>
                      <View
                        style={[
                          styles.typeBadge,
                          addr.type === 'Home'
                            ? styles.homeBadge
                            : addr.type === 'Work'
                            ? styles.workBadge
                            : styles.otherBadge,
                        ]}
                      >
                        <Ionicons
                          name={
                            addr.type === 'Home'
                              ? 'home'
                              : addr.type === 'Work'
                              ? 'briefcase'
                              : 'location'
                          }
                          size={14}
                          color={
                            addr.type === 'Home'
                              ? '#2E7D32'
                              : addr.type === 'Work'
                              ? '#1565C0'
                              : '#E65100'
                          }
                        />
                        <Text
                          style={[
                            styles.typeText,
                            {
                              color:
                                addr.type === 'Home'
                                  ? '#2E7D32'
                                  : addr.type === 'Work'
                                  ? '#1565C0'
                                  : '#E65100',
                            },
                          ]}
                        >
                          {addr.type}
                        </Text>
                      </View>
                      {addr.isDefault && (
                        <View style={styles.defaultBadge}>
                          <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                        </View>
                      )}
                    </View>
                    <View style={styles.actions}>
                      <TouchableOpacity onPress={() => openEditModal(addr)} style={styles.actionBtn}>
                        <Ionicons name="pencil-outline" size={18} color="#2E7D32" />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => handleDelete(addr.id)} style={styles.actionBtn}>
                        <Ionicons name="trash-outline" size={18} color="#E53935" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={styles.customerName}>{addr.name}</Text>
                  <Text style={styles.addressDetails}>
                    {addr.houseNo}, {addr.street}
                    {addr.landmark ? `, ${addr.landmark}` : ''}
                    {`\n`}{addr.city}, {addr.state} - {addr.pincode}
                  </Text>
                  <Text style={styles.phoneText}>
                    <Ionicons name="call-outline" size={14} color="#666" /> {addr.phone}
                  </Text>

                  {!addr.isDefault && (
                    <TouchableOpacity
                      style={styles.setDefaultBtn}
                      onPress={() => handleSetDefault(addr.id)}
                    >
                      <Text style={styles.setDefaultText}>Set as Default Address</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </View>

          {isDesktop && addresses.length > 0 && (
            <View style={styles.infoSidebar}>
              <Text style={styles.sidebarTitle}>Delivery Information</Text>
              <View style={styles.infoRow}>
                <Ionicons name="shield-checkmark" size={24} color="#2E7D32" />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Secure Delivery</Text>
                  <Text style={styles.infoDesc}>
                    We ensure safe and contactless delivery at your preferred location.
                  </Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="time" size={24} color="#2E7D32" />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Flexible Scheduling</Text>
                  <Text style={styles.infoDesc}>
                    Choose custom delivery slots at the time of checkout.
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add/Edit Address Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, isDesktop && styles.desktopModal]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll}>
              <Text style={styles.label}>Address Type</Text>
              <View style={styles.typeSelector}>
                {(['Home', 'Work', 'Other'] as const).map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.typeSelectorBtn, type === t && styles.typeSelectorBtnActive]}
                    onPress={() => setType(t)}
                  >
                    <Ionicons
                      name={t === 'Home' ? 'home' : t === 'Work' ? 'briefcase' : 'location'}
                      size={16}
                      color={type === t ? '#FFFFFF' : '#666'}
                    />
                    <Text
                      style={[
                        styles.typeSelectorText,
                        type === t && styles.typeSelectorTextActive,
                      ]}
                    >
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  paddingVertical: 11,
                  paddingHorizontal: 14,
                  borderRadius: 10,
                  backgroundColor: '#E8F5E9',
                  borderWidth: 1,
                  borderColor: '#2E7D32',
                  marginBottom: 8,
                }}
                onPress={handleAutoFillFromGps}
                activeOpacity={0.8}
              >
                <Ionicons name="locate" size={18} color="#2E7D32" />
                <Text style={{ color: '#2E7D32', fontWeight: '700', fontSize: 13.5 }}>
                  {gpsLoading ? 'Detecting GPS Location...' : 'Use Current Location (GPS) — Auto-fill'}
                </Text>
              </TouchableOpacity>
              {gpsMessage && (
                <Text
                  style={{
                    fontSize: 12,
                    marginBottom: 10,
                    color: gpsMessage.isError ? '#C62828' : '#2E7D32',
                    fontWeight: '600',
                  }}
                >
                  {gpsMessage.text}
                </Text>
              )}

              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Receiver's name"
              />

              <Text style={styles.label}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="10-digit mobile number"
              />

              <Text style={styles.label}>Flat / House / Apartment No *</Text>
              <TextInput
                style={styles.input}
                value={houseNo}
                onChangeText={setHouseNo}
                placeholder="House No, Building Name"
              />

              <Text style={styles.label}>Street Name / Locality *</Text>
              <TextInput
                style={styles.input}
                value={street}
                onChangeText={setStreet}
                placeholder="Street address, Colony, Area"
              />

              <Text style={styles.label}>Landmark (Optional)</Text>
              <TextInput
                style={styles.input}
                value={landmark}
                onChangeText={setLandmark}
                placeholder="E.g. Near Apollo Hospital"
              />

              <View style={styles.row}>
                <View style={styles.halfCol}>
                  <Text style={styles.label}>City</Text>
                  <TextInput
                    style={[styles.input, styles.disabledInput]}
                    value={city}
                    editable={false}
                  />
                </View>
                <View style={styles.halfCol}>
                  <Text style={styles.label}>State</Text>
                  <TextInput
                    style={[styles.input, styles.disabledInput]}
                    value={state}
                    editable={false}
                  />
                </View>
              </View>

              <Text style={styles.label}>Pincode *</Text>
              <TextInput
                style={styles.input}
                value={pincode}
                onChangeText={setPincode}
                keyboardType="number-pad"
                placeholder="6-digit pincode"
              />

              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setIsDefault(!isDefault)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isDefault ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={isDefault ? '#2E7D32' : '#666'}
                />
                <Text style={styles.checkboxLabel}>Set as Default Delivery Address</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Save Address</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E7D32',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 4,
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
  addressListContainer: {
    flex: 1,
    gap: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
    maxWidth: 300,
  },
  emptyAddButton: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyAddButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  defaultCard: {
    borderColor: '#2E7D32',
    borderWidth: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  homeBadge: {
    backgroundColor: '#E8F5E9',
  },
  workBadge: {
    backgroundColor: '#E3F2FD',
  },
  otherBadge: {
    backgroundColor: '#FFF3E0',
  },
  typeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  defaultBadge: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    padding: 4,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2E1A',
    marginBottom: 6,
  },
  addressDetails: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    marginBottom: 10,
  },
  phoneText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
    marginBottom: 12,
  },
  setDefaultBtn: {
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingTop: 12,
    alignItems: 'center',
  },
  setDefaultText: {
    color: '#2E7D32',
    fontWeight: '700',
    fontSize: 13,
  },
  infoSidebar: {
    width: 320,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7EAE3',
    padding: 20,
    gap: 20,
  },
  sidebarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2E1A',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 2,
  },
  infoDesc: {
    fontSize: 12.5,
    color: '#666666',
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },
  desktopModal: {
    maxWidth: 500,
    borderRadius: 16,
    marginBottom: 40,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A2E1A',
  },
  modalScroll: {
    padding: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 16,
    backgroundColor: '#FAFAFA',
  },
  disabledInput: {
    backgroundColor: '#EEEEEE',
    color: '#888888',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfCol: {
    flex: 1,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  typeSelectorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  typeSelectorBtnActive: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  typeSelectorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  typeSelectorTextActive: {
    color: '#FFFFFF',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },
  saveBtn: {
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
