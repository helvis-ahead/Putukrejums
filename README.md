# Putukrējums — Web Application

Vite + React + TypeScript static web application ready for GitHub -> Hostinger deployment.

## Deploying to Hostinger via GitHub

### Option 1: Hostinger Web App / Node.js GitHub Integration (hPanel)
1. Push this repository to GitHub (`main` branch).
2. In Hostinger **hPanel** -> **Websites** -> **Add Website** -> **Node.js Web App** (or **Deploy from GitHub**).
3. Connect your GitHub repository and select:
   - **Build command:** `npm run build`
   - **Output directory / Start command:** `dist` (or `npm start` if Node runtime is required)
   - **Node version:** `22` (or `>= 18`)

### Option 2: Hostinger Shared / Cloud Hosting (`public_html`) via GitHub Actions FTP
1. Push this repository to GitHub (`main` branch).
2. In Hostinger **hPanel** -> **Files** -> **FTP Accounts**, copy your FTP host, username, and password (or create an FTP account pointing directly to `public_html`).
3. In your GitHub repository go to **Settings -> Secrets and variables -> Actions**:
   - Add **Repository secrets**:
     - `FTP_SERVER` (e.g. `ftp.yourdomain.com` or Hostinger IP)
     - `FTP_USERNAME` (your Hostinger FTP username)
     - `FTP_PASSWORD` (your Hostinger FTP password)
   - Optional **Repository variable**:
     - `FTP_SERVER_DIR` (defaults to `./`; set to `/public_html/` if your FTP root is the home folder instead of `public_html`)
4. Every push to `main` will automatically build `dist/` (including `.htaccess` for Apache/LiteSpeed routing & caching) and upload it to Hostinger.

## Local Development

```bash
npm install
npm run dev
```

## Production Build Check

```bash
npm run lint
npm run build
npm run preview
```
