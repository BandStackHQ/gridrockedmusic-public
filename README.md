# GridRocked Public Website

Public-facing band website for GridRocked, powered by BandStack's Supabase database.

## Setup Instructions

### 1. Install Dependencies
```powershell
cd C:\Dev\gridrockedmusic-public
npm install
```

### 2. Add Supabase Anon Key
Open `src/supabase.js` and replace `YOUR_SUPABASE_ANON_KEY` with your actual anon key.

**Get your anon key:**
1. Go to https://supabase.com/dashboard
2. Select your BandStack project
3. Settings → API
4. Copy the "anon" key (starts with `eyJ...`)

### 3. Test Locally
```powershell
npm run dev
```
Visit http://localhost:5173

### 4. Build for Production
```powershell
npm run build
```

### 5. Deploy to Vercel

**First time setup:**
```powershell
npm install -g vercel
vercel login
```

**Deploy:**
```powershell
vercel --prod
```

Vercel will give you a deployment URL (e.g., `gridrockedmusic-public.vercel.app`)

### 6. Update DNS

Once deployed and tested on Vercel:

1. Go to GoDaddy DNS settings for gridrockedmusic.com
2. Update the A record to point to Vercel's IP
3. Or add a CNAME record pointing to your Vercel domain

**Vercel DNS Setup:**
- Follow: https://vercel.com/docs/concepts/projects/domains/add-a-domain
- Add gridrockedmusic.com as a custom domain in your Vercel project settings

## What This Site Does

Reads data from BandStack's Supabase database:
- **band_website_content** - Bio, social links, hero photo
- **shows** - Public upcoming shows
- **band_members_public** - Visible band members
- **media_items** - Photos from collections

Currently hard-coded to GridRocked's band_id: `b25e6258-dbe5-4ef1-bf2b-214c1d91de85`

## Sections

1. **Hero** - Full-width photo, logo, tagline, CTAs
2. **About** - Bio from database
3. **Meet The Band** - Member grid with photos
4. **Upcoming Shows** - Public shows only
5. **Photos** - From first visible media collection
6. **Book Us** - Contact form
7. **Footer** - Social links + "Powered by BandStack"

## Project Structure

```
gridrockedmusic-public/
├── src/
│   ├── App.jsx          # Main component
│   ├── App.css          # Styling
│   ├── main.jsx         # Entry point
│   └── supabase.js      # Supabase client
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite config
└── vercel.json          # Vercel deployment config
```

## Future Enhancements

- Connect booking form to Supabase Edge Function
- Add video support from media_items
- Make band_id dynamic for multi-band support
- Add Google Analytics
- Add social share meta tags
