# Bahujan Kranti Party (Marxwaad-Ambedkarwaad) - Complete Website

## 📋 Project Overview

A comprehensive, modern political party website for **Bahujan Kranti Party (Marxwaad-Ambedkarwaad)** built with **Next.js 16 (TypeScript)**, **Tailwind CSS**, and **next-i18next** for bilingual (English/Hindi) support.

### **Key Features**
✅ Fully bilingual (English + हिन्दी) with language toggle  
✅ Red & Blue theme (politically charged, authentic design)  
✅ Fully responsive (mobile-first)  
✅ Admin panel with authentication & CRUD operations  
✅ Static data (no database needed - uses JSON data)  
✅ Modern animations & smooth transitions  
✅ Razorpay/UPI donation integration ready  
✅ SEO optimized  

---

## 🏗️ Project Structure

```
bkp-site/
├── app/
│   ├── layout.tsx                    # Root layout with Header/Footer
│   ├── page.tsx                      # Home page (hero, features, news preview)
│   ├── admin/
│   │   ├── login/page.tsx           # Admin login (demo: admin/admin123)
│   │   ├── dashboard/page.tsx       # Admin dashboard (stats & overview)
│   │   ├── news/page.tsx            # Manage news
│   │   ├── members/page.tsx         # Manage members
│   │   ├── donations/page.tsx       # View donations
│   │   ├── memberships/page.tsx     # Approve/manage memberships
│   │   └── gallery/page.tsx         # Manage gallery
│   ├── about/page.tsx               # About page (vision, mission, leadership)
│   ├── journey/page.tsx             # Party timeline/history
│   ├── news/page.tsx                # News listing with search & filter
│   ├── gallery/page.tsx             # Photo/video gallery
│   ├── members/page.tsx             # Members directory (national/state/district)
│   ├── membership/page.tsx          # Become a member form
│   ├── donate/page.tsx              # Donation page (Razorpay/UPI/Bank)
│   ├── contact/page.tsx             # Contact & volunteer form
│   └── globals.css                  # Global styles with red/blue theme
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Navigation with language toggle
│   │   │   └── Footer.tsx          # Footer with links
│   │   ├── admin/
│   │   │   └── AdminSidebar.tsx    # Admin panel sidebar
│   │   └── providers/
│   │       └── I18nProvider.tsx    # i18n setup provider
│   ├── config/
│   │   └── i18n.ts                 # i18next configuration
│   ├── data/
│   │   ├── news.ts                 # News articles (static JSON)
│   │   ├── members.ts              # Party members (3 levels)
│   │   ├── gallery.ts              # Gallery items
│   │   ├── donations.ts            # Donation records
│   │   └── memberships.ts          # Membership applications
│   └── hooks/                        # Custom React hooks (if needed)
├── public/
│   ├── locales/
│   │   ├── en/
│   │   │   ├── common.json         # Common translations
│   │   │   ├── home.json
│   │   │   ├── about.json
│   │   │   ├── journey.json
│   │   │   ├── news.json
│   │   │   ├── gallery.json
│   │   │   ├── members.json
│   │   │   ├── membership.json
│   │   │   ├── donate.json
│   │   │   ├── contact.json
│   │   │   └── admin.json
│   │   └── hi/
│   │       └── [Same as en with Hindi translations]
│   ├── images/
│   │   ├── gallery/
│   │   ├── team/
│   │   └── icons/
│   └── manifesto.pdf               # Placeholder for party manifesto
├── next-i18next.config.js          # i18n config for Next.js
├── tsconfig.json                   # TypeScript config
├── next.config.ts                  # Next.js config
└── package.json                    # Dependencies

```

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js 18+ (LTS recommended)
- npm or yarn

### **Installation**

