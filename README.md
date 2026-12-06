# 💼 Zeus Portfolio - Modern Developer Portfolio

A sleek, modern portfolio website built with Next.js 16, showcasing professional experience, projects, and technical skills. Features a beautiful dark theme, smooth animations, SEO optimization, and social sharing capabilities.

## 🌟 Features

- **Modern Design**: Clean, professional dark theme with smooth animations and gradient effects
- **Fully Responsive**: Mobile-first design that works perfectly on all devices
- **Performance Optimized**: Built with Next.js 16 and App Router for maximum speed
- **SEO Optimized**:
  - Complete meta tags, OpenGraph, and Twitter cards
  - Proper favicon and Apple touch icons
  - Sitemap and robots.txt
  - Semantic HTML with proper heading structure
  - 800+ words of quality content on homepage
  - Backlinks to company and education websites
- **Type Safe**: Full TypeScript implementation for better developer experience
- **Accessible**: Following WCAG guidelines for accessibility
- **Fast Loading**: Image optimization and efficient code splitting

## 🚀 Live Demo

Check out the live version: [https://nitroc.xyz](https://nitroc.xyz)

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives + shadcn/ui
- **Icons**: Lucide React + Custom SVG icons
- **Form Handling**: Formik with Yup validation
- **Notifications**: React Hot Toast
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel

## 💻 Installation

#### Prerequisites

Ensure you have the following installed:

- Node.js 24 (see `.nvmrc`)
- pnpm 10 (`corepack enable` picks the version pinned in `package.json`)
- Git

#### Setup

1. Clone the repository:

```bash
git clone https://github.com/nitroc-dev/Zeus.git
```

2. Navigate to the project directory:

```bash
cd Zeus
```

3. Install the required dependencies:

```bash
pnpm install
```

## 🚀 Usage

To run the development server:

```bash
pnpm dev
```

To build for production:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

To run the smoke tests (against a production build):

```bash
pnpm build && pnpm test:e2e
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Homepage
│   ├── projects/          # Projects page
│   └── privacy/           # Privacy policy
├── components/
│   ├── cards/             # Reusable card components
│   ├── icons/             # Custom icon components
│   ├── navigation/        # Header and footer
│   ├── sections/          # Page sections (Hero, About, Skills, etc.)
│   └── ui/                # shadcn/ui components
├── data/
│   └── hardcoded-data.tsx # Content data (projects, skills, experiences)
└── utils/                 # Utility functions
```

## 🛠️ Key Components

- **Hero Section**: Introduction with profile image and CTAs
- **About Section**: Detailed background with journey, approach, and expertise cards
- **Experience Section**: Timeline of work, internship, and education
- **Skills Section**: Categorized technical skills
- **Projects Section**: Featured projects showcase
- **CTA Section**: Call-to-action with social sharing

## 📄 License

This project is licensed under the MIT License. You are free to use, modify, and distribute this project, as long as you include a link back to this repository.

[Read more about the MIT License](https://choosealicense.com/licenses/mit/)

## 📫 Let’s Connect  

I’d love to hear from you! Feel free to reach out through any of the following:

- **LinkedIn**: [linkedin.com](https://www.linkedin.com/in/corentin-d-02472724b/)
- **Email**: [contact@nitroc.xyz](mailto:contact@nitroc.xyz)
- **Portfolio**: [nitroc.xyz](https://nitroc.xyz)

Let’s create something amazing together!
