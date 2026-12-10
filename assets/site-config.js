/* Site settings for the hub and its pages. Safe to edit by hand.
 *
 * NOTE: assets/config.js is a different file. The AnyPS app's built-in updater reads it,
 * so it stays exactly as the AnyPS release process writes it. Everything new lives here.
 * Blank values mean "feature stays hidden until filled in".
 */
window.SITE_EXTRA = {
  /* ---- Social header buttons ---- */
  twitch: {
    channel: "damananders_ttv",
    // "auto" asks a public lookup whether the channel is live. true / false forces it.
    live: "auto",
  },
  discord: {
    invite: "U35dt6Qb2A",   // the code at the end of the invite link
    showCount: true,        // member count on the Discord button
  },
  kofi: {
    url: "https://damananders.com/support/",   // donations are on-site now; this points at the Support page
    // The monthly goal is tracked live on the Support page (donation_progress RPC) and resets on the 1st.
    // Left null on purpose so no stale, hand-kept number can show in the header or dashboard.
    goal: null,
  },

  /* ---- AndersCraft ---- */
  anderscraft: {
    // Read-only status endpoint: drives the Online/Offline pip on each realm card (and, if the
    // endpoint also returns counts/leaderboard, those widgets). Blank = those stay hidden.
    // Served by status.php next to the sign-up service on the same ngrok tunnel; the realm pips
    // appear once it answers and go quiet if the PC/tunnel is down (same as the sign-up pip).
    statusUrl: "https://banish-amends-useable.ngrok-free.dev/status.php",
    // Only used by the hub card's "Sign-ups open" chip. Keep the same as apiUrl in anderscraft/index.html.
    apiUrl: "https://banish-amends-useable.ngrok-free.dev/register.php",
  },

  /* ---- AnyPS ---- */
  anyps: {
    // SHA-256 of the files behind the download buttons. Blank = no checksum line is shown.
    sha256: "",
    sha256_32: "",
    // GitHub repo that hosts AnyPS releases, as "owner/name". Blank = Drive links from config.js are used
    // and the download counter stays hidden.
    githubRepo: "",
  },

  /* ---- Personal Vault ---- */
  vault: {
    // Optional cosmetic passphrase. Put the SHA-256 (hex) of your phrase here to turn the gate on.
    // It only hides the page from casual visitors; the real protection is Drive's Restricted sharing.
    passphraseSha256: "efb95ae9740cfd27eddad452389f1719f63cd2dc181dfb50c58e3750c8ad5380",
    // The Vault card is hidden on the hub until this browser has opened the site once with ?owner
    hideOnHub: true,
  },

  /* ---- PS Locker (/locker/, reached with a code from the hidden mark at the bottom of the hub) ----
     My own backups, shown as a little "store". Keep every Drive item on "Restricted" sharing: that is the real lock.

     HOW IT WORKS
       Each entry in `categories` is one shelf in the store (BIOS, PS1, PS2, ...). The front page shows a card
       per category with its blurb and stats; clicking a card opens that category's page.
       A category is one of two kinds:
         mode:"pack" — ONE download that contains many games (that's how PS1 is stored). The category page shows
                       the single download button plus a browsable list of every game inside, with info on each.
         mode:"list" — each game/dump is uploaded SEPARATELY, so it's its own clickable download. Use this for
                       BIOS, PS2, PSP, PS3, Vita. Each entry can carry its own DLC list.
       Fields:
         id       short slug used in the URL (?c=ps2) — keep it stable once linked.
         name     shelf title shown on the card and page.
         console  small label under the title (e.g. "PlayStation 2").
         icon     one of: bios, ps1, ps2, psp, ps3, vita, disc, handheld (just picks the drawing).
         blurb    one or two sentences on what this shelf is.
         size     total download size as text ("42 GB"); used for the stat and for sorting. Optional for lists
                  (it'll add up the entries' sizes instead).
         url      pack mode only: the one Drive link for the whole pack.
         games[]  pack mode: { name, year, region, genre, note, dlc:[{name}] }  (name is required)
         entries[] list mode: { name, url, size, year, region, genre, note, dlc:[{name, url, size}] }
         added    optional date on any game/entry ("2026-11-13"): shows a NEW badge for ~3 weeks and a
                  dot on the shelf card. The storefront also shows a whole-library tally (titles + size).
         image    optional cover image, on a category (shows on its shelf card) or on any game/entry (shows as
                  a cover on that item's card). Use an https:// URL or a root path like "/assets/og/foo.jpg".
                  No image = the drawn icon as before; a broken image quietly falls back too.
       DLC names are auto-cleaned on screen, so you can paste the raw package name (serial numbers and
       [BRACKETED] codes are stripped to a readable title). url:"" anywhere = shows "Link not added yet".
       Downloads shown on the cards are a private per-browser tally of your own opens — handy, not analytics. */
  locker: {
    intro: "My own system files and game backups, kept off-site so I can pull them back from anywhere. Private shelves — pick one to browse.",
    categories: [
      {
        id: "anderscraft", name: "AndersCraft", console: "WoW 3.3.5a client", icon: "disc", mode: "list",
        image: "/assets/og/anderscraft.jpg",
        blurb: "My ready-to-play World of Warcraft 3.3.5a (Wrath of the Lich King) client, set up for the AndersCraft private server. Unzip and run.",
        entries: [
          { name: "AndersCraft client (WotLK 3.3.5a)", genre: "MMORPG", year: 2010, size: "23.35 GB", added: "2026-11-15",
            note: "Full WotLK 3.3.5a (build 12340) client for AndersCraft. Unzip and launch Wow.exe.",
            image: "/assets/og/anderscraft.jpg",
            url: "https://drive.google.com/file/d/1XeyrgjUSD5PfMDavzps024Hpvpg32IEv/view?usp=drive_link" },
        ],
      },
      {
        id: "restorations", name: "Restorations", console: "Full offline builds", icon: "disc", mode: "list",
        blurb: "My own complete, ready-to-play copies of shut-down online games, with the server and my mods built in. Unzip and play.",
        entries: [
          { name: "Marvel Heroes Omega (Offline, all-in-one)", genre: "Action RPG", year: 2017, size: "16.8 GB", added: "2026-12-10",
            note: "Final build 1.52.0.1700 with the built-in local server, progression mode, Admin account and the F7 / !andersmenu mod menu. Starts on a fresh save. Unzip (7-Zip) and run Play Marvel Heroes Omega.",
            url: "https://drive.google.com/file/d/1EtHzgEO7BsvD0VXj5kjuhWWwwzcXZX7x/view?usp=sharing" },
        ],
      },
      {
        id: "bios", name: "System Files", console: "BIOS & Firmware", icon: "bios", mode: "list",
        blurb: "BIOS and firmware dumped from my own consoles. Needed to boot the games in an emulator.",
        entries: [
          { name: "PlayStation BIOS set", size: "2 MB", note: "PS1 region BIOS (SCPH-xxxx).", url: "https://drive.google.com/file/d/1GVubmlchUBJHizTVjjkYwlXVXw7xcC1p/view?usp=sharing" },
          // Add PS2 / PSP / PS3 / Vita firmware dumps here, each its own link:
          // { name: "PS2 BIOS set", size: "4 MB", note: "...", url: "https://drive.google.com/file/d/.../view?usp=sharing" },
        ],
      },
      {
        id: "ps1", name: "PlayStation 1", console: "PlayStation", icon: "ps1", mode: "pack",
        blurb: "My PS1 library in one archive. Download the pack, then everything below is inside it.",
        size: "1.9 GB", // total pack size, e.g. "40 GB"
        url: "https://drive.google.com/file/d/1jCCjTKj4cLumR0Q2f-NyTntzVBwJfBL5/view?usp=sharing",
        games: [
          { name: "Soul Blade", year: 1997, region: "NTSC-U", genre: "Fighting" },
          { name: "The Legend of Dragoon", year: 2000, region: "NTSC-U", genre: "RPG", note: "4 discs." },
          { name: "Crash Team Racing", year: 1999, region: "NTSC-U", genre: "Racing" },
          { name: "Castlevania: Symphony of the Night", year: 1997, region: "NTSC-U", genre: "Metroidvania" },
        ],
      },
      {
        id: "ps2", name: "PlayStation 2", console: "PlayStation 2", icon: "ps2", mode: "list",
        blurb: "PS2 backups, each uploaded on its own so you can grab just what you want.",
        entries: [
          { name: "Grand Theft Auto: San Andreas", year: 2004, region: "NTSC-U", genre: "Action-Adventure", size: "4.19 GB", url: "https://drive.google.com/file/d/1ffm3NHJZvGqoYNlMeVw2DtVr2g3ysizy/view?usp=drive_link" },
          { name: "Bully", year: 2006, region: "NTSC-U", genre: "Action-Adventure", size: "4.32 GB", url: "https://drive.google.com/file/d/1XAVyOImVFcKBNidWeSz9R-knadcolKjq/view?usp=drive_link" },
          { name: "The Godfather", year: 2006, region: "NTSC-U", genre: "Action-Adventure", size: "4 GB", url: "https://drive.google.com/file/d/1Hty-k2lLIbMmzHCDpmEGlPIyVrWCVS7s/view?usp=drive_link" },
          { name: "The Simpsons: Hit & Run", year: 2003, region: "NTSC-U", genre: "Action", size: "2.01 GB", url: "https://drive.google.com/file/d/1oEamgu8y7FhmGdAurUxJGlByqX4Vgmsj/view?usp=drive_link" },
          { name: "We Love Katamari", year: 2005, region: "NTSC-U", genre: "Puzzle", size: "3.31 GB", url: "https://drive.google.com/file/d/1doMCxKCBPI3xEFaxQ7RhTIBRV0DJ8_Sh/view?usp=drive_link" },
          { name: "SoulCalibur II", year: 2003, region: "NTSC-U", genre: "Fighting", size: "4.05 GB", url: "https://drive.google.com/file/d/1iUVaGwbJMQ6IAHW70NJiAAL4ar1oRQq8/view?usp=drive_link" },
          { name: "SoulCalibur III", year: 2005, region: "NTSC-U", genre: "Fighting", size: "4.04 GB", url: "https://drive.google.com/file/d/1hVroDEMj6m1suo-LIULgIkP_dEY6IsOK/view?usp=drive_link" },
          { name: "The Lord of the Rings: The Fellowship of the Ring", year: 2002, region: "NTSC-U", genre: "Action-Adventure", size: "2.24 GB", url: "https://drive.google.com/file/d/1x_1hSRiTniXR1ndYvIOpyO2515ahf8y1/view?usp=drive_link" },
          { name: "The Lord of the Rings: The Two Towers", year: 2002, region: "NTSC-U", genre: "Action", size: "3.83 GB", url: "https://drive.google.com/file/d/1FOxIdL6jmdKPy3VSuKSI9qKdvAhPzq12/view?usp=drive_link" },
          { name: "The Lord of the Rings: The Return of the King", year: 2003, region: "NTSC-U", genre: "Action", size: "4.24 GB", url: "https://drive.google.com/file/d/1iPTKkFIWcg7oe9v8O2xmN7RjVZNEMnzn/view?usp=drive_link" },
          { name: "The Lord of the Rings: The Third Age", year: 2004, region: "NTSC-U", genre: "RPG", size: "4.28 GB", url: "https://drive.google.com/file/d/1dp69I86cPwWAbcwEglvoRViauw1L488b/view?usp=drive_link" },
          { name: "Family Guy: The Video Game", year: 2006, region: "NTSC-U", genre: "Action", size: "3.09 GB", url: "https://drive.google.com/file/d/1epMB0NqRXvYnC0Fhquc8rP_mpE8XoAJS/view?usp=drive_link" },
          { name: "The Fairly OddParents: Breakin' da Rules", year: 2003, region: "NTSC-U", genre: "Platformer", size: "2.38 GB", url: "https://drive.google.com/file/d/1sIV4VUu_VQwS0Z_iOqb-OpwGYaTB0nI-/view?usp=drive_link" },
          { name: "Wrath Unleashed", year: 2004, region: "NTSC-U", genre: "Fighting", size: "3.71 GB", url: "https://drive.google.com/file/d/1_c5-LdSXvUI9E0f91dpARgZWXZOrdl3C/view?usp=drive_link" },
          { name: "Whiplash", year: 2003, region: "NTSC-U", genre: "Platformer", size: "3.49 GB", url: "https://drive.google.com/file/d/1x6QTBNMi_CFbkV0l5OLJfseu6pqAzuJW/view?usp=drive_link" },
          { name: "Disney's Meet the Robinsons", year: 2007, region: "NTSC-U", genre: "Action", size: "1.48 GB", url: "https://drive.google.com/file/d/1mk6mfLAkrOmch4C1V7r4aMM0QdYYU9M9/view?usp=drive_link" },
          { name: "Wallace & Gromit in Project Zoo", year: 2003, region: "NTSC-U", genre: "Platformer", size: "2.37 GB", url: "https://drive.google.com/file/d/1o2oJq-EaWtx6ZiYtRUBnd16It1jArvzC/view?usp=drive_link" },
          { name: "Wallace & Gromit: The Curse of the Were-Rabbit", year: 2005, region: "NTSC-U", genre: "Action-Adventure", size: "3.87 GB", url: "https://drive.google.com/file/d/1dIm85ERvPcRYcs7mrko490nayFErt40m/view?usp=drive_link" },
          { name: "Tom and Jerry: War of the Whiskers", year: 2002, region: "NTSC-U", genre: "Fighting", size: "552.3 MB", url: "https://drive.google.com/file/d/1-g-hKxvX-85vjfujknnNBpAl12m8we2W/view?usp=drive_link" },
          { name: "Taz: Wanted", year: 2002, region: "NTSC-U", genre: "Platformer", size: "712.4 MB", url: "https://drive.google.com/file/d/1U737VuPAYa6rr3Dlu9iCBR2x6xPqh7dK/view?usp=drive_link" },
          { name: "Tak and the Power of Juju", year: 2003, region: "NTSC-U", genre: "Platformer", size: "2.82 GB", url: "https://drive.google.com/file/d/1KBYBwjDaRSC-3mz85mopAHGoYtsdQ615/view?usp=drive_link" },
          { name: "The Scorpion King: Rise of the Akkadian", year: 2002, region: "NTSC-U", genre: "Action", size: "1.21 GB", url: "https://drive.google.com/file/d/1gZOcn-XLuPqyBOSFpxOFWAK5K-e80J-_/view?usp=drive_link" },
          { name: "Scooby-Doo! Unmasked", year: 2005, region: "NTSC-U", genre: "Platformer", size: "1.16 GB", url: "https://drive.google.com/file/d/1DewNVHY4bLaPqczlys6DJG3pRDUwFKtS/view?usp=drive_link" },
          { name: "Scooby-Doo! Mystery Mayhem", year: 2004, region: "NTSC-U", genre: "Platformer", size: "3.29 GB", url: "https://drive.google.com/file/d/1z2lHQYVmik_jfrD2tdeUQNCifcxPVSZk/view?usp=drive_link" },
          { name: "Scooby-Doo! First Frights", year: 2009, region: "NTSC-U", genre: "Action", size: "2.46 GB", url: "https://drive.google.com/file/d/18cZzzKA1cw0xD7SPq0kI72GGaMQ0DJv7/view?usp=drive_link" },
          { name: "The Ant Bully", year: 2006, region: "NTSC-U", genre: "Platformer", size: "1.18 GB", url: "https://drive.google.com/file/d/1vpWEJr1McFTY3z6jEoiwjIQ2h5NIaEwL/view?usp=drive_link" },
        ],
      },
      {
        id: "psp", name: "PSP", console: "PlayStation Portable", icon: "psp", mode: "list",
        blurb: "PSP backups, one link each.",
        entries: [
          { name: "Dissidia Final Fantasy (US)", year: 2009, region: "NTSC-U", genre: "Fighting RPG", size: "1.53 GB", url: "https://drive.google.com/file/d/1ycqR-dCmuIC5EzbCI3dtzpeGddaIsmhv/view?usp=drive_link" },
          { name: "Dissidia Final Fantasy (JP)", year: 2008, region: "NTSC-J", genre: "Fighting RPG", size: "1.51 GB", url: "https://drive.google.com/file/d/1J1keizIyVfBJG_JqbUMhDvgrNWSTcCe0/view?usp=drive_link" },
          { name: "Dissidia Final Fantasy (Universal Tuning)", year: 2009, region: "NTSC-J", genre: "Fighting RPG", note: "Japanese revised edition.", size: "1.56 GB", url: "https://drive.google.com/file/d/1CgTPm-_rMlcyy_woiZ5FGN300PEVfg23/view?usp=drive_link" },
          { name: "Dissidia 012 [duodecim] Final Fantasy", year: 2011, region: "NTSC-U", genre: "Fighting RPG", size: "1.63 GB", url: "https://drive.google.com/file/d/1Nz6wOzk6bUt01AiVVySe5qbvqThmOKnJ/view?usp=drive_link" },
          { name: "SOCOM: U.S. Navy SEALs Fireteam Bravo", year: 2005, region: "NTSC-U", genre: "Tactical Shooter", size: "534.2 MB", url: "https://drive.google.com/file/d/1qTUOio8PZLHLB05v7TbiEY51__kSrvww/view?usp=drive_link" },
          { name: "LEGO Batman: The Videogame", year: 2008, region: "NTSC-U", genre: "Action-Adventure", size: "1.06 GB", url: "https://drive.google.com/file/d/1z41xR9nV04T2ckVodwfmkAzUBuikw2RJ/view?usp=drive_link" },
          { name: "Untold Legends: The Warrior's Code", year: 2006, region: "NTSC-U", genre: "Action RPG", size: "1004.9 MB", url: "https://drive.google.com/file/d/1o3Z3rrFqu0nK8vunCgUtDlirX1DFez0v/view?usp=drive_link" },
          { name: "Untold Legends: Brotherhood of the Blade", year: 2005, region: "NTSC-U", genre: "Action RPG", size: "815.4 MB", url: "https://drive.google.com/file/d/1lzqf5TdlOD96EMkFs2s0J7-kSEu_jEAK/view?usp=drive_link" },
          { name: "Death Jr.", year: 2005, region: "NTSC-U", genre: "Action", size: "415 MB", url: "https://drive.google.com/file/d/1mikGO56TQEKCBYpS4E-Ia0QepkBTr7EY/view?usp=drive_link" },
          { name: "Death Jr. II: Root of Evil", year: 2006, region: "NTSC-U", genre: "Action", size: "697.8 MB", url: "https://drive.google.com/file/d/1RlSGOCO_49ISzhQfjJWt_bDAF1CXi4qk/view?usp=drive_link" },
          { name: "007: From Russia with Love", year: 2006, region: "NTSC-U", genre: "Action", size: "698.6 MB", url: "https://drive.google.com/file/d/1xxFYsxMRwcy_cO7_r7mKez4IQeLv4Qw7/view?usp=drive_link" },
        ],
      },
      {
        id: "ps3", name: "PlayStation 3", console: "PlayStation 3", icon: "ps3", mode: "list",
        blurb: "PS3 backups with their DLC, one link each.",
        entries: [
          { name: "inFAMOUS 2", year: 2011, region: "NTSC-U", genre: "Action-Adventure", size: "14.03 GB", url: "https://drive.google.com/file/d/1GGGrUhiTDAr3Dcjwhi7maUA8yz8_XWPP/view?usp=drive_link" },
          { name: "Skate 3", year: 2010, region: "NTSC-U", genre: "Sports", size: "6.24 GB", url: "https://drive.google.com/file/d/112oVVOTMx6V563FEp1dg6XAHekrIrXQO/view?usp=drive_link" },
          { name: "Singularity", year: 2010, region: "NTSC-U", genre: "Shooter", size: "5.92 GB", url: "https://drive.google.com/file/d/1ERy6TBBntmyeSBqpWKkZmg_M2WsoUtKV/view?usp=drive_link" },
          { name: "The Simpsons Game", year: 2007, region: "NTSC-U", genre: "Platformer", size: "5.5 GB", url: "https://drive.google.com/file/d/1npNkTBDrwfN2XLh-mGAGaxYw61KZ6HL4/view?usp=drive_link" },
          { name: "Folklore", year: 2007, region: "NTSC-U", genre: "Action RPG", size: "15.09 GB", url: "https://drive.google.com/file/d/1EfwSXYXBUYf4uI3qAt6MHWQv4QgOZAvX/view?usp=drive_link" },
          { name: "Afro Samurai", year: 2009, region: "NTSC-U", genre: "Action", size: "3.51 GB", url: "https://drive.google.com/file/d/1ldfppOvDhb3CiszP5JHcH2qYZ56zjC6W/view?usp=drive_link" },
          { name: "The Adventures of Tintin: The Game", year: 2011, region: "NTSC-U", genre: "Action-Adventure", size: "7.06 GB", url: "https://drive.google.com/file/d/14edwHzSCFXSxxc8haBgFvoshThUWQatf/view?usp=drive_link" },
          { name: "50 Cent: Blood on the Sand", year: 2009, region: "NTSC-U", genre: "Shooter", size: "6 GB", url: "https://drive.google.com/file/d/1A8iJyQsG46Tku-k4ra8AYQpRj0CvSzf3/view?usp=drive_link" },
          { name: "Sid Meier's Civilization Revolution", year: 2008, region: "NTSC-U", genre: "Strategy", size: "5.15 GB", url: "https://drive.google.com/file/d/1748tNt9x7Gn7xKBq-Ri9uCcyCAMxIQyt/view?usp=drive_link" },
          { name: "Family Guy: Back to the Multiverse", year: 2012, region: "NTSC-U", genre: "Shooter", size: "7.88 GB", url: "https://drive.google.com/file/d/1bWiBMpyfQ5LFk_8RPuYZY_G7YlxdtD7s/view?usp=drive_link" },
          { name: "Army of Two", year: 2008, region: "NTSC-U", genre: "Shooter", size: "4.79 GB", url: "https://drive.google.com/file/d/1c8Eidlg0PerTwNjAdAvQSU3vhlIuXfJ6/view?usp=drive_link" },
          { name: "Army of Two: The 40th Day", year: 2010, region: "NTSC-U", genre: "Shooter", size: "4.41 GB", url: "https://drive.google.com/file/d/1_GOhFdQ6KXQZ6RXsVgwoV53ec-VmipF-/view?usp=drive_link" },
          { name: "Army of Two: The Devil's Cartel", year: 2013, region: "NTSC-U", genre: "Shooter", size: "6.99 GB", url: "https://drive.google.com/file/d/15XjRoUu3HHg0DfC_lp0G9AN9jiaYEdi2/view?usp=drive_link" },
          { name: "SoulCalibur IV", year: 2008, region: "NTSC-U", genre: "Fighting", size: "6.41 GB", url: "https://drive.google.com/file/d/1ZvcMIeXjgqmIsGEq2--AqfaucXNArnU-/view?usp=drive_link" },
          { name: "SoulCalibur V", year: 2012, region: "NTSC-U", genre: "Fighting", size: "7.05 GB", url: "https://drive.google.com/file/d/1JH0zpQAi88QjvxgJDa1ixdyZ6eOdLaXD/view?usp=drive_link" },
          { name: "SoulCalibur II HD Online", year: 2013, region: "NTSC-U", genre: "Fighting", size: "685.7 MB", url: "https://drive.google.com/file/d/1UKg7PW6KY1UKLISj2IzJQT9p1Xb_3rHE/view?usp=drive_link" },
          { name: "Skylanders: Spyro's Adventure", year: 2011, region: "NTSC-U", genre: "Action-Adventure", size: "9.42 GB", url: "https://drive.google.com/file/d/1I4JZIARzkaRYoT9fBb-Gl7XDR15uWT-y/view?usp=drive_link" },
          { name: "Skylanders Giants", year: 2012, region: "NTSC-U", genre: "Action-Adventure", size: "17.75 GB", url: "https://drive.google.com/file/d/15UZo43jqeScFs7byoYzKV94X_ttgKyRH/view?usp=drive_link" },
          { name: "Skylanders SuperChargers", year: 2015, region: "NTSC-U", genre: "Action-Adventure", size: "7.68 GB", url: "https://drive.google.com/file/d/1EZ8t2YIloZBWl3kVbrt5rZmPXfmweuA0/view?usp=drive_link" },
          { name: "Skylanders Imaginators", year: 2016, region: "NTSC-U", genre: "Action-Adventure", size: "9.3 GB", url: "https://drive.google.com/file/d/10JpWT0neWzLJZM82FdLR4V3l3DfUOCpu/view?usp=drive_link" },
        ],
      },
      {
        id: "vita", name: "PS Vita", console: "PlayStation Vita", icon: "vita", mode: "list",
        blurb: "Vita backups, one link each.",
        entries: [
          { name: "LittleBigPlanet PS Vita", year: 2012, region: "NTSC-U", genre: "Platformer", size: "1.09 GB", url: "https://drive.google.com/file/d/1vpoENN5MgpCHfF00OJn-iR9RVYqBaHUC/view?usp=drive_link" },
          { name: "Jak and Daxter Collection", year: 2013, region: "NTSC-U", genre: "Platformer", size: "2.99 GB", url: "https://drive.google.com/file/d/1-9S2LQ8mpBH7mmhbIf0UKYfbv0e5W3od/view?usp=drive_link" },
          { name: "God of War Collection", year: 2014, region: "NTSC-U", genre: "Action", size: "3.11 GB", url: "https://drive.google.com/file/d/1qNMp1h0yhdjW8u9WmF57FAMwaQ_l42c0/view?usp=drive_link" },
          { name: "Borderlands 2", year: 2014, region: "NTSC-U", genre: "Action RPG", size: "4.87 GB", url: "https://drive.google.com/file/d/1H630x--NCDm-iRjAixPRJilD1QhBq3zv/view?usp=drive_link" },
          { name: "Call of Duty: Black Ops Declassified", year: 2012, region: "NTSC-U", genre: "Shooter", size: "2.18 GB", url: "https://drive.google.com/file/d/1CXOVTx82hbQb8ZRPyCueVWculwVZZ9H5/view?usp=drive_link" },
          { name: "Batman: Arkham Origins Blackgate", year: 2013, region: "NTSC-U", genre: "Action-Adventure", size: "1.2 GB", url: "https://drive.google.com/file/d/1CGAeQjNhS5R7QIoj5rkNNeJdldo0FhHm/view?usp=drive_link" },
          { name: "Disney Epic Mickey 2: The Power of Two", year: 2012, region: "NTSC-U", genre: "Platformer", size: "2.78 GB", url: "https://drive.google.com/file/d/1uTv4-r3LTqc5zyXO3I_s5ISybnumYy_b/view?usp=drive_link" },
          { name: "Sid Meier's Civilization Revolution 2", year: 2014, region: "NTSC-U", genre: "Strategy", size: "449.4 MB", url: "https://drive.google.com/file/d/15exIPmA7hNsExHMA0rim6Mif0wfauyIo/view?usp=drive_link" },
          { name: "Adventure Time: The Secret of the Nameless Kingdom", year: 2014, region: "NTSC-U", genre: "Action-Adventure", size: "354.4 MB", url: "https://drive.google.com/file/d/1q7EuM-qksVt2vOEA7BIMsHB2M_3PyB8y/view?usp=drive_link" },
        ],
      },
    ],
  },

  /* ---- Resume / "work with me" ----
     The footer link on the landing page opens a "Send Your Contact Info?" box, then takes visitors to /resume/.
     contactEndpoint: where the optional name/email/phone are sent. A Formspree form works out of the box
       (https://formspree.io/f/XXXX). Blank = the box still works but nothing is sent (visitors just head in).
     linkedin / github: shown as links on the resume. pdfUrl: a downloadable copy of the resume; blank = hidden. */
  resume: {
    contactEndpoint: "https://formspree.io/f/xdavyjdd",
    linkedin: "",   // removed from the page at the owner's request
    github: "",     // removed: the GitHub host is kept out of sight from visitors
    pdfUrl: "",
  },

  /* ---- Other channels. Each one with a link shows as a small badge in the footer of every page. Blank = hidden. ---- */
  channels: {
    youtube: "https://www.youtube.com/@DaManAnders",
    tiktok: "",
    x: "",
    instagram: "https://www.instagram.com/damananders/",
    bluesky: "",
  },

  /* ---- Retro visitor counter in the footer. No cookies, nothing about the visitor is stored.
     provider "goatcounter" reads the live total from your GoatCounter (reliable, already running) and
     needs GoatCounter's "Allow public access" / visitor-counter setting on; "path" is the counter path
     ("TOTAL" = whole site). It falls back to the free abacus.jasoncameron.dev counter (namespace/key) if
     GoatCounter can't be read, and shows the last cached number so it never blanks. provider "" hides it. ---- */
  counter: { provider: "goatcounter", path: "TOTAL", namespace: "damananders-hub", key: "visits" },

  /* ---- Analytics (privacy friendly, no cookies). Your GoatCounter site code, e.g. "damananders". Blank = off. ---- */
  analytics: { goatcounter: "damananders" },

  /* ---- Captcha for the DMA Account sign-up/sign-in (/account/). Paste your Cloudflare Turnstile PUBLIC site
     key here once you've set it up (see site-hub/rateopedia/DMA_ACCOUNTS_SETUP.md). Blank = captcha skipped. ---- */
  captcha: { turnstile: "0x4AAAAAAGChQvl7gpffle1o" },

  /* ---- Feature switches. Set any to false to turn that effect off for everyone. ---- */
  features: {
    typing: false,       // typing headline on the hub (off: the "DMA: An Enthusiast's Haven" brand stays static)
    parallax: true,      // background drifts with the pointer and scroll
    tilt: true,          // 3D tilt + glare on the avenue cards
    glow: true,          // slow accent glow pulse on the cards
    particles: true,     // ambient particles on the hub
    dayNight: true,      // hub tint follows the visitor's local time
    ticker: true,        // "latest update" ticker on the hub
    nowCard: true,       // "now building / now playing" card on the hub
    cursorRing: true,    // custom cursor ring (desktop only)
    transitions: true,   // page-to-page transitions
    soundscape: true,    // optional waves-and-wind soundscape on the hub (always starts muted)
    uiSounds: true,      // optional UI sounds (always start off)
    konami: true,        // easter egg
    accounts: true,      // native DMA Account sign-up at /account/ — ON (Supabase backend live, Turnstile key set 2026-11-15)
    projectFeedback: true, // verified-member upvotes + comments on /projects/ — ON (SQL 34 run 2026-11-15)
  },
};
