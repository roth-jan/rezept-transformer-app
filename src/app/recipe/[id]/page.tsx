import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Recipe, Ingredient, ExtractionInfo } from '@/types/recipe';
import {
  ArrowLeft,
  Clock,
  Users,
  ChefHat,
  ExternalLink,
  Mic,
  FileText,
  Film,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: recipe, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error || !recipe) {
    notFound();
  }

  const typedRecipe = recipe as unknown as Recipe;
  const ingredients = (typedRecipe.ingredients || []) as Ingredient[];
  const instructions = (typedRecipe.instructions || []) as string[];
  const extractionInfo = typedRecipe.extraction_info as ExtractionInfo | null;

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar user={user} />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/dashboard">
            <Button variant="ghost" className="mb-4 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Zurück zur Übersicht
            </Button>
          </Link>

          <Card className="overflow-hidden">
            {/* Hero Image */}
            {typedRecipe.thumbnail && (
              <div className="relative h-64 md:h-80 bg-muted">
                <Image
                  src={typedRecipe.thumbnail}
                  alt={typedRecipe.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">{typedRecipe.title}</h1>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {typedRecipe.prep_time && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>Vorbereitung: {typedRecipe.prep_time}</span>
                      </div>
                    )}
                    {typedRecipe.cook_time && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>Kochzeit: {typedRecipe.cook_time}</span>
                      </div>
                    )}
                    {typedRecipe.servings && (
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{typedRecipe.servings} Portionen</span>
                      </div>
                    )}
                  </div>
                </div>
                {typedRecipe.difficulty && (
                  <Badge className="absolute top-4 right-4 bg-white text-foreground">
                    {typedRecipe.difficulty}
                  </Badge>
                )}
              </div>
            )}

            {/* Title without image */}
            {!typedRecipe.thumbnail && (
              <CardHeader>
                <CardTitle className="text-3xl">{typedRecipe.title}</CardTitle>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                  {typedRecipe.prep_time && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>Vorbereitung: {typedRecipe.prep_time}</span>
                    </div>
                  )}
                  {typedRecipe.cook_time && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>Kochzeit: {typedRecipe.cook_time}</span>
                    </div>
                  )}
                  {typedRecipe.servings && (
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{typedRecipe.servings} Portionen</span>
                    </div>
                  )}
                  {typedRecipe.difficulty && (
                    <Badge variant="secondary">{typedRecipe.difficulty}</Badge>
                  )}
                </div>
              </CardHeader>
            )}

            {/* Extraction Info */}
            {extractionInfo && (
              <div className="bg-green-50 px-6 py-3 text-sm text-green-700 flex flex-wrap gap-4">
                {extractionInfo.has_transcript && (
                  <div className="flex items-center gap-1">
                    {extractionInfo.transcript_source === 'audio' ? (
                      <Mic className="h-4 w-4" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                    <span>
                      {extractionInfo.transcript_source === 'audio' ? 'Audio' : 'Untertitel'}:{' '}
                      {extractionInfo.transcript_length} Zeichen
                    </span>
                  </div>
                )}
                {extractionInfo.frames_analyzed > 0 && (
                  <div className="flex items-center gap-1">
                    <Film className="h-4 w-4" />
                    <span>{extractionInfo.frames_analyzed} Frames analysiert</span>
                  </div>
                )}
              </div>
            )}

            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Ingredients */}
                <div className="md:col-span-1">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <ChefHat className="h-5 w-5 text-violet-600" />
                    Zutaten
                  </h2>
                  <ul className="space-y-2">
                    {ingredients.map((ing, index) => (
                      <li key={index} className="flex gap-2 py-2 border-b last:border-0">
                        <span className="font-medium text-violet-600 min-w-[80px]">
                          {ing.amount} {ing.unit}
                        </span>
                        <span>{ing.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div className="md:col-span-2">
                  <h2 className="text-xl font-semibold mb-4">Zubereitung</h2>
                  <ol className="space-y-4">
                    {instructions.map((step, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <p className="pt-1">{step}</p>
                      </li>
                    ))}
                  </ol>

                  {/* Tips */}
                  {typedRecipe.tips && (
                    <>
                      <Separator className="my-6" />
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-orange-700 mb-2">Tipps</h3>
                        <p className="text-orange-700">{typedRecipe.tips}</p>
                      </div>
                    </>
                  )}

                  {/* Source Link */}
                  {typedRecipe.source_url && (
                    <div className="mt-6">
                      <a
                        href={typedRecipe.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-violet-600"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Original-Video ansehen
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
