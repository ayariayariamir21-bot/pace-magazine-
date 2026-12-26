import { useEffect, useState } from 'react';
import {
  getPublishedArticles,
  getPublishedLoadError,
  loadPublishedArticles,
} from '@/services/content/contentRepository';

export function usePublishedContent() {
  const [isLoading, setIsLoading] = useState(
    () => getPublishedArticles().length === 0 && getPublishedLoadError() === null,
  );
  const [error, setError] = useState<string | null>(() => getPublishedLoadError());
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    void loadPublishedArticles().then((result) => {
      if (!active) return;
      setError(result.error);
      setIsLoading(false);
      setRevision((prev) => prev + 1);
    });
    return () => {
      active = false;
    };
  }, []);

  return { isLoading, error, revision };
}
