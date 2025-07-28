import { create } from "zustand";

type useBookedDatesProps = {
    bookedDates: string[];
    setBookedDates: (state: string[]) => void;
};

export const useBookedDates = create<useBookedDatesProps>((set) => ({
    bookedDates: [],
    setBookedDates: (state) => set({ bookedDates: state }),
}));
