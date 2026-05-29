const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options?.headers as Record<string, string>) || {}),
  };

  // Add auth token if available (client-side only)
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('lestari_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.error || 'Terjadi kesalahan pada server');
  }

  return json;
}

// ============================================================
// Public API
// ============================================================

export const api = {
  // Products
  getProducts: (params?: { page?: number; limit?: number; category?: string; search?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.category) searchParams.set('category', params.category);
    if (params?.search) searchParams.set('search', params.search);
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/products${qs ? `?${qs}` : ''}`);
  },

  getProduct: (slug: string) =>
    fetchApi<ApiResponse<any>>(`/products/${slug}`),

  // Blog
  getBlogPosts: (params?: { page?: number; limit?: number; category?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.category) searchParams.set('category', params.category);
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/blog${qs ? `?${qs}` : ''}`);
  },

  getBlogPost: (slug: string) =>
    fetchApi<ApiResponse<any>>(`/blog/${slug}`),

  // Testimonials
  getTestimonials: () =>
    fetchApi<ApiResponse<any[]>>('/testimonials'),

  // Gallery
  getGallery: (category?: string) => {
    const qs = category ? `?category=${category}` : '';
    return fetchApi<ApiResponse<any[]>>(`/gallery${qs}`);
  },

  // Settings
  getSettings: () =>
    fetchApi<ApiResponse<Record<string, string>>>('/settings'),

  // Contact
  submitContact: (data: { name: string; email: string; phone?: string; message: string }) =>
    fetchApi<ApiResponse<any>>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Auth
  login: (email: string, password: string) =>
    fetchApi<ApiResponse<{ token: string; user: any }>>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getMe: () =>
    fetchApi<ApiResponse<any>>('/auth/me'),
};

// ============================================================
// Admin API
// ============================================================

export const adminApi = {
  // Dashboard
  getStats: () =>
    fetchApi<ApiResponse<any>>('/settings/dashboard/stats'),

  // Products
  getAllProducts: (params?: { page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/products/admin/all${qs ? `?${qs}` : ''}`);
  },

  createProduct: (data: any) =>
    fetchApi<ApiResponse<any>>('/products/admin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateProduct: (id: string, data: any) =>
    fetchApi<ApiResponse<any>>(`/products/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteProduct: (id: string) =>
    fetchApi<ApiResponse<any>>(`/products/admin/${id}`, {
      method: 'DELETE',
    }),

  // Blog
  getAllBlogPosts: (params?: { page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/blog/admin/all${qs ? `?${qs}` : ''}`);
  },

  createBlogPost: (data: any) =>
    fetchApi<ApiResponse<any>>('/blog/admin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateBlogPost: (id: string, data: any) =>
    fetchApi<ApiResponse<any>>(`/blog/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteBlogPost: (id: string) =>
    fetchApi<ApiResponse<any>>(`/blog/admin/${id}`, {
      method: 'DELETE',
    }),

  // Testimonials
  getAllTestimonials: () =>
    fetchApi<ApiResponse<any[]>>('/testimonials/admin/all'),

  createTestimonial: (data: any) =>
    fetchApi<ApiResponse<any>>('/testimonials/admin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateTestimonial: (id: string, data: any) =>
    fetchApi<ApiResponse<any>>(`/testimonials/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteTestimonial: (id: string) =>
    fetchApi<ApiResponse<any>>(`/testimonials/admin/${id}`, {
      method: 'DELETE',
    }),

  // Messages
  getMessages: (params?: { page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/contact/admin/messages${qs ? `?${qs}` : ''}`);
  },

  markMessageRead: (id: string) =>
    fetchApi<ApiResponse<any>>(`/contact/admin/messages/${id}/read`, {
      method: 'PATCH',
    }),

  deleteMessage: (id: string) =>
    fetchApi<ApiResponse<any>>(`/contact/admin/messages/${id}`, {
      method: 'DELETE',
    }),

  // Gallery
  createGalleryItem: (data: any) =>
    fetchApi<ApiResponse<any>>('/gallery/admin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  deleteGalleryItem: (id: string) =>
    fetchApi<ApiResponse<any>>(`/gallery/admin/${id}`, {
      method: 'DELETE',
    }),

  // Upload
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = typeof window !== 'undefined' ? localStorage.getItem('lestari_token') : '';
    const res = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Upload gagal');
    return json as ApiResponse<{ url: string; path: string; fileName: string; size: number }>;
  },

  // Settings
  updateSettings: (settings: { key: string; value: string }[]) =>
    fetchApi<ApiResponse<any>>('/settings/admin', {
      method: 'PUT',
      body: JSON.stringify({ settings }),
    }),

  // Transactions
  getTransactions: (params?: { page?: number; limit?: number; type?: string; month?: string; year?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.type) searchParams.set('type', params.type);
    if (params?.month) searchParams.set('month', params.month);
    if (params?.year) searchParams.set('year', params.year);
    const qs = searchParams.toString();
    return fetchApi<PaginatedResponse<any>>(`/transactions/admin${qs ? `?${qs}` : ''}`);
  },

  getTransactionSummary: (params?: { month?: string; year?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.month) searchParams.set('month', params.month);
    if (params?.year) searchParams.set('year', params.year);
    const qs = searchParams.toString();
    return fetchApi<ApiResponse<any>>(`/transactions/admin/summary${qs ? `?${qs}` : ''}`);
  },

  createTransaction: (data: any) =>
    fetchApi<ApiResponse<any>>('/transactions/admin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateTransaction: (id: string, data: any) =>
    fetchApi<ApiResponse<any>>(`/transactions/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteTransaction: (id: string) =>
    fetchApi<ApiResponse<any>>(`/transactions/admin/${id}`, {
      method: 'DELETE',
    }),
};

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getWhatsAppUrl(message: string): string {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6287839493744';
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
