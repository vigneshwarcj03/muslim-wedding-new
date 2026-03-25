# Muslim Wedding Invitation

A modern, responsive digital wedding invitation template built with **Next.js**, **Tailwind CSS**, and **shadcn/ui**. This project is designed to be easily customized for any Muslim wedding celebration.

## 🌟 Features

- **Multilingual UI** with English, Urdu, Arabic, and Tamil translations
- **Animated welcome experience** with particle effects and smooth transitions
- **Wedding sections** including couple story, timeline (Nikah / Mehndi / Walima), gallery, venue map, RSVP form, and prayer requests
- **Responsive layout** for mobile, tablet, and desktop
- **Light/Dark theme** support via `next-themes`
- **Modern UI components** powered by shadcn/ui + Radix primitives
- **Toast notifications** using Sonner

## 🛠️ Tech Stack

This project is built with a modern React stack:

- **Next.js** (App Router + server components)
- **React** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** + **Radix UI** for UI
- **Framer Motion** for animations
- **React Hook Form** + **Zod** for forms & validation
- **Sonner** for toast notifications
- **Vercel Analytics** (optional) for basic usage tracking

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- pnpm package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd MuslimWedding
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
pnpm build

# Start the production server
pnpm start
```

### Linting

```bash
pnpm lint
```

## 📁 Project Structure

```
MuslimWedding/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles and CSS variables
│   ├── layout.tsx               # Root layout with metadata
│   └── page.tsx                 # Main page component
├── components/
│   ├── ui/                      # shadcn/ui components
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── alert.tsx
│   │   ├── aspect-ratio.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── breadcrumb.tsx
│   │   ├── button-group.tsx
│   │   ├── button.tsx
│   │   ├── calendar.tsx
│   │   ├── card.tsx
│   │   ├── carousel.tsx
│   │   ├── chart.tsx
│   │   ├── checkbox.tsx
│   │   ├── collapsible.tsx
│   │   ├── command.tsx
│   │   ├── context-menu.tsx
│   │   ├── dialog.tsx
│   │   ├── drawer.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── empty.tsx
│   │   ├── field.tsx
│   │   ├── form.tsx
│   │   ├── hover-card.tsx
│   │   ├── input-group.tsx
│   │   ├── input-otp.tsx
│   │   ├── input.tsx
│   │   ├── item.tsx
│   │   ├── kbd.tsx
│   │   ├── label.tsx
│   │   ├── menubar.tsx
│   │   ├── navigation-menu.tsx
│   │   ├── pagination.tsx
│   │   ├── popover.tsx
│   │   ├── progress.tsx
│   │   ├── radio-group.tsx
│   │   ├── resizable.tsx
│   │   ├── scroll-area.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── sheet.tsx
│   │   ├── sidebar.tsx
│   │   ├── skeleton.tsx
│   │   ├── slider.tsx
│   │   ├── sonner.tsx
│   │   ├── spinner.tsx
│   │   ├── switch.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   ├── textarea.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   ├── toggle-group.tsx
│   │   ├── toggle.tsx
│   │   ├── tooltip.tsx
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── GoldParticles.tsx        # Gold particle effects
│   ├── RosePetals.tsx          # Rose petal animations
│   ├── theme-provider.tsx      # Theme provider component
│   └── wedding/                 # Wedding-specific components
│       ├── WelcomeScreen.tsx    # Animated welcome screen
│       ├── Hero.tsx            # Main hero section
│       ├── QuranVerse.tsx      # Islamic verse display
│       ├── OurStory.tsx        # Couple's story
│       ├── Countdown.tsx       # Wedding countdown timer
│       ├── EventsTimeline.tsx  # Wedding events schedule
│       ├── Gallery.tsx         # Photo gallery
│       ├── VenueMap.tsx        # Location and map
│       ├── RSVPForm.tsx        # Guest response form
│       ├── DuaSection.tsx      # Prayer section
│       ├── LanguageSwitcher.tsx # Language selection
│       └── Footer.tsx          # Site footer
├── contexts/
│   └── WeddingContext.tsx      # Global state management
├── hooks/                       # Custom React hooks
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/
│   ├── animations.ts           # Animation variants
│   ├── constants.ts            # App constants
│   ├── translations.ts         # Multilingual content
│   └── utils.ts                # Utility functions
├── plans/                       # Wedding plan images
├── public/                      # Static assets
│   └── images/
├── styles/                      # Additional styles
│   └── globals.css
├── components.json              # shadcn/ui configuration
├── next-env.d.ts               # Next.js TypeScript declarations
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies and scripts
├── pnpm-lock.yaml              # pnpm lock file
├── postcss.config.mjs          # PostCSS configuration
├── tailwind.config.ts.backup   # Tailwind CSS configuration backup
└── tsconfig.json               # TypeScript configuration
```

## 🎨 Customization

### Color Theme

The wedding color palette is defined in `app/globals.css` and `tailwind.config.ts`:

- **Primary**: Royal Maroon (#5B0A1E)
- **Secondary**: Deep Burgundy (#7A0F2A)
- **Accent**: Wedding Gold (#D4AF37)
- **Background**: Wedding Cream (#F7E9D7)

### Content Customization

- **Couple Names**: Update in `app/layout.tsx` metadata and component content
- **Wedding Details**: Modify dates, venues, and event information in relevant components
- **Translations**: Add or modify language content in `lib/translations.ts`
- **Images**: Replace images in the `public/` directory

### Language Support

Currently supports:

- English (en)
- Urdu (ur) - اردو
- Arabic (ar) - العربية
- Tamil (ta) - தமிழ்

## 🌐 Multilingual Features

The application includes comprehensive multilingual support with translations for all UI elements, wedding details, and cultural content. The language switcher allows guests to view the invitation in their preferred language.

## 📱 Responsive Design

The website is fully responsive and optimized for:

- Mobile phones (320px and up)
- Tablets (768px and up)
- Desktop computers (1024px and up)

## 🔧 Configuration

### Next.js Config

Located in `next.config.mjs`:

- TypeScript build errors are ignored for smoother development
- Images are unoptimized for static deployment

### Tailwind Config

Located in `tailwind.config.ts.backup`:

- Custom wedding color palette
- Extended theme with wedding-specific colors
- Component paths for proper styling

## 📊 Analytics

Integrated with Vercel Analytics to track:

- Page views
- User interactions
- Performance metrics

## 🚀 Deployment

This project is optimized for deployment on Vercel:

1. **Connect to Vercel**
   - Import your Git repository to Vercel
   - Configure build settings (if needed)

2. **Environment Variables** (if any)
   - Add any required environment variables in Vercel dashboard

3. **Deploy**
   - Automatic deployments on git push
   - Preview deployments for pull requests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Note**: This is a digital wedding invitation template. Customize the content, dates, and details to match your own celebration.
