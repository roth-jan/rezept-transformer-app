import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { Navbar } from '@/components/navbar';
import { RecipeCard } from '@/components/recipe-card';
import { Button } from '@/components/ui/button';
import { Plus, ChefHat } from 'lucide-react';
import { Recipe } from '@/types/recipe';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: recipes, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching recipes:', error);
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar user={user} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Meine Rezepte</h1>
            <p className="text-muted-foreground mt-1">
              {recipes?.length || 0} Rezept{recipes?.length !== 1 ? 'e' : ''} gespeichert
            </p>
          </div>
          <Link href="/dashboard/extract">
            <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 gap-2">
              <Plus className="h-4 w-4" />
              Neues Rezept
            </Button>
          </Link>
        </div>

        {recipes && recipes.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe as unknown as Recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <ChefHat className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Noch keine Rezepte</h2>
            <p className="text-muted-foreground mb-6">
              Extrahiere dein erstes Rezept aus einem YouTube-Video
            </p>
            <Link href="/dashboard/extract">
              <Button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 gap-2">
                <Plus className="h-4 w-4" />
                Erstes Rezept extrahieren
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
