# port-at

<p align="center">
  <img src="./src/assets/Portfolio/art.jpg" alt="Anuj Tiwari Portfolio - Netflix 3D ART Showcase" width="600" style="border-radius: 12px;" />
</p>

> **Netflix-Themed Developer Portfolio** built with React 19, Tailwind CSS v4, Framer Motion, GSAP, and Vite.

## 🚀 Live Preview
- **Developer**: Anuj Tiwari ([@anujtiwari1427](https://github.com/anujtiwari1427))
- **Live Demo**: [https://port-at.vercel.app/](https://port-at.vercel.app/)

---

## ✨ Features
- 🎬 **Netflix Cinematic Experience**: Custom preloader, dark mode aesthetic, and red ambient lighting.
- 🎴 **Interactive 3D Tilt Cards**: Holographic mouse tracking and perspective calculations powered by GSAP.
- ⚡ **Blockbuster Project Deck**: Interactive archive folder animation displaying full-stack and AI projects.
- 🎯 **Dynamic Cursor Suite**: Dual-layer custom precision cursor with spotlight tracking.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 + Vanilla CSS
- **Animations**: GSAP, ScrollTrigger, Framer Motion
- **Deployment**: Vercel / Netlify

---

## 💻 Getting Started

```bash
# Clone the repository
git clone https://github.com/anujtiwari1427/port-at.git

# Install dependencies
npm install

# Run dev server
npm run dev
```

## Contact form

The production form submits to `https://powerfull-port.vercel.app/api/contact`. Messages are saved as JSON in the private Vercel Blob store **portfolio-contact-inbox** under **messages/YYYY-MM-DD** (UTC). Open the store in Vercel Storage to read submissions. No email notifications are sent. Visitors can also use the direct email link.

The API requires a private Blob store connected to the backend project via `BLOB_READ_WRITE_TOKEN`. Keep that token server-side. Update the allowed origins in `api/contact.js` when adding a domain.
