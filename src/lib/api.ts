import { Recipe, ProgressUpdate } from '@/types/recipe';

const FLASK_API_URL = process.env.NEXT_PUBLIC_FLASK_API_URL || 'https://rezept-transformer.fly.dev';

export async function extractRecipe(
  url: string,
  sessionId: string,
  onProgress?: (update: ProgressUpdate) => void
): Promise<{ success: boolean; recipes?: Recipe[]; error?: string }> {
  // Start SSE connection for progress updates
  if (onProgress) {
    const eventSource = new EventSource(`${FLASK_API_URL}/api/progress/${sessionId}`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data) as ProgressUpdate;
      onProgress(data);
      if (data.percent >= 100) {
        eventSource.close();
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
    };
  }

  const response = await fetch(`${FLASK_API_URL}/api/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, session_id: sessionId }),
  });

  const data = await response.json();

  if (data.success) {
    return {
      success: true,
      recipes: data.recipes || [data.recipe],
    };
  }

  return {
    success: false,
    error: data.error || 'Unbekannter Fehler',
  };
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
