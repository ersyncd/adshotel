import { create } from "zustand";

type useCurrencyTypeProps = {
    currency: 'usd' | 'idr',
    setCurrency: (currency: 'usd' | 'idr') => void
}

export const useCurrencyType = create<useCurrencyTypeProps>((set) => ({
    currency: 'usd',
    setCurrency: (currency) => set(() => ({ currency }))
}));
