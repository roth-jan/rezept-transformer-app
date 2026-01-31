import Link from 'next/link';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { ChefHat, Youtube, Sparkles, BookOpen, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-violet-800 text-white">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="container mx-auto px-4 py-24 md:py-32 relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">KI-gestützte Rezeptextraktion</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Verwandle Kochvideos in{' '}
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  perfekte Rezepte
                </span>
              </h1>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Gib einfach einen YouTube-Link ein und unsere KI extrahiert automatisch
                alle Zutaten, Mengenangaben und Zubereitungsschritte.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={user ? '/dashboard/extract' : '/register'}>
                  <Button size="lg" className="w-full sm:w-auto bg-white text-violet-700 hover:bg-white/90 gap-2">
                    {user ? 'Jetzt starten' : 'Kostenlos registrieren'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                {user && (
                  <Link href="/dashboard">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                      Meine Rezepte
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Wave decoration */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                fill="white"
              />
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">So funktioniert&apos;s</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Youtube className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Video-Link eingeben</h3>
                <p className="text-muted-foreground">
                  Kopiere die URL deines Lieblings-Kochvideos von YouTube
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-violet-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">2. KI analysiert</h3>
                <p className="text-muted-foreground">
                  Unsere KI extrahiert Untertitel, Audio und Videobilder
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Rezept speichern</h3>
                <p className="text-muted-foreground">
                  Erhalte ein strukturiertes Rezept zum Nachkochen
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-50 to-purple-50">
          <div className="container mx-auto px-4 text-center">
            <ChefHat className="h-16 w-16 text-violet-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Bereit zum Kochen?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Erstelle jetzt dein kostenloses Konto und beginne, deine
              Lieblingsrezepte zu sammeln.
            </p>
            <Link href={user ? '/dashboard' : '/register'}>
              <Button size="lg" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 gap-2">
                {user ? 'Zum Dashboard' : 'Jetzt starten'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Rezept-Transformer. Erstellt mit KI-Technologie.</p>
        </div>
      </footer>
    </div>
  );
}
