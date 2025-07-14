import { create } from "zustand";
import { Room } from "@/types/Room";

type SortingRoomsProps = {
    rooms: Room[];
    setRooms: (rooms: Room[]) => void;
};

const useSortRoomStore = create<SortingRoomsProps>((set) => ({
    rooms: [],
    setRooms: (rooms: Room[]) => set(() => ({ rooms })),
}));

export { useSortRoomStore };
