export const BASE_URL = 'https://jsonplaceholder.typicode.com';

const DESTINATIONS = [
  {
    id: '1',
    name: 'Kolsai Lakes',
    country: 'Kazakhstan',
    rating: '4.9',
    category: 'Lakes',
    pricePerDay: 45,
    placesCount: '40 places',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
    description: 'Crystal clear alpine lakes surrounded by Tian Shan spruce forests.',
  },
  {
    id: '2',
    name: 'Bali Beach',
    country: 'Indonesia',
    rating: '4.8',
    category: 'Beach',
    pricePerDay: 80,
    placesCount: '95 places',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900',
    description: 'Golden sands, clear ocean waves, and tropical sunset views.',
  },
  {
    id: '3',
    name: 'Charyn Canyon',
    country: 'Kazakhstan',
    rating: '4.9',
    category: 'National Parks',
    pricePerDay: 40,
    placesCount: '32 places',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=900',
    description: 'Dramatic red rock formations in the Valley of Castles.',
  },
  {
    id: '4',
    name: 'Swiss Alps',
    country: 'Switzerland',
    rating: '5.0',
    category: 'National Parks',
    pricePerDay: 220,
    placesCount: '85 places',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
    description: 'Snow-capped mountain peaks, scenic trails, and alpine villages.',
  },
  {
    id: '5',
    name: 'Mediterranean Cruise',
    country: 'Greece & Italy',
    rating: '4.8',
    category: 'Cruise',
    pricePerDay: 160,
    placesCount: '54 places',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900',
    description: 'Coastal cruise across historic ports and sunny islands.',
  },
];

const MESSAGES = [
  { id: 1, text: 'Hello! How can I help you with your trip booking?', sender: 'other', time: '09:40' },
  { id: 2, text: 'I want to know more details about this tour.', sender: 'user', time: '09:41' },
  { id: 3, text: 'Sure! Dates, transfers, and local guides are all flexible.', sender: 'other', time: '09:42' },
];

const NOTIFICATIONS = [
  {
    id: 1,
    title: 'Booking Confirmed',
    description: 'Your trip reservation is ready in Expo preview.',
    date: 'December 2, 2026',
    type: 'notification',
  },
  {
    id: 2,
    title: 'New Destinations Added',
    description: 'Explore Kolsai Lakes, Charyn Canyon, and Swiss Alps.',
    date: 'December 2, 2026',
    type: 'notification',
  },
  {
    id: 3,
    title: 'Trip Saved',
    description: 'Activity recorded in your travel history.',
    date: 'December 2, 2026',
    type: 'activity',
  },
];

const PROFILE = {
  name: 'Bessie Cooper',
  email: 'bessiecooper@gmail.com',
  bio: 'Exploring mountains, coasts, and new cities with Travel Go.',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
};

let localBookings: any[] = [];

async function safeRequest<T>(path: string, fallback: T, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    clearTimeout(timer);
    return fallback;
  }
}

const register = async (payload: { fullName: string; email: string; password: string }) => {
  const res = await safeRequest<any>(
    '/users',
    { id: 1, ...payload },
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: payload.fullName,
        email: payload.email,
        password: payload.password,
      }),
    }
  );
  return { ok: true, user: { ...payload, ...res } };
};

const login = async (payload: { email: string; password: string }) => {
  const res = await safeRequest<any>(
    '/posts',
    { id: 1, ...payload },
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }
  );
  return { ok: true, user: { email: payload.email, ...res } };
};

export const travelApi = {
  register,
  registerUser: register,
  login,
  loginUser: login,

  verifyOtp: async (code: string) => {
    await safeRequest('/posts', { id: 1, code }, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    return { ok: true, code };
  },

  getDestinations: async (category = 'All', search = '') => {
    const filtered = DESTINATIONS.filter((item) => {
      const matchCat = !category || category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    await safeRequest('/posts?_limit=5', []);
    return filtered;
  },

  createBooking: async (payload: {
    destinationName: string;
    adults: number;
    children: number;
    totalPrice: number;
  }) => {
    const created = await safeRequest<any>(
      '/posts',
      { id: Date.now(), ...payload },
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    const bookingItem = {
      id: created?.id ?? Date.now(),
      ...payload,
    };
    localBookings = [bookingItem, ...localBookings];
    return { ok: true, booking: bookingItem };
  },

  getBookings: async () => {
    await safeRequest('/posts?_limit=3', []);
    return localBookings;
  },

  getMessages: async () => {
    await safeRequest('/comments?_limit=3', []);
    return MESSAGES;
  },

  sendMessage: async (text: string) => {
    const msg = {
      id: Date.now(),
      text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    await safeRequest('/comments', msg, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg),
    });
    return msg;
  },

  getNotifications: async () => {
    await safeRequest('/todos?_limit=3', []);
    return NOTIFICATIONS;
  },

  getProfile: async () => {
    const remoteUser = await safeRequest<any>('/users/1', null);
    if (remoteUser && remoteUser.name) {
      return {
        ...PROFILE,
        name: remoteUser.name,
        email: remoteUser.email || PROFILE.email,
      };
    }
    return PROFILE;
  },
};