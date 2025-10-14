export type SiteSettings = {
  storeName: string;
  heroImage?: { url: string; width: number; height: number };
  backgroundImage?: { url: string; width: number; height: number };
  logoImage?: { url: string; width: number; height: number };
  instagramUrl?: string;
  tiktokUrl?: string;
  phone?: string;
  address?: string;
  businessHours?: string; // HTML (rich text)
};

export type TopFeeds = {
  instagramPosts?: { url: string }[];
  tiktokIds?: { videoId: string }[];
};