```bash
# Clone the project
cd bkp-site

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

### **Build for Production**

```bash
npm run build
npm run start
```

---

## 📖 Pages & Features

### **Public Pages**

#### **1. Home Page (`/`)**
- Hero section with party tagline
- Member/campaign statistics
- Mission highlights (4 cards)
- Latest news preview
- Gallery showcase
- Dual CTA sections (Join / Donate)

#### **2. About Page (`/about`)**
- Vision & Mission statements
- 6 Core Values (Marxwaad, Ambedkarwaad, Democracy, Equality, Justice, Transparency)
- National leadership profiles (3+ members)

#### **3. Journey/History (`/journey`)**
- Timeline of party milestones (2024-2025)
- Downloadable manifesto (PDF)
- Event descriptions with years

#### **4. News (`/news`)**
- List all news articles with pagination
- Search functionality
- Category filter (Campaign, Expansion, Awareness)
- Individual news page with share buttons
- Related news section

#### **5. Gallery (`/gallery`)**
- Photo/video grid
- Filter by event
- Responsive lightbox
- 6+ sample items with Indian imagery

#### **6. Members (`/members`)**
- 3-level directory: National, State, District
- Search & filter by state/region
- Member profile cards with bio
- 10+ sample members

#### **7. Become a Member (`/membership`)**
- Registration form (bilingual)
- Fields: Name, Email, Phone, DOB, Address, State, District, Community, Bio
- Free membership banner
- Terms acceptance
- Success confirmation

#### **8. Donate (`/donate`)**
- One-time & recurring options
- Preset amounts (₹100-₹5000) + custom
- Payment methods: Razorpay, UPI QR, Bank Transfer, Offline
- Impact showcase
- Tax benefit info
- Receipt confirmation

#### **9. Contact (`/contact`)**
- Contact form (name, email, subject, message)
- Business hours & location
- Volunteer signup CTA
- Social media links
- Accessibility info

---

### **Admin Panel (`/admin`)**

#### **Login (`/admin/login`)**
```
Demo Credentials:
Username: admin
Password: admin123
```

#### **Dashboard (`/admin/dashboard`)**
- 4 stat cards: Total News, Members, Donations, Pending Memberships
- Recent news feed
- Recent donations feed

#### **News Management (`/admin/news`)**
- Add new news article (modal form)
- Edit/Delete news
- List with title, category, date, actions

#### **Members Management (`/admin/members`)**
- View all members
- Filter by level & region
- Edit/Delete options

#### **Memberships (`/admin/memberships`)**
- Pending applications list
- Approve/Reject functionality
- View all members with status
- Statistics: Total, Approved, Pending

#### **Donations (`/admin/donations`)**
- View donation records
- Filter by payment method & status
- Statistics: Total donations, completed count, average

#### **Gallery (`/admin/gallery`)**
- Manage gallery items
- Add/Edit/Delete media
- Filter by event/state

---

## 🌐 Bilingual Support (i18n)

### **Language Toggle**
- Located in header
- Persists in localStorage
- Supports: English (EN) & हिन्दी (HI)

### **Translation Files**
All translations in `/public/locales/{lang}/{namespace}.json`

**Namespaces:**
- `common` - Global UI (nav, footer, CTAs)
- `home` - Home page
- `about` - About page
- `journey` - Journey/history
- `news` - News section
- `gallery` - Gallery
- `members` - Members list
- `membership` - Membership form
- `donate` - Donations
- `contact` - Contact form
- `admin` - Admin panel

### **Using Translations**
```tsx
import { useTranslation } from 'react-i18next';

