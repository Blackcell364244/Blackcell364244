# Blackcell - Crypto Project Website

A minimalist brutalism-inspired cryptocurrency project website built with React, TypeScript, and Tailwind CSS.

## 🎨 Design Philosophy

**Minimalist Brutalism with Geometric Precision**
- Pure black and white color scheme
- Sharp geometric elements and dividers
- Asymmetric layout with strategic negative space
- Bold typography hierarchy (Courier Prime + IBM Plex Sans)
- Zero rounded corners for maximum geometric clarity

## 📦 Project Structure

```
blackcell/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── pages/           # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Ecosystem.tsx
│   │   │   ├── Tokenomics.tsx
│   │   │   ├── Roadmap.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/        # React contexts
│   │   ├── App.tsx          # Main app with routing
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles & design tokens
│   └── index.html
├── server/                  # Server configuration
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Features

### Pages
- **Home**: Hero section with logo display and CTA buttons
- **Ecosystem**: 6 core components (Protocol, DEX, Staking, Governance, Bridge, Analytics)
- **Tokenomics**: Token distribution, vesting schedule, and utility breakdown
- **Roadmap**: 5-phase development timeline with milestones and vision

### Technical Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Client-side routing with Wouter
- ✅ Smooth transitions and hover effects
- ✅ Social links integration (Twitter, Telegram)
- ✅ Zero TypeScript errors
- ✅ Accessibility-first components

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + Custom CSS
- **Routing**: Wouter
- **UI Components**: shadcn/ui
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📋 Installation

### Prerequisites
- Node.js 18+ (with pnpm package manager)

### Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Type checking
pnpm check

# Format code
pnpm format
```

## 🌐 Social Links

- **Twitter**: https://x.com/Blackcell364244
- **Telegram**: https://t.me/Blackcell364244

## 📐 Design System

### Colors
- **Primary**: Pure Black (#000000)
- **Background**: Pure White (#FFFFFF)
- **Accent**: Black on White (high contrast)
- **Borders**: 2px solid black

### Typography
- **Display Font**: Courier Prime (monospace, bold)
- **Body Font**: IBM Plex Sans (regular, 400-700 weights)
- **Letter Spacing**: 0.05em (headings), 0.02em (body)

### Spacing
- Base unit: 8px
- Sections: 80px (mobile), 128px (desktop)
- Cards: 32px padding

## 🎯 Key Components

### Navigation
Fixed header with logo and navigation links (HOME, ECOSYSTEM, TOKENOMICS, ROADMAP)

### Hero Section
Large typography with geometric line separator and CTA buttons

### Feature Cards
Bordered cards with hover effects and geometric numbering

### Footer
Black background with white text, social links, and navigation

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔗 Routing

- `/` - Home page
- `/ecosystem` - Ecosystem overview
- `/tokenomics` - Tokenomics details
- `/roadmap` - Development roadmap
- `/404` - Not found page

## 🚀 Deployment

The website is configured for static deployment. Build artifacts are generated in the `dist/` directory.

### Deploy to Manus
Website is already deployed at: **blackcell-fhsyzqdf.manus.space**

### Deploy to Other Platforms
```bash
# Build for production
pnpm build

# Deploy the dist/ folder to your hosting provider
```

## 📝 License

MIT License - Feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For inquiries about Blackcell, reach out via:
- Twitter: @Blackcell364244
- Telegram: @Blackcell364244

---

**Built with precision and clarity** ⬛
