export type UserRole = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  city: string;
  createdAt: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  city: string;
  createdAt: string;
}

export interface Session {
  token: string;
  userId: string;
  expiresAt: string;
}

export type WasteCategory = "Organik" | "Anorganik" | "Residu" | "B3";
export type RiskLevel = "Rendah" | "Sedang" | "Tinggi";

export interface WasteAnalysisResult {
  isValidWaste: boolean;
  invalidReason?: string;
  wasteName: string;
  category: WasteCategory;
  riskLevel: RiskLevel;
  decompositionTime: string;
  impactAnalysis: string;
  safetyWarning: string;
  canSelfProcess: boolean;
  solutionSummary: string;
  processingSteps: string[];
  doList: string[];
  dontList: string[];
  fallbackReason: string;
  isDemoMode?: boolean;
}

export interface ScanHistoryItem {
  id: string;
  userId: string;
  note: string;
  imagePreview?: string;
  analysis: WasteAnalysisResult;
  createdAt: string;
}

export interface DropoffLocation {
  id: string;
  name: string;
  locationType: "Bank Sampah" | "TPS3R" | "Dropbox B3" | "Pengepul Khusus";
  acceptedCategories: WasteCategory[];
  address: string;
  city: string;
  mapsUrl: string;
  operatingHours: string;
  phone: string;
}

export interface DatabaseSchema {
  users: User[];
  sessions: Session[];
  scanHistories: ScanHistoryItem[];
  dropoffLocations: DropoffLocation[];
}
