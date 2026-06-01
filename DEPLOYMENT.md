# Techea - Web Store Deployment Guide

## Overview
This is a static website that can be deployed to GitHub Pages, Netlify, or any static hosting service.

## Local Testing
1. Open `index.html` in a web browser
2. All functionality uses client-side JavaScript and localStorage
3. No server or build process required

## GitHub Pages Deployment

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Create a repository (can be public or private)
3. Name it: `techea-store` or similar

### Step 2: Upload Files to GitHub
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Techea web store"

# Add remote repository (replace USERNAME and REPO)
git remote add origin https://github.com/USERNAME/REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository settings
2. Navigate to "Pages" section (left sidebar)
3. Under "Source", select branch: `main`
4. Click Save
5. Your site will be available at: `https://USERNAME.github.io/REPO`

## Features
- ✅ Responsive design
- ✅ Product catalog with filtering
- ✅ Client-side shopping cart (localStorage)
- ✅ Product details page
- ✅ Blog section with articles
- ✅ Feedback form
- ✅ Search functionality
- ✅ Error handling for failed image loads (uses placeholder images)

## Important Notes

### Image Loading
- Images are loaded from external CDNs
- If an image fails to load, a placeholder image is automatically displayed
- No functionality is lost due to image loading failures

### localStorage
- User data (cart, preferences) is stored in browser localStorage
- This data persists across sessions
- Works on all browsers including GitHub Pages

### Relative Paths
- All file paths are relative (no absolute paths)
- This ensures compatibility across all hosting environments

### Error Handling
- Global error handlers are in place to catch and log JavaScript errors
- Check browser console (F12 → Console tab) for debugging
- All critical functions have fallback mechanisms

## Troubleshooting

### Issue: Website shows blank page
**Solution**: Check browser console (F12) for JavaScript errors. All errors are logged there.

### Issue: Products not loading
**Solution**: This is usually a timing issue. Products load asynchronously from product-details.js. Wait a few seconds for the page to fully load.

### Issue: Images not showing
**Solution**: Images are loaded from external sources. They will display placeholder text if the external URL is unavailable. This is normal and does not affect functionality.

### Issue: localStorage not working
**Solution**: In private browsing/incognito mode, localStorage might be disabled. Open the site in normal browsing mode.

## Browser Compatibility
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## Performance Tips
- All assets are optimized for web
- No heavy external dependencies
- Pages load quickly even on slow connections
- All JavaScript is minifiable if needed

## Contact & Support
For issues or questions, check the console logs (F12) for detailed error messages.
