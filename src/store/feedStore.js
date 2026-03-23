import { create } from 'zustand';

export const useFeedStore = create((set) => ({
  items: [],
  status: 'idle',
  pendingCount: 0,
  setItems: (items) => set({ items, status: 'online' }),
  setOffline: () => set({ status: 'offline' }),
  setOnline: () => set({ status: 'online' }),
}));