import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "change-this-secret-before-production";
const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = join(__dirname, "data", "store.json");

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

const rooms = [
  { id: "deluxe", name: "Deluxe Room", price: 3500, description: "A serene room with warm interiors, premium bedding and garden views.", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900" },
  { id: "premium", name: "Premium Suite", price: 5500, description: "An expansive suite with a lounge, elegant bath and private balcony.", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=900" },
  { id: "royal", name: "Royal Suite", price: 8000, description: "Our finest residence, with a separate living room and bespoke butler service.", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900" },
];

const gallery = [
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200", alt: "Resort arrival" },
  { src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=900", alt: "Infinity pool" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900", alt: "Fine dining" },
  { src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=900", alt: "Premium suite" },
  { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900", alt: "Royal suite" },
];

const dining = [
  { name: "The Royal Table", cuisine: "Indian & International", description: "A grand all-day restaurant pairing regional produce with timeless recipes.", hours: "7:00 AM - 11:00 PM", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900" },
  { name: "The Courtyard", cuisine: "Mediterranean", description: "Fresh, vibrant plates served in a relaxed garden setting.", hours: "12:00 PM - 10:30 PM", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=900" },
  { name: "Skyline Bar", cuisine: "Cocktails & Small Plates", description: "Signature drinks and sunset views high above the resort.", hours: "5:00 PM - 1:00 AM", image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=900" },
];

async function readStore() {
  try {
    return JSON.parse(await readFile(DATA_FILE, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return { users: [], bookings: [], contacts: [] };
  }
}

async function writeStore(store) {
  await mkdir(dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, `${JSON.stringify(store, null, 2)}\n`);
}

function validateEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/rooms", (_req, res) => res.json({ rooms }));
app.get("/api/gallery", (_req, res) => res.json({ gallery }));
app.get("/api/dining", (_req, res) => res.json({ venues: dining }));

app.post("/api/auth/signup", async (req, res, next) => {
  try {
    const { name, email, phone = "", password } = req.body;
    if (!name || !validateEmail(email) || typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ message: "Provide a name, valid email and a password of at least 8 characters." });
    }
    const store = await readStore();
    if (store.users.some((user) => user.email === email.toLowerCase())) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    const user = { id: crypto.randomUUID(), name: name.trim(), email: email.toLowerCase(), phone: phone.trim(), passwordHash: await bcrypt.hash(password, 12), createdAt: new Date().toISOString() };
    store.users.push(user);
    await writeStore(store);
    const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
  } catch (error) { next(error); }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!validateEmail(email) || typeof password !== "string") {
      return res.status(400).json({ message: "Email and password are required." });
    }
    const store = await readStore();
    const user = store.users.find((item) => item.email === email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
  } catch (error) { next(error); }
});

app.post("/api/bookings", async (req, res, next) => {
  try {
    const { checkIn, checkOut, guests, roomId } = req.body;
    if (!checkIn || !checkOut || new Date(checkOut) <= new Date(checkIn)) {
      return res.status(400).json({ message: "Choose a valid check-in and check-out date." });
    }
    if (roomId && !rooms.some((room) => room.id === roomId)) {
      return res.status(400).json({ message: "The selected room is not available." });
    }
    const store = await readStore();
    const booking = { id: crypto.randomUUID(), checkIn, checkOut, guests: Number(guests) || 2, roomId: roomId || null, status: "enquiry", createdAt: new Date().toISOString() };
    store.bookings.push(booking);
    await writeStore(store);
    res.status(201).json({ message: "Availability enquiry received. Our reservations team will contact you.", booking });
  } catch (error) { next(error); }
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const { name, email, phone = "", subject, message } = req.body;
    if (!name || !validateEmail(email) || !subject || !message) {
      return res.status(400).json({ message: "Please complete all required fields." });
    }
    const store = await readStore();
    store.contacts.push({ id: crypto.randomUUID(), name: name.trim(), email: email.toLowerCase(), phone: phone.trim(), subject: subject.trim(), message: message.trim(), createdAt: new Date().toISOString() });
    await writeStore(store);
    res.status(201).json({ message: "Thank you. Your enquiry has been received." });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "The server could not complete the request." });
});

app.listen(PORT, () => console.log(`Royal Kings API listening on http://localhost:${PORT}`));
