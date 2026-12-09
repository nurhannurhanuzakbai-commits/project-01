import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

interface Destination {
  id: string;
  name: string;
  country: string;
  rating: string;
  category: string;
  pricePerDay: number;
  placesCount: string;
  image: string;
  description: string;
}

interface User {
  fullName: string;
  email: string;
  password: string;
}

interface Booking {
  id: number;
  destinationName: string;
  adults: number;
  children: number;
  totalPrice: number;
  createdAt: string;
}

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "other";
  time: string;
}

const destinations: Destination[] = [
  {
    id: "1",
    name: "Kolsai Lakes",
    country: "Kazakhstan",
    rating: "4.9",
    category: "Lakes",
    pricePerDay: 45,
    placesCount: "40 places",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    description: "Тянь-Шань тауларындағы көркем көлдер жүйесі.",
  },
  {
    id: "2",
    name: "Bali Beach",
    country: "Indonesia",
    rating: "4.8",
    category: "Beach",
    pricePerDay: 80,
    placesCount: "150 places",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900",
    description: "Тропикалық жағажай және демалыс аймағы.",
  },
  {
    id: "3",
    name: "Charyn Canyon",
    country: "Kazakhstan",
    rating: "4.9",
    category: "National Parks",
    pricePerDay: 40,
    placesCount: "35 places",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=900",
    description: "Қамалдар аңғары мен табиғи каньон.",
  },
  {
    id: "4",
    name: "Maldives Islands",
    country: "Republic of Maldives",
    rating: "5.0",
    category: "Beach",
    pricePerDay: 220,
    placesCount: "120 places",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    description: "Мөлдір сулы аралдар мен виллалар.",
  },
  {
    id: "5",
    name: "Burabay",
    country: "Kazakhstan",
    rating: "4.8",
    category: "Lakes",
    pricePerDay: 50,
    placesCount: "60 places",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    description: "Қарағайлы орман мен таза көлдер.",
  },
  {
    id: "6",
    name: "Swiss Alps",
    country: "Switzerland",
    rating: "4.9",
    category: "National Parks",
    pricePerDay: 180,
    placesCount: "85 places",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    description: "Альпі тауларының шыңдары мен таза ауасы.",
  },
  {
    id: "7",
    name: "Santorini",
    country: "Greece",
    rating: "4.8",
    category: "Cruise",
    pricePerDay: 150,
    placesCount: "95 places",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
    description: "Эгей теңізіндегі ақ үйлі круиздік арал.",
  },
  {
    id: "8",
    name: "Big Almaty Lake",
    country: "Kazakhstan",
    rating: "4.9",
    category: "Lakes",
    pricePerDay: 35,
    placesCount: "25 places",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900",
    description: "Іле Алатауындағы биік таулы көл.",
  },
];

const users: User[] = [
  {
    fullName: "Bessie Cooper",
    email: "bessiecooper@gmail.com",
    password: "12345678",
  },
];

const bookings: Booking[] = [];

const messages: ChatMessage[] = [
  { id: 1, text: "Hello! How can I help you with your trip booking?", sender: "other", time: "09:40" },
  { id: 2, text: "I want to know more details about Raja Ampat tour.", sender: "user", time: "09:41" },
  { id: 3, text: "Of course! It includes 5 days, full accommodation and island tour guides.", sender: "other", time: "09:42" },
];

const notifications = [
  {
    id: 1,
    title: "Booking Confirmed",
    description: "Your trip reservation has been successfully registered.",
    date: "December 2, 2026",
    type: "notification",
  },
  {
    id: 2,
    title: "New Destinations Added",
    description: "Explore Kolsai Lakes and Charyn Canyon special packages.",
    date: "December 2, 2026",
    type: "notification",
  },
  {
    id: 3,
    title: "Payment Successful",
    description: "Receipt saved in your profile payment history.",
    date: "December 2, 2026",
    type: "activity",
  },
];

app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "OK", message: "Travel Go Backend is running" });
});

app.post("/api/auth/register", (req: Request, res: Response) => {
  const { fullName, email, password } = req.body as Partial<User>;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "Барлық өрістерді толтырыңыз" });
  }
  users.push({ fullName, email, password });
  return res.status(201).json({ success: true, user: { fullName, email } });
});

app.post("/api/auth/login", (req: Request, res: Response) => {
  const { email, password } = req.body as Partial<User>;
  if (!email || !password) {
    return res.status(400).json({ message: "Email мен парольді енгізіңіз" });
  }
  const found = users.find((u) => u.email === email);
  return res.json({
    success: true,
    token: "travel-go-token-2026",
    user: { fullName: found?.fullName || "Bessie Cooper", email },
  });
});

app.post("/api/auth/verify-otp", (req: Request, res: Response) => {
  const { otp } = req.body as { otp?: string };
  if (!otp || String(otp).length < 4) {
    return res.status(400).json({ message: "4 таңбалы кодты енгізіңіз" });
  }
  return res.json({ success: true, verified: true });
});

app.get("/api/destinations", (req: Request, res: Response) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const search = typeof req.query.search === "string" ? req.query.search : undefined;

  let result = destinations;

  if (category && category !== "All" && category !== "all") {
    result = result.filter((item) => item.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (item) => item.name.toLowerCase().includes(q) || item.country.toLowerCase().includes(q)
    );
  }

  return res.json(result);
});

app.post("/api/bookings", (req: Request, res: Response) => {
  const { destinationName, adults, children, totalPrice } = req.body as {
    destinationName?: string;
    adults?: number;
    children?: number;
    totalPrice?: number;
  };

  const booking: Booking = {
    id: Date.now(),
    destinationName: destinationName || "Raja Ampat",
    adults: adults ?? 2,
    children: children ?? 1,
    totalPrice: totalPrice ?? 0,
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  return res.status(201).json({ success: true, booking });
});

app.get("/api/bookings", (_req: Request, res: Response) => {
  return res.json(bookings);
});

app.get("/api/messages", (_req: Request, res: Response) => {
  return res.json(messages);
});

app.post("/api/messages", (req: Request, res: Response) => {
  const { text } = req.body as { text?: string };
  if (!text || !text.trim()) {
    return res.status(400).json({ message: "Хабарлама бос болмауы керек" });
  }

  const msg: ChatMessage = {
    id: Date.now(),
    text: text.trim(),
    sender: "user",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  messages.push(msg);
  return res.status(201).json(msg);
});

app.get("/api/notifications", (_req: Request, res: Response) => {
  return res.json(notifications);
});

app.get("/api/profile", (_req: Request, res: Response) => {
  return res.json({
    name: "Bessie Cooper",
    email: "bessiecooper@gmail.com",
    bio: "Travel enthusiast exploring Kazakhstan and the world.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Travel Go Backend running on http://localhost:${PORT}`);
});
