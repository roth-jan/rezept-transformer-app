'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { extractRecipe, generateSessionId } from '@/lib/api';
import { ProgressTracker } from './progress-tracker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, Youtube, Link as LinkIcon } from 'lucide-react';
import { Recipe, ProgressUpdate, Ingredient, ExtractionInfo } from '@/types/recipe';

export function RecipeExtractor() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [percent, setPercent] = useState(0);
  const [message, setMessage] = useState('');
  const router = useRouter();
  const supabase = createClient();

  async function handleExtract(e: React.FormEvent) {
    e.preventDefault();

    if (!url.trim()) {
      toast.error('Bitte gib eine URL ein');
      return;
    }

    setIsLoading(true);
    setCurrentStep(1);
    setPercent(0);
    setMessage('Starte Extraktion...');

    const sessionId = generateSessionId();

    try {
      const result = await extractRecipe(url, sessionId, (update: ProgressUpdate) => {
        setCurrentStep(update.step);
        setPercent(update.percent);
        setMessage(update.message);
      });

      if (result.success && result.recipes) {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          toast.error('Bitte melde dich an, um Rezepte zu speichern');
          setIsLoading(false);
          return;
        }

        // Save recipes to Supabase
        const savedRecipes: Recipe[] = [];

        for (const recipeData of result.recipes) {
          // Transform ingredient data to ensure it's in the right format
          const ingredients: Ingredient[] = (recipeData.ingredients || []).map((ing: Ingredient | string) => {
            if (typeof ing === 'string') {
              return { amount: '', unit: '', name: ing };
            }
            return ing;
          });

          const { data: savedRecipe, error } = await supabase
            .from('recipes')
            .insert({
              user_id: user.id,
              title: recipeData.title || 'Unbekanntes Rezept',
              source_url: url,
              thumbnail: recipeData.thumbnail || '',
              servings: recipeData.servings || 4,
              prep_time: recipeData.prep_time || '',
              cook_time: recipeData.cook_time || '',
              difficulty: recipeData.difficulty || '',
              ingredients: ingredients,
              instructions: recipeData.instructions || [],
              tips: recipeData.tips || '',
              extraction_info: recipeData.extraction_info || null,
            })
            .select()
            .single();

          if (error) {
            console.error('Error saving recipe:', error);
            toast.error(`Fehler beim Speichern: ${error.message}`);
          } else if (savedRecipe) {
            savedRecipes.push(savedRecipe as unknown as Recipe);
          }
        }

        if (savedRecipes.length > 0) {
          toast.success(`${savedRecipes.length} Rezept(e) erfolgreich extrahiert!`);
          setUrl('');
          router.push(`/recipe/${savedRecipes[0].id}`);
        }
      } else {
        toast.error(result.error || 'Fehler bei der Extraktion');
      }
    } catch (error) {
      console.error('Extraction error:', error);
      toast.error('Ein Fehler ist aufgetreten');
    } finally {
      setIsLoading(false);
      setCurrentStep(0);
      setPercent(0);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Youtube className="h-6 w-6 text-red-500" />
          Rezept aus Video extrahieren
        </CardTitle>
        <CardDescription>
          Gib die URL eines Kochvideos ein und lass die KI das Rezept extrahieren
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <ProgressTracker
            currentStep={currentStep}
            percent={percent}
            message={message}
          />
        ) : (
          <form onSubmit={handleExtract} className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-10"
                  disabled={isLoading}
                />
              </div>
              <Button
                type="submit"
                disabled={isLoading || !url.trim()}
                className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Extrahiere...
                  </>
                ) : (
                  'Extrahieren'
                )}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Unterstützt: YouTube, YouTube Shorts
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
