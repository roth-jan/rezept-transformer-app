'use client';

import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Check, Loader2 } from 'lucide-react';

interface ProgressStep {
  id: number;
  label: string;
}

const STEPS: ProgressStep[] = [
  { id: 1, label: 'Video-Info abrufen' },
  { id: 2, label: 'Untertitel suchen' },
  { id: 3, label: 'Video herunterladen' },
  { id: 4, label: 'Audio extrahieren' },
  { id: 5, label: 'Frames extrahieren' },
  { id: 6, label: 'Audio transkribieren' },
  { id: 7, label: 'KI-Analyse' },
  { id: 8, label: 'Rezept speichern' },
];

interface ProgressTrackerProps {
  currentStep: number;
  percent: number;
  message?: string;
}

export function ProgressTracker({ currentStep, percent, message }: ProgressTrackerProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Video wird analysiert...</h3>
        <Progress value={percent} className="h-3" />
        <p className="mt-2 font-medium text-violet-600">{percent}%</p>
        {message && (
          <p className="text-sm text-muted-foreground mt-1">{message}</p>
        )}
      </div>

      <div className="space-y-2">
        {STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isPending = step.id > currentStep;

          return (
            <div
              key={step.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-lg transition-colors',
                isCompleted && 'bg-green-50 text-green-700',
                isActive && 'bg-violet-50 text-violet-700',
                isPending && 'bg-muted text-muted-foreground'
              )}
            >
              <div
                className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium',
                  isCompleted && 'bg-green-600 text-white',
                  isActive && 'bg-violet-600 text-white',
                  isPending && 'bg-muted-foreground/30 text-muted-foreground'
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : isActive ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  step.id
                )}
              </div>
              <span className="text-sm font-medium">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
