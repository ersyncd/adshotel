import { create } from "zustand";

type BookingProps = {
    name: string;
    email: string;
    checkIn: string;
    checkOut: string;
};

type useBookingStoreProps = {
    booking: BookingProps;
    setBooking: (newBooking: BookingProps) => void;
};

export const useBookingStore = create<useBookingStoreProps>((set) => ({
    booking: {
        name: "",
        email: "",
        checkIn: "",
        checkOut: "",
    },
    setBooking: (newBooking) => set({ booking: newBooking }),
}));
