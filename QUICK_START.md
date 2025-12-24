# 🚀 Quick Start Guide

## Step 1: Install Dependencies

```bash
cd personal-projects/personal-website
npm install
```

## Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website!

## Step 3: Customize Content

All your information from the resume is already included, but you can customize:

- **Hero Section**: `components/Hero.tsx`
- **About**: `components/About.tsx`
- **Experience**: `components/Experience.tsx`
- **Projects**: `components/Projects.tsx`
- **Skills**: `components/Skills.tsx`
- **Certifications**: `components/Certifications.tsx`
- **Contact**: `components/Contact.tsx`

## Step 4: Deploy to Vercel (FREE)

### Option A: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option B: Using GitHub + Vercel Dashboard

1. Create a GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com)
4. Sign up with GitHub
5. Click "New Project"
6. Import your repository
7. Deploy! 🎉

## Step 5: Add Custom Domain (Optional)

1. Buy a domain from Namecheap, Cloudflare, or Google Domains (~$10-15/year)
2. In Vercel dashboard → Settings → Domains
3. Add your domain
4. Update DNS records as instructed

## 🎨 Design Features

- ✅ Modern, creative design with animations
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Gradient backgrounds and effects
- ✅ Professional color scheme
- ✅ Fast loading times
- ✅ SEO optimized

## 📱 What's Included

- Hero section with animated introduction
- About section with key achievements
- Skills categorized by technology
- Experience timeline
- Projects showcase
- Certifications (7x AWS Certified highlighted)
- Contact section with social links

## 💡 Tips

- All content is based on your resume
- Easy to update and maintain
- No backend required - pure static site
- Free hosting on Vercel
- Automatic deployments on git push

## 🐛 Troubleshooting

**Issue**: `npm install` fails
- **Solution**: Make sure you have Node.js 18+ installed

**Issue**: Build errors
- **Solution**: Run `npm run lint` to check for issues

**Issue**: Styles not loading
- **Solution**: Make sure Tailwind CSS is properly configured

---

**Need help?** All the code is well-commented and easy to modify!

