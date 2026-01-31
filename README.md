# Rezept-Transformer App

Eine moderne Next.js-Anwendung zur automatischen Rezeptextraktion aus YouTube-Videos mit KI.

## Features

- **KI-gestützte Rezeptextraktion** - Extrahiert automatisch Zutaten, Mengen und Zubereitungsschritte
- **User Accounts** - Speichere und verwalte deine Lieblingsrezepte
- **Moderne UI** - Gebaut mit shadcn/ui und Tailwind CSS
- **Responsive Design** - Funktioniert auf Desktop und Mobile

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Auth & DB:** Supabase (Auth + Postgres)
- **Video Processing:** Flask API auf Fly.io (yt-dlp, ffmpeg, Gemini AI)
- **Hosting:** Vercel

## Setup

### 1. Supabase Projekt erstellen

1. Gehe zu [supabase.com](https://supabase.com) und erstelle ein neues Projekt
2. Kopiere die API-URL und den anon-Key aus den Project Settings
3. Führe das SQL-Schema aus: Öffne den SQL Editor und führe `supabase-schema.sql` aus

### 2. Umgebungsvariablen konfigurieren

```bash
cp .env.local.example .env.local
```

Fülle die Werte aus:
- `NEXT_PUBLIC_SUPABASE_URL` - Deine Supabase Projekt-URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Dein Supabase anon-Key
- `NEXT_PUBLIC_FLASK_API_URL` - URL der Flask API (z.B. https://rezept-transformer.fly.dev)

### 3. Installation & Start

```bash
npm install
npm run dev
```

Die App läuft dann auf [http://localhost:3000](http://localhost:3000)

## Deployment auf Vercel

1. Pushe das Repo zu GitHub
2. Verbinde das Repo mit Vercel
3. Setze die Umgebungsvariablen in den Vercel Project Settings
4. Deploy!

## Projektstruktur

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth Pages (Login, Register)
│   ├── dashboard/         # Dashboard und Extraktion
│   ├── recipe/[id]/       # Einzelne Rezeptansicht
│   └── auth/callback/     # OAuth Callback
├── components/            # React Komponenten
│   ├── ui/               # shadcn/ui Komponenten
│   ├── navbar.tsx        # Navigation
│   ├── recipe-card.tsx   # Rezept-Karte
│   └── recipe-extractor.tsx # Video-URL Input
├── lib/                   # Utility Functions
│   ├── supabase.ts       # Browser Client
│   ├── supabase-server.ts # Server Client
│   └── api.ts            # Flask API Calls
└── types/                 # TypeScript Types
    └── recipe.ts
```

## API Endpoints (Flask Backend)

- `POST /api/extract` - Rezept aus Video extrahieren
- `GET /api/progress/:session_id` - SSE Fortschritts-Updates
- `GET /api/recipes` - Alle Rezepte abrufen
- `GET /api/recipes/:id` - Einzelnes Rezept abrufen
