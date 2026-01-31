import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { Navbar } from '@/components/navbar';
import { RecipeExtractor } from '@/components/recipe-extractor';

export const dynamic = 'force-dynamic';

export default async function ExtractPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar user={user} />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Rezept extrahieren</h1>
            <p className="text-muted-foreground">
              Gib die URL eines Kochvideos ein und lass die KI das Rezept extrahieren
            </p>
          </div>

          <RecipeExtractor />
        </div>
      </main>
    </div>
  );
}
