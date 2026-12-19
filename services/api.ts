import { Platform } from 'react-native';

export const API_BASE_URL = Platform.select({
  web: 'http://localhost:8080',
  android: 'http://10.0.2.2:8080',
  default: 'http://localhost:8080',
});

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      if (data?.message) errorMessage = data.message;
    } catch {
      // ignore non-json error body
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export interface ApiCategory {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
}

export interface ApiProduct {
  id: number;
  name: string;
  weight: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  categoryId: number;
  subcategory: string;
  description: string;
  organic: boolean;
  seasonal: boolean;
  inStock: boolean;
}

export interface ApiCartItem {
  id?: number;
  userPhone: string;
  productId: number;
  productName: string;
  weight: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface ApiAddress {
  id?: number;
  userPhone: string;
  label: string;
  fullAddress: string;
  landmark?: string;
  city: string;
  pincode: string;
  default?: boolean;
}

export interface ApiFaq {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const api = {
  // Auth
  sendOtp: (phone: string) =>
    request<{ success: boolean; message: string; phone: string; otp: string }>(
      `/api/auth/phone/send-otp?phone=${encodeURIComponent(phone)}`,
      { method: 'POST' }
    ),

  verifyOtp: (phone: string, otp: string) =>
    request<{
      success: boolean;
      message: string;
      user: { id: number; phone: string; name: string; language: string };
    }>(
      `/api/auth/phone/verify-otp?phone=${encodeURIComponent(phone)}&otp=${encodeURIComponent(otp)}`,
      { method: 'POST' }
    ),

  // Catalog
  getCategories: () => request<ApiCategory[]>('/api/categories'),
  getProducts: (params?: { categoryId?: number; organic?: boolean; seasonal?: boolean; q?: string }) => {
    const query = new URLSearchParams();
    if (params?.categoryId !== undefined) query.append('categoryId', String(params.categoryId));
    if (params?.organic) query.append('organic', 'true');
    if (params?.seasonal) query.append('seasonal', 'true');
    if (params?.q) query.append('q', params.q);
    const qs = query.toString();
    return request<ApiProduct[]>(`/api/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (id: number) => request<ApiProduct>(`/api/products/${id}`),

  // Cart
  getCart: (phone: string) =>
    request<ApiCartItem[]>(`/api/cart?phone=${encodeURIComponent(phone)}`),
  addToCart: (item: ApiCartItem) =>
    request<ApiCartItem>('/api/cart', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  updateCartQuantity: (id: number, quantity: number) =>
    request<ApiCartItem>(`/api/cart/${id}?quantity=${quantity}`, { method: 'PUT' }),
  removeCartItem: (id: number) =>
    request<void>(`/api/cart/${id}`, { method: 'DELETE' }),
  clearCart: (phone: string) =>
    request<void>(`/api/cart/clear?phone=${encodeURIComponent(phone)}`, { method: 'DELETE' }),

  // Addresses
  getAddresses: (phone: string) =>
    request<ApiAddress[]>(`/api/addresses?phone=${encodeURIComponent(phone)}`),
  addAddress: (address: ApiAddress) =>
    request<ApiAddress>('/api/addresses', {
      method: 'POST',
      body: JSON.stringify(address),
    }),
  deleteAddress: (id: number) =>
    request<void>(`/api/addresses/${id}`, { method: 'DELETE' }),

  // Orders
  getOrders: (phone: string) =>
    request<any[]>(`/api/orders?phone=${encodeURIComponent(phone)}`),
  placeOrder: (order: any) =>
    request<any>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    }),

  // Profile
  getProfile: (phone: string) =>
    request<any>(`/api/profile?phone=${encodeURIComponent(phone)}`),
  getProfileStats: (phone: string) =>
    request<{ totalOrders: number; totalSavings: number; totalReviews: number; savedItems: number }>(
      `/api/profile/stats?phone=${encodeURIComponent(phone)}`
    ),
  sendOrderAvailabilityCheck: (orderId: number) =>
    request<any>(`/api/orders/${orderId}/send-availability-check`, { method: 'POST' }),
  updateProfile: (profile: any) =>
    request<any>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),
  updateLanguage: (phone: string, language: string) =>
    request<any>(
      `/api/profile/language?phone=${encodeURIComponent(phone)}&language=${encodeURIComponent(language)}`,
      { method: 'PUT' }
    ),

  // Support
  getFaqs: () => request<ApiFaq[]>('/api/faqs'),
  createSupportTicket: (ticket: { userPhone: string; subject: string; message: string }) =>
    request<any>('/api/support/tickets', {
      method: 'POST',
      body: JSON.stringify(ticket),
    }),
};
