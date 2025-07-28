import SuspendLoading from "@/components/elements/SuspendLoading";
import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { useDebounce } from "@/lib/debounce";
import { getRooms } from "@/services/rooms";
import { Room } from "@/types/Room";
import { sortingRooms } from "@/utils/sorting";
import { Head, Link } from "@inertiajs/react";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, MoveDown, MoveUp, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";

function Rooms({ title }: { title: string }) {
    const [order, setOrder] = useState<"asc" | "desc">("desc");
    const [category, setCategory] = useState<"date" | "capacity">("date");
    const [searchTerm, setSearchTerm] = useState<string>("");
    const debouchedSearchTerm = useDebounce(searchTerm, 300);

    const { data: roomsData = [], isLoading } = useQuery<Room[]>({
        queryKey: ["rooms"],
        queryFn: getRooms,
        staleTime: 1000 * 60 * 60,
    });

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value.toLowerCase();
        setSearchTerm(value);
    };

    const filteredSortedRooms = useMemo(() => {
        const filtered = roomsData.filter((room) => {
            return (
                room.name.toLowerCase().includes(debouchedSearchTerm) ||
                room.slug.toLowerCase().includes(debouchedSearchTerm)
            );
        });

        const sorted = sortingRooms({
            rooms: filtered,
            by: category,
            order: order,
        });

        return sorted;
    }, [roomsData, debouchedSearchTerm, category, order]);

    if (isLoading) return <SuspendLoading />;

    return (
        <>
            <Head title={title} />

            <section className="px-6 py-20 text-white md:px-12 lg:px-24">
                <div className="mb-12 text-center">
                    <TextAnimate
                        className="text-3xl font-bold md:text-4xl"
                        animation="blurIn"
                        by="word"
                        as="h2"
                        once
                    >
                        Rooms & Suites
                    </TextAnimate>
                    <p className="mt-2 text-white/70">
                        Tailored comfort for every type of traveler.
                    </p>
                    <div className="flex flex-col items-center justify-between gap-2 py-4 lg:flex-row">
                        <div className="flex w-full items-center gap-2 lg:max-w-sm">
                            <div className="flex gap-4 rounded-full px-4 py-2 ring ring-neutral-800">
                                <button
                                    type="button"
                                    onClick={() => setCategory("date")}
                                    className="cursor-pointer"
                                >
                                    <CalendarDays
                                        className={
                                            "h-5 w-5 " +
                                            (category === "date"
                                                ? "stroke-white"
                                                : "stroke-neutral-500")
                                        }
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setCategory("capacity")}
                                    className="cursor-pointer"
                                >
                                    <Users
                                        className={
                                            "h-5 w-5 " +
                                            (category === "capacity"
                                                ? "stroke-white"
                                                : "stroke-neutral-500")
                                        }
                                    />
                                </button>
                            </div>
                            <div className="flex gap-4 rounded-full px-4 py-2 ring ring-neutral-800">
                                <button
                                    type="button"
                                    className="flex cursor-pointer"
                                    onClick={() =>
                                        setOrder((prev) =>
                                            prev === "asc" ? "desc" : "asc",
                                        )
                                    }
                                    aria-label={`Sort order: ${order === "asc" ? "Ascending" : "Descending"}`}
                                >
                                    <MoveUp
                                        className={`aspect-square h-4 w-4 ${order === "asc" ? "stroke-neutral-500" : "stroke-neutral-50"}`}
                                    />
                                    <MoveDown
                                        className={`aspect-square h-4 w-4 ${order === "desc" ? "stroke-neutral-500" : "stroke-neutral-50"}`}
                                    />
                                </button>
                            </div>
                        </div>
                        <div className="flex w-full max-w-lg">
                            <input
                                type="search"
                                id="search-rooms"
                                name="search-rooms"
                                className="w-full max-w-md rounded-l-full border-none bg-inherit px-4 py-2 ring ring-neutral-800 outline-none"
                                placeholder="Search"
                                onChange={handleSearch}
                            />
                            <button
                                type="button"
                                className="cursor-pointer rounded-r-full border-none bg-neutral-800 px-4 py-2 ring ring-neutral-800 outline-none"
                            >
                                <Search />
                            </button>
                        </div>
                        <div className="flex w-full justify-end lg:max-w-sm">
                            <select
                                name=""
                                id=""
                                className="border-none bg-neutral-950 px-4 py-2 outline-none"
                            >
                                <option value="standard">standard</option>
                                <option value="suite">suite</option>
                                <option value="deluxe">deluxe</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {filteredSortedRooms.map((room, i) => {
                        const roomSlug: string = room.slug;
                        return (
                            <Link key={i} href={"/rooms/" + roomSlug}>
                                <BlurFade
                                    className="group relative overflow-hidden rounded-lg shadow-lg"
                                    direction="up"
                                    delay={0.4 + 0.2 * (i % 6)}
                                    inView
                                >
                                    <div className="absolute z-10 flex h-full w-full items-center justify-center opacity-0 duration-200 group-hover:opacity-100">
                                        <div className="flex flex-col text-center">
                                            <span className="text-4xl font-bold">
                                                Booking
                                            </span>
                                        </div>
                                    </div>
                                    <img
                                        src={`/storage/${room.image}`}
                                        alt={room.name}
                                        className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        loading="lazy"
                                        decoding="async"
                                        fetchPriority="low"
                                    />
                                    <div className="absolute bottom-0 w-full bg-neutral-950/60 p-2">
                                        <h3 className="text-lg font-semibold">
                                            {room.name}
                                        </h3>
                                        <p className="text-sm text-white/80">
                                            From $
                                            {(room.price / 16000).toFixed(2)}
                                        </p>
                                    </div>
                                </BlurFade>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </>
    );
}

export default withLayout(Rooms, (page) => <MainLayout children={page} />);
