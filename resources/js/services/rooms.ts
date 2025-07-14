import http from "@/lib/http";
import { Room } from "@/types/Room";

const getRooms = async (): Promise<Room[]> => {
    const { data }: { data: Room[] } = await http.get("/rooms");
    return data;
};

export { getRooms };
