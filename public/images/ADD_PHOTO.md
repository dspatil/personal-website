# 📸 How to Add Your Profile Photo

## Quick Steps

1. **Save your image** as `profile.jpg` in this folder:
   ```
   public/images/profile.jpg
   ```

2. **Image Specifications:**
   - **Format**: JPG or PNG
   - **Recommended Size**: 800x800px to 1200x1200px (square works best)
   - **File Size**: Under 500KB for fast loading
   - **Aspect Ratio**: Square (1:1) is ideal, but the code will crop to center

3. **The image will automatically appear in:**
   - ✅ Hero section (large, with 3D effects)
   - ✅ About section (smaller, on desktop)

## Image Optimization Tips

If your image is large, you can optimize it:

### Using Online Tools:
- **TinyPNG**: https://tinypng.com/ (compresses without quality loss)
- **Squoosh**: https://squoosh.app/ (Google's image optimizer)

### Using Command Line (if you have ImageMagick):
```bash
# Resize and optimize
magick your-photo.jpg -resize 800x800^ -gravity center -extent 800x800 -quality 85 profile.jpg
```

## Current Setup

The code is already configured to use `/images/profile.jpg`. Once you add the file, it will:
- Display in the Hero section with glassmorphism and 3D effects
- Display in the About section on desktop
- Automatically optimize with Next.js Image component
- Be responsive on all devices

## Need Help?

If the image doesn't appear:
1. Make sure the filename is exactly `profile.jpg` (lowercase)
2. Check that it's in `public/images/` folder
3. Restart the dev server: `npm run dev`
4. Clear browser cache (Ctrl+Shift+R)

