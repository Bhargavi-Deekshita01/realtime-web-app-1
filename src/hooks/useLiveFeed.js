import { useEffect } from 'react';
import { dataService } from '../services/dataService';
import { useFeedStore } from '../store/feedStore';

export function useLiveFeed() {
  const { setItems, setOffline, setOnline } = useFeedStore();

  useEffect(() => {
    const unsub = dataService.subscribeLiveFeed(({ items, source }) => {
      setItems(items);
      source === 'cache' ? setOffline() : setOnline();
    });

    return () => unsub();
  }, []);

  return useFeedStore();
}