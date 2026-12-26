import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '@/utils/storage';

const ARTICLE_BOOKMARKS_KEY = 'pace_magazine_bookmarks';
const PRODUCT_BOOKMARKS_KEY = 'pace_magazine_product_bookmarks';
const EVENT_BOOKMARKS_KEY = 'pace_magazine_event_bookmarks';

export function useBookmarks() {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(ARTICLE_BOOKMARKS_KEY, []),
  );
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() =>
    readStorage<string[]>(PRODUCT_BOOKMARKS_KEY, []),
  );
  const [savedEventIds, setSavedEventIds] = useState<string[]>(() =>
    readStorage<string[]>(EVENT_BOOKMARKS_KEY, []),
  );

  useEffect(() => {
    writeStorage(ARTICLE_BOOKMARKS_KEY, savedIds);
  }, [savedIds]);

  useEffect(() => {
    writeStorage(PRODUCT_BOOKMARKS_KEY, savedProductIds);
  }, [savedProductIds]);

  useEffect(() => {
    writeStorage(EVENT_BOOKMARKS_KEY, savedEventIds);
  }, [savedEventIds]);

  const toggleBookmark = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const isBookmarked = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds],
  );

  const toggleProductBookmark = useCallback((id: string) => {
    setSavedProductIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const isProductBookmarked = useCallback(
    (id: string) => savedProductIds.includes(id),
    [savedProductIds],
  );

  const toggleEventBookmark = useCallback((id: string) => {
    setSavedEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const isEventBookmarked = useCallback(
    (id: string) => savedEventIds.includes(id),
    [savedEventIds],
  );

  const clearBookmarks = useCallback(() => {
    setSavedIds([]);
  }, []);

  const clearProductBookmarks = useCallback(() => {
    setSavedProductIds([]);
  }, []);

  const clearEventBookmarks = useCallback(() => {
    setSavedEventIds([]);
  }, []);

  const clearAllBookmarks = useCallback(() => {
    setSavedIds([]);
    setSavedProductIds([]);
    setSavedEventIds([]);
  }, []);

  return {
    savedIds,
    savedProductIds,
    savedEventIds,
    totalBookmarksCount:
      savedIds.length + savedProductIds.length + savedEventIds.length,
    toggleBookmark,
    isBookmarked,
    toggleProductBookmark,
    isProductBookmarked,
    toggleEventBookmark,
    isEventBookmarked,
    clearBookmarks,
    clearProductBookmarks,
    clearEventBookmarks,
    clearAllBookmarks,
  };
}
