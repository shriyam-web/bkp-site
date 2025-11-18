# 🚀 Quick Start Guide - Bahujan Kranti Party Website

## 30-Second Setup

```bash
# 1. Navigate to project
cd bkp-site

# 2. Install dependencies  
npm install

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000 in browser
```

---

## 📌 First Things to Try

### **1. Home Page**
Visit `http://localhost:3000` to see the hero, mission, and latest news/gallery.

### **2. Language Toggle**
Click the language button (top right) to switch between English & हिन्दी.

### **3. Admin Login**
Go to `http://localhost:3000/admin/login`
```
Username: admin
Password: admin123
```

### **4. Explore Pages**
- `/` - Home
- `/about` - About & Leadership
- `/journey` - Party Timeline
- `/news` - News Listing
- `/gallery` - Photo Gallery
- `/members` - Members Directory
- `/membership` - Join Form
- `/donate` - Donation Page
- `/contact` - Contact Form
- `/admin/dashboard` - Admin Dashboard

---

## 🎨 Customize Your Site

### **Change Party Name**
1. Open `public/locales/en/common.json`
2. Update `nav` and `footer` sections

### **Update Colors**
1. Open `app/globals.css`
2. Change CSS variables:
   ```css
   --primary-red: #YourColor;
   --primary-blue: #YourColor;
   ```

### **Add New News**
1. Open `src/data/news.ts`
2. Add to `newsArticles` array:
   ```typescript
   {
     id: "4",
     title: { en: "Your Title", hi: "आपका शीर्षक" },
     description: { en: "...", hi: "..." },
     content: { en: "...", hi: "..." },
     author: "Admin",
     category: "Campaign",
     image: "https://...",
     createdAt: new Date(),
     updatedAt: new Date(),
   }
   ```

### **Add Members**
1. Open `src/data/members.ts`
2. Add to `members` array with level: "national" | "state" | "district"

### **Update Hero Text**
1. Open `app/page.tsx`
2. Update hero section translation keys in `public/locales/{en,hi}/home.json`

---

## 📱 Responsive Preview

In Chrome DevTools:
1. Press `F12`
2. Click phone icon (device toolbar)
3. Test on Mobile (375px), Tablet (768px), Desktop (1920px)

---

## 🔐 Admin Panel Features

### **Dashboard**
- View statistics (members, donations, news, pending)
- See recent activity

### **News Management**
- Add new article
- Edit existing
- Delete
- View all with search

### **Members**
- View all members (10+)
- Filter by level & region
- Edit/Delete

### **Memberships**
- See pending applications
- Approve/Reject
- View all members with status
- Statistics

### **Donations**
- View all donations
- Payment method breakdown
- Total & average calculations

### **Gallery**
- Manage photos/videos
- Filter by event/state
- Add/Edit/Delete

---

## 🛠️ Common Tasks

### **Deploy to Vercel**
```bash
npm install -g vercel
vercel
vercel --prod
```

### **Build for Production**
```bash
npm run build
npm run start
```

### **Check TypeScript Errors**
```bash
npm run type-check
```

### **Run Linting**
```bash
npm run lint
```

---

## 📚 File Locations

| Task | File | Action |
|------|------|--------|
| Change text | `public/locales/{lang}/{namespace}.json` | Edit JSON |
| Add data | `src/data/*.ts` | Add to array |
| Change colors | `app/globals.css` | Update CSS |
| Modify pages | `app/{page}/page.tsx` | Edit React |
| Add components | `src/components/` | Create .tsx |
| Admin logic | `app/admin/*/page.tsx` | Edit |

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 busy | `npm run dev -- -p 3001` |
| Module not found | `npm install` |
| i18n not working | `rm -rf .next && npm run dev` |
| Build fails | Check TypeScript: `npm run type-check` |
| Styles not loading | Clear cache: `npm run build --reset` |

---

## 📋 Quick Checklist for Launch

- [ ] Update party name & branding
- [ ] Replace sample news/members with real data
- [ ] Update contact info (phone, email, address)
- [ ] Add real images (replace placeholder gradients)
- [ ] Set up database (MongoDB/PostgreSQL)
- [ ] Configure email service (SendGrid)
- [ ] Set up Razorpay account & API keys
- [ ] Enable analytics (Google Analytics)
- [ ] SSL certificate (HTTPS)
- [ ] Set up custom domain
- [ ] Deploy to Vercel/AWS/Self-hosted

---

## 📞 Need Help?

1. Check `PROJECT_DOCUMENTATION.md` for detailed info
2. Review code comments in source files
3. Check Next.js docs: https://nextjs.org/docs
4. Check i18next docs: https://www.i18next.com/
5. Check Tailwind docs: https://tailwindcss.com/

---

**Happy Building! 🎉**  
**Make Social Justice Happen!** ✊

