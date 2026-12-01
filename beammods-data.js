// ============================================================================
// BEAMMODS SHARED DATA STORE
// Upload this file alongside index.html, updates.html, and admin.html on GitHub
// ============================================================================

const DEFAULT_BEAMMODS_DATA = {
  mods: [
    {
      id: "mod-1",
      title: "BMW 3 Series E46 Coupe",
      author: "Dieyy",
      category: "cars",
      gameVersion: "0.39",
      size: "1.1 GB",
      version: "v1.1",
      rating: "2.0",
      downloads: "277",
      isNew: true,
      isTrending: false,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "High detail BMW E46 coupe featuring dynamic crumple deformation, custom dual-exhaust acoustics, and interactive digital interior dials."
    },
    {
      id: "mod-2",
      title: "2019 Suzuki Jimny 2-Door",
      author: "Flanje (NMG)",
      category: "trucks",
      gameVersion: "0.38+",
      size: "179 MB",
      version: "v2.0",
      rating: "4.8",
      downloads: "209",
      isNew: true,
      isTrending: false,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Offroad crawler featuring realistic solid axle physics, custom bullbars, lift kits, and terrain tuning."
    },
    {
      id: "mod-3",
      title: "Meo's 8.4L V10-Revamped",
      author: "Meo",
      category: "other",
      gameVersion: "0.38+",
      size: "18 MB",
      version: "v2.6",
      rating: "4.9",
      downloads: "286",
      isNew: true,
      isTrending: false,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "High output 8.4L V10 engine module compatible across vanilla BeamNG chassis. Includes twin turbo sound modules."
    },
    {
      id: "mod-4",
      title: "2026-2027 Chrysler Pacifica",
      author: "Spadie",
      category: "cars",
      gameVersion: "0.39",
      size: "30 MB",
      version: "v1.1",
      rating: "5.0",
      downloads: "284",
      isNew: true,
      isTrending: false,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Modern luxury minivan mod complete with detailed infotainment screen textures and realistic suspension dynamics."
    },
    {
      id: "mod-5",
      title: "BMW F87 M2",
      author: "RoyalRenderings",
      category: "cars",
      gameVersion: "0.40",
      size: "410 MB",
      version: "v1.5",
      rating: "5.0",
      downloads: "879",
      isNew: false,
      isTrending: false,
      isSpotlight: true,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Carplay updated to the newest touchscreen version. All lighting reworked for modern builds. Police config crash fixed. Carplay audio system reworked."
    },
    {
      id: "mod-6",
      title: "[BETA] Audi A/S/RS 5",
      author: "Phaien",
      category: "cars",
      gameVersion: "0.39",
      size: "351 MB",
      version: "v1.2",
      rating: "5.0",
      downloads: "1.4k",
      isNew: false,
      isTrending: true,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Detailed beta model release for Audi RS5 with dynamic lighting and high-rev engine sounds."
    },
    {
      id: "mod-7",
      title: "A90 Supra",
      author: "RedlineAuto",
      category: "cars",
      gameVersion: "0.40",
      size: "493 MB",
      version: "v3.0.5",
      rating: "4.9",
      downloads: "1.3k",
      isNew: false,
      isTrending: true,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Comprehensive A90 Supra pack featuring custom tuning kits, realistic gear ratios, and aggressive exhaust notes."
    },
    {
      id: "mod-8",
      title: "WeatherFX Rain Mod",
      author: "RoyalRenderings",
      category: "other",
      gameVersion: "0.40",
      size: "55 MB",
      version: "v1.0.1",
      rating: "4.0",
      downloads: "1.3k",
      isNew: false,
      isTrending: true,
      isSpotlight: false,
      image: "",
      gallery: [],
      beforeImage: "",
      downloadUrl: "https://discord.gg/whUdZ2gTTe",
      desc: "Immersive weather simulation system adding dynamic rain windshield effects and wet pavement physics."
    }
  ],
  updates: [
    {
      id: "upd-1",
      title: "🔍 Search, mod count, members",
      date: "30 Nov 2026",
      tag: "FEATURE",
      items: [
        "The search bar filters every mod card on the home page by name, creator, or type.",
        "The Mods number is the number of mod cards on the home page. It is not a guess.",
        "Members is the live Discord server count. If you see a dash, Discord is rate-limiting that browser. Refresh after a minute.",
        "Only the team uploads mods for now."
      ]
    },
    {
      id: "upd-2",
      title: "🔥 BeamMods look",
      date: "30 Nov 2026",
      tag: "DESIGN",
      items: [
        "Orange and black theme with the BeamMods logo.",
        "Home page sections: latest mods, mod of the day, and trending.",
        "The testing section was removed."
      ]
    }
  ]
};

function getBeamModsData() {
  try {
    const saved = localStorage.getItem("beammods_store_v1");
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn("Storage fallback active:", e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_BEAMMODS_DATA));
}

function saveBeamModsData(data) {
  localStorage.setItem("beammods_store_v1", JSON.stringify(data));
}
