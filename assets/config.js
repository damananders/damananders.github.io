/* ==========================================================================
   EDIT HERE: every download link on the site lives in this one file.
   Leave a url as "" and the page shows "Coming soon" instead of a button.
   ========================================================================== */
window.SITE = {
  discord: "https://discord.gg/U35dt6Qb2A",

  // The DMA Android app (the whole site as an installable app). Upload DMA.apk to the "apps-v1" GitHub release,
  // then put its real SHA-256 below. Leave downloadUrl "" to hide the "Get the app" button.
  dmaApp: {
    version: "1.0",
    downloadUrl: "https://github.com/damananders/damananders.github.io/releases/download/apps-v1/DMA.apk",
    sizeLabel: "28 MB",
    sha256: "22a13c051be3258ae6a2351d16b5493acc95e768db00a703b61e2a33c454fecd",
  },

  anyps: {
    version: "2.2",
    date: "2026-12-24",
    downloadUrl: "https://drive.google.com/file/d/14t06lwHZjoSul7FzOvVkkDVdokSZLTdt/view?usp=sharing",
    // AnyPS.exe on its own (about 11 MB). AnyPS's built-in updater (Settings > AnyPS version) downloads THIS,
    // compares "version" above with the installed one, and swaps itself. Any Google Drive share link works.
    // Leave "" and the updater falls back to pulling AnyPS.exe out of the full zip at downloadUrl.
    exeUrl: "https://damananders.com/anyps/AnyPS.exe",
    sizeLabel: "452 MB",    // e.g. "903 MB"
    sha256: "7dd57cd3672b98209ec30a83e2d606ae1064779c14821cd619cfe75ad73d465d",   // of AnyPS_V2.2_final.zip
    // 32-bit Windows edition (PSP only). Leave download32Url "" to hide the link on the page.
    download32Url: "https://drive.google.com/file/d/1hd1W0whJiq3s7Fypmg4lrHr6IsltnCFs/view?usp=sharing",
    version32: "1.05.1",
    size32Label: "17 MB",
    // Older releases, newest first. Add the outgoing build here when you publish a new one.
    oldBuilds: [
      { version: "2.1", date: "2026-11-12", url: "https://drive.google.com/file/d/1O5PrRaR56RP8d5SN9ixTLRW4U6U-C_Kw/view?usp=sharing" },
      { version: "1.05.1", date: "2026-11-11", url: "https://drive.google.com/file/d/1MMoMYCjYH7DGZf5JfJ5rlremEIPUDxdA/view?usp=sharing" },
      { version: "1.05", date: "2026-11-11", url: "https://drive.google.com/file/d/1Iz70eZ_8fQJ56GWuUZlDVe711DCgwCAV/view?usp=sharing" },
      { version: "1.04", date: "2026-11-10", url: "https://drive.google.com/file/d/1oeCnn8dW4SxLYS06BmRO3eHZlAhLptHq/view?usp=sharing" },
      { version: "1.03", date: "2026-11-09", url: "https://drive.google.com/file/d/1itBtMN1IkazBL4QoQWw6OjtXVeEyff9n/view?usp=sharing" },
      { version: "1.02", date: "2026-11-08", url: "https://drive.google.com/file/d/122nRFK2tS5vmbod39q3jqMwcT89RAVm_/view?usp=drive_link" },
      { version: "1.0", date: "2026-11-07", url: "https://drive.google.com/file/d/1WTz6VA1pCxiSANa9F9x6i9o4d-274HyM/view?usp=drive_link" },
    ],
  },

  // AndersMod Studio (andersmod/): leave downloadUrl "" to show "Coming soon".
  // Upload the zip (Google Drive "Anyone with the link", or another host), paste its link here.
  andersmod: {
    version: "0.7.3",
    date: "2026-12-02",
    // GitHub Release asset. It only works once the v0.7.3 release exists with this exact file attached.
    downloadUrl: "https://github.com/damananders/AndersLiveModStudio/releases/download/v0.7.3/AndersModStudio-0.7.3-public.zip",
    releasesUrl: "https://github.com/damananders/AndersLiveModStudio/releases",
    host: "Hosted on GitHub", // shown next to the button
    sizeLabel: "58 MB",
    sha256: "ac61bce449529eb6ad8ed23646a258066dfdaa4e0488a4acfb0f3de028a61d52",   // of AndersModStudio-0.7.3-public.zip
  },

  // Ramses (ramses/): leave downloadUrl "" to show "Coming soon".
  ramses: {
    version: "1.0.21",
    date: "2026-12-02",
    // GitHub Release asset (v1.0.21; checksum of the release-build zip).
    downloadUrl: "https://github.com/damananders/Ramses/releases/download/v1.0.21/Ramses-1.0.21-win-x64.zip",
    releasesUrl: "https://github.com/damananders/Ramses/releases/tag/v1.0.21",
    host: "Hosted on GitHub",
    sizeLabel: "75 MB",
    sha256: "f958c2247d1cb382e4042bb6d647a2aa678f310bd3691aebe30f1378ce3fe7fc",   // of Ramses-1.0.21-win-x64.zip
    // Android app. Download it from the same v1.0.21 GitHub release as the desktop app.
    android: {
      version: "1.0.21",
      downloadUrl: "https://github.com/damananders/Ramses/releases/download/v1.0.21/Ramses-mobile-1.0.21.apk",
      sizeLabel: "62 MB",
      sha256: "6e56e1912f286c57d7d2caf3b8b012890db3efb1665e3b88865f3bc3a9ba6bed",   // of Ramses-mobile-1.0.21.apk
    },
  },

  // DMA Web Studio (webstudio/): leave downloadUrl "" to show "Coming soon". Source is private; releases only.
  webstudio: {
    version: "0.1.0",
    date: "2026-11-26",
    downloadUrl: "https://github.com/damananders/DMAWebStudio/releases/download/v0.1.0/DMAWebStudio-0.1.0-win-x64.zip",
    releasesUrl: "https://github.com/damananders/DMAWebStudio/releases/tag/v0.1.0",
    host: "Hosted on GitHub",
    sizeLabel: "73 MB",
    sha256: "ff8d5b8297d106c9402652b13350eb24a8afb35c3d409b7509008d1d5a191a5e",   // of DMAWebStudio-0.1.0-win-x64.zip
  },

  // Restorations & Reproductions (restorations/): one entry per restored game. Leave downloadUrl "" to show
  // "Coming soon". Kits never contain game files: players bring their own copy.
  restorations: {
    mho: {
      name: "MHO Offline Kit",
      version: "1.0",
      date: "",
      downloadUrl: "",
      notesUrl: "",
      host: "",
      sizeLabel: "",
      sha256: "",
    },
    gci: { name: "", version: "", date: "", downloadUrl: "", notesUrl: "", host: "", sizeLabel: "", sha256: "" },
  },

  // Personal Vault: the owner's own backups. Keep each Drive file's sharing
  // set to "Restricted" so only the owner's Google account can open it.
  // icon: "star" | "crystal" | "skull" | "disc" (see ICONS in vault/index.html)
  vault: {
    list: [
      { title: "Toy Story Retro Roundup", icon: "star", platform: "PC recomp", blurb: "Portable build with the PS1 additions, ultrawide and per-game rebinding.", url: "https://drive.google.com/file/d/1AhNaY8lvoET3-dZKeihm0D9-tHV44moa/view?usp=drive_link" },
      { title: "Dissidia Final Fantasy", icon: "crystal", platform: "PSP recomp", blurb: "Native PC builds of Dissidia and Duodecim 012.", url: "https://drive.google.com/file/d/1sh6hWeJC0vYFgE7hLLEo3iAJl1W4NNsD/view?usp=drive_link" },
      { title: "LET IT DIE", icon: "skull", platform: "PC standalone", blurb: "Standalone build that runs without Steam, with the mod menus.", url: "https://drive.google.com/file/d/1YEXsUo37KMz2njtrTjz1K2qShEE2gwL4/view?usp=drive_link" },
    ],
  },
};
