"use client";

export interface ProfileMedia {
  avatarUrl: string | null;
  bannerUrl: string | null;
}

const STORAGE_KEY = "resikai_profile_media_v1";
const UPDATE_EVENT = "resikai-profile-media-updated";

export function loadProfileMedia(): ProfileMedia {
  if (typeof window === "undefined") {
    return { avatarUrl: null, bannerUrl: null };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { avatarUrl: null, bannerUrl: null };
    const parsed = JSON.parse(raw) as Partial<ProfileMedia>;
    return {
      avatarUrl: typeof parsed.avatarUrl === "string" ? parsed.avatarUrl : null,
      bannerUrl: typeof parsed.bannerUrl === "string" ? parsed.bannerUrl : null,
    };
  } catch {
    return { avatarUrl: null, bannerUrl: null };
  }
}

export function saveProfileMedia(partial: Partial<ProfileMedia>): ProfileMedia {
  const current = loadProfileMedia();
  const next: ProfileMedia = {
    avatarUrl:
      partial.avatarUrl !== undefined ? partial.avatarUrl : current.avatarUrl,
    bannerUrl:
      partial.bannerUrl !== undefined ? partial.bannerUrl : current.bannerUrl,
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: next }));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function subscribeProfileMedia(
  callback: (media: ProfileMedia) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback(loadProfileMedia());
  window.addEventListener(UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

/**
 * Compresses an uploaded image file to a manageable JPEG data URL
 * so it stores reliably in localStorage.
 */
export function compressImageFile(
  file: File,
  maxDimension: number = 900,
  quality: number = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak valid."));
      img.onload = () => {
        const scale = Math.min(
          1,
          maxDimension / Math.max(img.width, img.height)
        );
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result || ""));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}
