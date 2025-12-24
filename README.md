# Deepak Patil - Personal Website

A modern, creative personal website showcasing 13+ years of DevOps and Cloud Architecture expertise.

## 🚀 Features

- **Modern Design**: Clean, professional, and creative UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast**: Built with Next.js 14 for optimal performance
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Sections**:
  - Hero section with animated introduction
  - About section highlighting experience and achievements
  - Skills section with categorized competencies
  - Experience timeline with detailed career history
  - Projects showcase
  - Certifications (7x AWS Certified)
  - Contact section with social links

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open** [http://localhost:3000](http://localhost:3000) in your browser

## 🚢 Deployment

### Deploy to Vercel (Recommended - FREE)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js and deploy
   - Your site will be live at `your-project.vercel.app`

3. **Add Custom Domain** (Optional):
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Alternative: Deploy to Netlify (Also FREE)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder, or
   - Connect your GitHub repo for automatic deployments

## 🎨 Customization

### Update Personal Information

- **Hero Section**: Edit `components/Hero.tsx`
- **About Section**: Edit `components/About.tsx`
- **Experience**: Edit `components/Experience.tsx`
- **Projects**: Edit `components/Projects.tsx`
- **Skills**: Edit `components/Skills.tsx`
- **Contact**: Edit `components/Contact.tsx`

### Change Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    // Your custom colors
  },
}
```

### Add/Remove Sections

1. Add new component in `components/` folder
2. Import and add to `app/page.tsx`
3. Add navigation link in `components/Navigation.tsx`

## 📝 Content Updates

All content is based on your resume and cover letter. You can easily update:
- Experience details
- Projects
- Skills
- Certifications
- Contact information

## 💰 Cost Breakdown

- **Hosting**: FREE (Vercel/Netlify)
- **Domain**: ~$10-15/year (Namecheap, Cloudflare)
- **Total**: ~$1/month or less

## 🔧 Development

```bash
# Development
npm run dev

# Build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## 📄 License

Personal use - feel free to customize as needed!

---

Built with ❤️ using Next.js and Tailwind CSS

