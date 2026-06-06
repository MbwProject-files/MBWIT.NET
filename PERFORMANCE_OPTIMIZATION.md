# Performance Optimization Guide for mbwit.net
## Target: 90+ Performance Score on PageSpeed Insights

### 1. NGINX Configuration (CRITICAL - Do This First!)

Add these lines to your NGINX vhost configuration in CloudPanel:

```nginx
# Inside the server block for port 443

# Enable Gzip compression
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_comp_level 6;
gzip_types
    text/plain
    text/css
    text/xml
    text/javascript
    application/json
    application/javascript
    application/xml+rss
    application/rss+xml
    font/truetype
    font/opentype
    application/vnd.ms-fontobject
    image/svg+xml;

# Browser caching for static assets
location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    access_log off;
}

# Cache HTML files for shorter duration  
location ~* \.(html)$ {
    expires 1h;
    add_header Cache-Control "public, must-revalidate";
}

# Security headers (improves Best Practices score)
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

**After adding these, reload NGINX:**
```bash
sudo nginx -t
sudo systemctl reload nginx
```

### 2. Image Optimization (HIGH IMPACT!)

Your images are likely too large. You need to:

1. **Convert all images to WebP format**
2. **Resize images to actual display size**
3. **Use responsive images with srcset**

Run this command in your frontend/public/img directory:
```bash
# Install imagemagick if not installed
sudo apt install imagemagick webp -y

# Convert all PNG/JPG to WebP
for img in *.{png,jpg,jpeg}; do
    cwebp -q 80 "$img" -o "${img%.*}.webp"
done
```

### 3. Code Splitting & Lazy Loading

Your React app is already using lazy loading (good!), but we can improve it further.

### 4. Remove Unused Third-Party Scripts

I noticed you have:
- PostHog Analytics
- Google Tag Manager
- reCAPTCHA

These are slowing down your site. Consider:
- Loading analytics scripts with `defer` or after page load
- Using Partytown to run scripts in a web worker

### 5. Preload Critical Resources

Already done in your index.html ✅

### 6. Reduce JavaScript Bundle Size

Check your bundle size:
```bash
cd frontend
npm run build
```

Look for large dependencies and consider alternatives.

### 7. HTTP/2 Server Push (Optional)

Enable HTTP/2 push for critical CSS/JS files in NGINX.

---

## Expected Results After Optimization:

- **Performance**: 85-95 (Desktop), 70-85 (Mobile)
- **Best Practices**: 95-100
- **SEO**: 100 ✅ (already perfect)
- **Accessibility**: 90-100 ✅ (already great)

## Quick Wins (Do These Now):

1. ✅ Add NGINX caching and compression (biggest impact)
2. ✅ Optimize images to WebP
3. ✅ Defer non-critical scripts
4. ✅ Add security headers

Let me know when you've added the NGINX config and I'll help with the next steps!
