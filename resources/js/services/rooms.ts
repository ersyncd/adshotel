import http from "@/lib/http";
import { Room } from "@/types/Room";

const getRooms = async (): Promise<Room[]> => {
    const { data } = await http.get("/rooms");
    return data.data;
};

const getRoomsWithPaginate = async ({ pageParam = 1 }) => {
    const { data } = await http.get(`/rooms?page=${pageParam}`);
    return data.data;
};


export { getRooms, getRoomsWithPaginate };
