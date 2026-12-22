# Fatima Creative Design — Easy Editing Guide

Welcome to your **Fatima Creative Design** portfolio website! Every page is built with clean, fast-loading static HTML, CSS, and JavaScript — no complicated build tools required.

## Quick Customization (No HTML Editing Needed)

Open **`assets/js/site-config.js`** in any text editor (Notepad, VS Code, etc.) to update:

1. **Email Address**
   - Change `email: "YOUR_EMAIL_HERE@example.com"` to your real email address.
2. **WhatsApp Contact Button**
   - Set `whatsappNumber: "923001234567"` (digits only, with country code, no `+`, spaces, or dashes).
   - Customize `whatsappPrefilledMessage` if desired.
3. **Instagram Profile Link**
   - Set `instagramHandle: "@yourrealhandle"` and `instagramUrl: "https://instagram.com/yourrealhandle"`.
4. **Live Contact Form Submissions (Optional)**
   - Sign up for a free endpoint at Formspree (`https://formspree.io`), then paste it into `formspreeEndpoint`.
   - If left empty, the contact form validates input and opens the visitor's email app pre-filled with their message (once you update your real email above).

## Adding or Replacing Portfolio Projects

1. Save your new design image inside `assets/images/` (e.g., `my-logo-project.jpg`).
2. Open **`assets/js/site-config.js`** and find `portfolioItems`.
3. Replace an existing sample placeholder OR copy a block to add a new item:

```js
{
  id: "project-01",
  title: "Your Project Title",
  category: "Logo Designs",
  image: "assets/images/my-logo-project.jpg",
  alt: "Brief description of the image",
  description: "Short description of your design concept and goals.",
  deliverable: "Logo Suite & Brand Guidelines",
  isPlaceholder: false
}
```

> Setting `isPlaceholder: false` automatically removes the **"Sample Placeholder"** badge from that card and lightbox!

## Color Palette Reference (`assets/css/styles.css`)

- Warm Cream: `#F5EFE5`
- Soft Beige: `#E8D8C5`
- Chocolate Brown: `#65452F`
- Dark Brown: `#3D2B20`
- Elegant Gold: `#B7955B`
- White: `#FFFFFF`

## Publishing Your Website

Upload the entire `c:\portfolio` folder (preserving `assets/`) to any static host such as **Netlify**, **Vercel**, **GitHub Pages**, or standard web hosting.
