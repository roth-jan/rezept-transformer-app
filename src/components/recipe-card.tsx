'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Recipe } from '@/types/recipe';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ChefHat, Users } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="relative h-48 bg-muted">
          {recipe.thumbnail ? (
            <Image
              src={recipe.thumbnail}
              alt={recipe.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <ChefHat className="h-16 w-16 text-muted-foreground/30" />
            </div>
          )}
          {recipe.difficulty && (
            <Badge
              className="absolute top-2 right-2 bg-white/90 text-foreground hover:bg-white"
            >
              {recipe.difficulty}
            </Badge>
          )}
        </div>
        <CardHeader className="pb-2">
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-violet-600 transition-colors">
            {recipe.title}
          </h3>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            {recipe.prep_time && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{recipe.prep_time}</span>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{recipe.servings} Portionen</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