const { t, i18n } = useTranslation(['namespace']);
return <h1>{t('key')}</h1>;
```

---

## 🎨 Design System

### **Color Theme**
```css
--primary-red: #c41e3a      /* Main CTA, headlines */
--primary-blue: #003da5     /* Secondary CTAs, accents */
--secondary-red: #dc143c    /* Hover state */
--light-gray: #f5f5f5       /* Backgrounds */
--dark-gray: #2c2c2c        /* Text */
```

### **Typography**
- **Headings:** Bold, 700 weight, red/blue gradients
- **Body:** System font, 16px, line-height 1.6
- **Hindi:** Noto Sans Devanagari (Google Fonts)

### **Animations**
- `fadeIn` - Fade in on scroll
- `slideIn` - Slide left on load
- `hover effects` - Buttons lift, shadows expand

---

## 📊 Static Data Structure

### **News Articles**
```typescript
interface NewsArticle {
  id: string;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  content: { en: string; hi: string };
  author: string;
  category: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### **Members**
```typescript
interface Member {
  id: string;
  name: string;
  role: string;
  level: "national" | "state" | "district";
  state?: string;
  district?: string;
  bio: string;
  image: string;
  joinDate: Date;
  email?: string;
  phone?: string;
}
```

### **Donations**
```typescript
interface Donation {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  currency: string;
  paymentMethod: "razorpay" | "upi" | "bank" | "offline";
  transactionId: string;
  status: "pending" | "completed" | "failed";
  donationType: "one-time" | "recurring";
  date: Date;
}
```

---

## 🔧 Customization

### **Add New News**
Edit `src/data/news.ts` and add to the `newsArticles` array.

### **Add Members**
Edit `src/data/members.ts` and add to the `members` array.

### **Change Colors**
Update CSS variables in `app/globals.css`:
```css
--primary-red: #YOUR_COLOR;
--primary-blue: #YOUR_COLOR;
```

### **Update Translations**
Edit JSON files in `public/locales/{lang}/{namespace}.json`

---

## 🔐 Admin Authentication

**Current Implementation:**
- Simple localStorage-based session
- Demo credentials hardcoded

**Production Setup:**
1. Replace with NextAuth.js with OAuth/JWT
2. Connect to real database
3. Hash passwords with bcrypt
4. Implement role-based access control (RBAC)

---

## 📱 Responsive Design

- **Mobile:** 320px - 767px (hamburger nav, single column)
- **Tablet:** 768px - 1024px (2-3 columns)
- **Desktop:** 1025px+ (4 columns, full width)
- **All images:** Optimized with Next.js Image component

---

## 🚢 Deployment

### **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

### **Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📋 Development Checklist

- [x] Project initialization with Next.js 16 + TypeScript
- [x] Tailwind CSS setup with custom theme (red/blue)
- [x] i18n setup (English + Hindi) with next-i18next
- [x] Header/Navigation with language toggle
- [x] Footer with links & info
- [x] 9 public pages built
- [x] Admin panel with 6 management sections
- [x] Admin authentication (demo login)
- [x] Static JSON data for news/members/gallery/donations/memberships
- [x] Responsive design (mobile-first)
- [x] Form validation & submission handling
- [x] Modern animations & smooth transitions
- [x] SEO meta tags
- [x] Bilingual content throughout
- [x] Red & Blue political theme applied

### **TODO for Production**
- [ ] Connect to real database (MongoDB/PostgreSQL)
- [ ] Implement Razorpay API integration
- [ ] Set up NextAuth with JWT/OAuth
- [ ] Add email notifications (SendGrid/Nodemailer)
- [ ] Implement image upload with cloud storage (AWS S3/Cloudinary)
- [ ] Add analytics (Google Analytics)
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Add unit/integration tests
- [ ] Performance optimization (caching, CDN)
- [ ] Security hardening (CSRF, XSS, rate limiting)

---

## 📞 Support & Maintenance

### **Key Contacts**
- **Admin Login:** `/admin/login` (demo: admin/admin123)
- **Main Site:** `http://localhost:3000` (dev)
- **Documentation:** This file + code comments

### **Troubleshooting**

**Build failing:**
```bash
npm install
npm run build --verbose
```

**Port 3000 in use:**
```bash
npm run dev -- -p 3001
```

**i18n not working:**
```bash
# Clear .next
rm -rf .next
npm run dev
```

---

## 📄 License

**Bahujan Kranti Party Official Website**  
Built with ❤️ for Social Justice & Economic Equality

---

## 🙏 Credits

**Tech Stack:**
- Next.js 16.0.3
- React 19
- TypeScript 5
- Tailwind CSS
- next-i18next
- i18next
- NextAuth.js
- Axios

**Design Inspiration:**
- Modern political websites (transparent, inclusive)
- Indian political aesthetics (red, blue, grassroots)
- Marxist & Ambedkarite philosophy (worker-focused, social justice)

---

## 📅 Version History

- **v1.0.0** (Nov 17, 2025) - Initial launch with all core features

---

**Last Updated:** Nov 17, 2025  
**Status:** ✅ Ready for Development & Deployment
