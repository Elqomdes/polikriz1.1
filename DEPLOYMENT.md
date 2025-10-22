# Deployment Guide

## Vercel ile Deployment

### 1. GitHub Repository Oluşturma
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/polikriz-platform.git
git push -u origin main
```

### 2. Vercel'de Proje Oluşturma
1. [Vercel Dashboard](https://vercel.com/dashboard) adresine gidin
2. "New Project" butonuna tıklayın
3. GitHub repository'nizi seçin
4. Framework Preset: Next.js olarak ayarlayın
5. Deploy butonuna tıklayın

### 3. Otomatik Deployment
- Her `main` branch'e push yaptığınızda otomatik olarak deploy olur
- Preview deployment'lar her pull request için oluşturulur

### 4. Environment Variables (Gerekirse)
Vercel dashboard'da Settings > Environment Variables bölümünden:
```
NEXT_PUBLIC_API_URL=https://api.polikriz.com
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### 5. Custom Domain (Opsiyonel)
1. Vercel dashboard'da Settings > Domains
2. Domain ekleyin ve DNS ayarlarını yapın

## Manuel Deployment

### 1. Build
```bash
npm run build
```

### 2. Start
```bash
npm start
```

### 3. Docker ile Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Performance Optimizasyonu

### 1. Next.js Optimizasyonları
- Image optimization aktif
- Automatic code splitting
- Static generation mümkün olduğunca kullanılıyor

### 2. Bundle Analysis
```bash
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

### 3. Lighthouse Score
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

## Monitoring

### 1. Vercel Analytics
- Built-in analytics kullanın
- Core Web Vitals takibi

### 2. Error Tracking
- Sentry entegrasyonu (opsiyonel)
- Vercel Functions logs

### 3. Uptime Monitoring
- UptimeRobot
- Pingdom

## Security

### 1. Headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block

### 2. HTTPS
- Vercel otomatik HTTPS sağlar
- HSTS headers aktif

### 3. Environment Variables
- Sensitive data için environment variables kullanın
- Vercel'de güvenli şekilde saklanır

## Troubleshooting

### 1. Build Hataları
```bash
npm run lint
npm run build
```

### 2. Runtime Hataları
- Vercel Functions logs kontrol edin
- Browser console'u kontrol edin

### 3. Performance Sorunları
- Bundle analyzer çalıştırın
- Lighthouse audit yapın
- Core Web Vitals kontrol edin

