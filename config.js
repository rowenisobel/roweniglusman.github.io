/* =====================================================================
   SITE SETTINGS — this is the only file you need to edit.
   Change the text between the quotes, save, and upload to GitHub.
   ===================================================================== */

window.SITE = {

  /* ---------- About you ---------- */
  name: "Your Name",
  tagline: "Writer · Designer · Researcher",
  headshot: "images/headshot.svg",          // replace with e.g. "images/headshot.jpg"
  bio: [
    "Write a short bio here — two or three sentences about who you are and what you make.",
    "You can add a second paragraph too, or delete this one."
  ],
  email: "you@example.com",
  cv: "assets/cv.pdf",                        // replace this PDF with your own CV (keep the name, or change it here)
  cvLabel: "Download CV",

  /* ---------- Theme colours ----------
     Any CSS colour works: "#1d3557", "rgb(29,53,87)", "tomato" …           */
  theme: {
    background: "#f6f3ee",   // page background
    surface:    "#ffffff",   // cards / sidebar
    text:       "#1f1d1a",   // main text
    muted:      "#6b665e",   // secondary text
    accent:     "#b5502d",   // links, buttons, highlights
    accentText: "#ffffff",   // text on top of accent-coloured buttons
    border:     "#e4ded4"    // thin lines
  },

  /* Ready-made alternatives — copy one over the theme above if you like:
     Midnight: { background:"#14161b", surface:"#1c1f26", text:"#ecebe7", muted:"#9a9a95", accent:"#e0b25c", accentText:"#14161b", border:"#2b2f38" }
     Sage:     { background:"#eef1ea", surface:"#ffffff", text:"#1e2a22", muted:"#5f6d63", accent:"#3f6e55", accentText:"#ffffff", border:"#d6ddd2" }
     Ocean:    { background:"#f2f6fa", surface:"#ffffff", text:"#122033", muted:"#5a6b80", accent:"#1d5fa8", accentText:"#ffffff", border:"#d9e2ec" }
  */

  /* ---------- Fonts ----------
     Use any font name from https://fonts.google.com — it loads automatically. */
  fonts: {
    heading: "Fraunces",
    body: "Inter"
  },

  /* ---------- Social links (sidebar) ----------
     Remove any you don't use; add more by copying a line.
     Icon names come from https://fontawesome.com/search?ic=brands (free icons). */
  socials: [
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/yourname",   icon: "fa-brands fa-linkedin-in" },
    { label: "Goodreads", url: "https://www.goodreads.com/yourname",     icon: "fa-brands fa-goodreads-g" },
    { label: "Instagram", url: "https://www.instagram.com/yourname",     icon: "fa-brands fa-instagram" },
    { label: "Bluesky",   url: "https://bsky.app/profile/yourname",      icon: "fa-brands fa-bluesky" },
    { label: "X",         url: "https://x.com/yourname",                 icon: "fa-brands fa-x-twitter" },
    { label: "GitHub",    url: "https://github.com/yourname",            icon: "fa-brands fa-github" },
    { label: "Email",     url: "mailto:you@example.com",                 icon: "fa-solid fa-envelope" }
  ],

  /* ---------- Gallery of latest work ----------
     Put images in the "images" folder. "link" is optional (leave "" for none). */
  galleryTitle: "Latest work",
  gallery: [
    { image: "images/work-1.svg", title: "Project One",   year: "2026", description: "A sentence about this piece.", link: "" },
    { image: "images/work-2.svg", title: "Project Two",   year: "2026", description: "A sentence about this piece.", link: "" },
    { image: "images/work-3.svg", title: "Project Three", year: "2025", description: "A sentence about this piece.", link: "" },
    { image: "images/work-4.svg", title: "Project Four",  year: "2025", description: "A sentence about this piece.", link: "" },
    { image: "images/work-5.svg", title: "Project Five",  year: "2025", description: "A sentence about this piece.", link: "" },
    { image: "images/work-6.svg", title: "Project Six",   year: "2024", description: "A sentence about this piece.", link: "" }
  ]
};
