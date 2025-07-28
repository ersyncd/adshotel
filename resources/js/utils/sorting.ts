import { Room } from "@/types/Room";

type sortingRoomsProps = {
    rooms: Room[];
    by?: "date" | "capacity";
    order?: "asc" | "desc";
};

const sortingRooms = ({
    rooms,
    by = "date",
    order = "desc",
}: sortingRoomsProps) => {
    return [...rooms].sort((a, b) => {
        let result = 0;
        switch (by) {
            case "date":
                result =
                    new Date(b.updated_at).getTime() -
                    new Date(a.updated_at).getTime();
                break;
            case "capacity":
                result = b.capacity - a.capacity;
                break;
            default:
                result = 0;
        }
        return order === "asc" ? -result : result;
    });
};

export { sortingRooms };
