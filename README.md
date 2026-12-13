# Dhanush P. — AI/ML Engineer Portfolio

🚀 Live Portfolio: https://dhanushportfolio-ivory.vercel.app/

A personal portfolio showcasing my AI/ML projects, technical skills, experience, and achievements.

Production-ready personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Personalization Checklist

1. **Profile Photo**: Save your headshot at `src/assets/profile.jpg`, import it in `src/data/profile.js`, and assign it to `PROFILE.profileImageUrl`.
2. **Resume PDF**: Place your resume at `public/Dhanush_P_Resume.pdf` and set `PROFILE.links.resumePdfPath = '/Dhanush_P_Resume.pdf'` in `src/data/profile.js`.
3. **Contact Details**: Replace `PROFILE.links.emailPlaceholder` / `PROFILE.links.email` and `PROFILE.links.linkedinUrl` in `src/data/profile.js` with your verified email and LinkedIn profile URL.
4. **Contact Form Delivery**: Connect a form backend (such as Formspree or EmailJS) inside `src/components/Contact.jsx`.
