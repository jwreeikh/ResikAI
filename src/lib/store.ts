import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { DatabaseSchema, DropoffLocation } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

const DEFAULT_LOCATIONS: DropoffLocation[] = [
  {
    id: "loc-1",
    name: "Bank Sampah Induk Hijau Lestari",
    locationType: "Bank Sampah",
    acceptedCategories: ["Anorganik", "Organik"],
    address: "Jl. Merdeka Raya No. 45, Kec. Sukamaju",
    city: "Kota Anda",
    mapsUrl: "https://www.google.com/maps/search/Bank+Sampah+terdekat",
    operatingHours: "Senin–Sabtu, 08.00–16.00 WIB",
    phone: "0812-3456-7890",
  },
  {
    id: "loc-2",
    name: "TPS3R Mandiri Sejahtera",
    locationType: "TPS3R",
    acceptedCategories: ["Organik", "Anorganik", "Residu"],
    address: "Jl. Raya Lingkungan Asri No. 12",
    city: "Kota Anda",
    mapsUrl: "https://www.google.com/maps/search/TPS3R+terdekat",
    operatingHours: "Setiap Hari, 07.00–17.00 WIB",
    phone: "0813-9876-5432",
  },
  {
    id: "loc-3",
    name: "Dropbox Limbah B3 & Elektronik DLH",
    locationType: "Dropbox B3",
    acceptedCategories: ["B3"],
    address: "Area Kantor Dinas Lingkungan Hidup / Pusat Kota",
    city: "Kota Anda",
    mapsUrl:
      "https://www.google.com/maps/search/Dropbox+limbah+B3+elektronik+terdekat",
    operatingHours: "Senin–Jumat, 08.00–15.00 WIB",
    phone: "0811-2233-4455",
  },
  {
    id: "loc-4",
    name: "Pengepul Minyak Jelantah & Limbah Khusus",
    locationType: "Pengepul Khusus",
    acceptedCategories: ["B3", "Residu"],
    address: "Jl. Koperasi Warga No. 8 (Layanan Jemput Tersedia)",
    city: "Kota Anda",
    mapsUrl:
      "https://www.google.com/maps/search/pengepul+minyak+jelantah+terdekat",
    operatingHours: "Senin–Sabtu, 09.00–17.00 WIB",
    phone: "0857-1122-3344",
  },
];

function createSeedDatabase(): DatabaseSchema {
  const now = new Date().toISOString();
  return {
    users: [
      {
        id: "user-admin-1",
        name: "Admin ResikAI",
        email: "admin@resikai.id",
        passwordHash: hashPassword("admin1234"),
        role: "admin",
        city: "Kota Anda",
        createdAt: now,
      },
      {
        id: "user-demo-1",
        name: "Warga Demo",
        email: "warga@resikai.id",
        passwordHash: hashPassword("warga1234"),
        role: "user",
        city: "Kota Anda",
        createdAt: now,
      },
    ],
    sessions: [],
    scanHistories: [],
    dropoffLocations: DEFAULT_LOCATIONS,
  };
}

export function readDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    if (!raw.trim()) {
      const seed = createSeedDatabase();
      fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
      return seed;
    }
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : createSeedDatabase().users,
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      scanHistories: Array.isArray(parsed.scanHistories)
        ? parsed.scanHistories
        : [],
      dropoffLocations:
        Array.isArray(parsed.dropoffLocations) &&
        parsed.dropoffLocations.length > 0
          ? parsed.dropoffLocations
          : DEFAULT_LOCATIONS,
    };
  } catch {
    const seed = createSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export function writeDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}
