import { HeroBackground } from "@/components/elements/background";
import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { cn } from "@/lib/utils";
import { Room } from "@/types/Room";
import { useCurrencyUtils } from "@/utils/convertCurrency";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

type RoomDetailsProps = {
    title: string;
    room: Room;
};

function RoomDetails({ title, room }: RoomDetailsProps) {
    const [isMore, setIsMore] = useState(false);
    const { convertTo } = useCurrencyUtils()

    return (
        <>
            <Head>
                <title>{title.toUpperCase()}</title>
            </Head>
            <HeroBackground
                url={`/storage/${room.image}`}
                brightness={50}
                contrast={110}
            />

            <button
                type="button"
                className="group fixed top-4 left-4 z-10 cursor-pointer"
                onClick={() =>
                    window.history.length > 1
                        ? window.history.back()
                        : window.location.assign("/rooms")
                }
                aria-label="Go back"
            >
                <ArrowLeft className="h-8 w-8 rounded-full bg-white stroke-black p-1 duration-200 ease-in group-hover:scale-105" />
            </button>

            <section className="relative h-10 min-h-screen w-full backdrop-blur-sm">
                <div className="flex h-screen items-center justify-center lg:p-4">
                    <div className="flex h-full w-full flex-col lg:overflow-hidden shadow lg:max-h-[60vh] lg:max-w-4xl lg:flex-row lg:rounded-2xl">
                        <div className="relative w-full">
                            <img
                                src={`/storage/${room.image}`}
                                alt={room.name}
                                className="aspect-square h-full w-full object-cover brightness-75 contrast-125"
                                loading="lazy"
                            />
                        </div>
                        <div className="relative h-full w-full lg:overflow-y-auto bg-white p-4 text-black">
                            <div className="h-full w-full lg:overflow-y-auto pb-24">
                                <h2 className="mb-1 text-3xl font-semibold tracking-tight">
                                    {room.name}
                                </h2>

                                <div className="relative mb-6">
                                    <p
                                        className={cn(
                                            "text-sm leading-relaxed text-neutral-700 transition-all duration-300",
                                            !isMore && "line-clamp-3",
                                        )}
                                    >
                                        {room.description ||
                                            "No description available."}
                                    </p>

                                    {!isMore && (
                                        <button
                                            type="button"
                                            onClick={() => setIsMore(true)}
                                            className="mt-1 text-xs font-medium text-blue-600 hover:underline"
                                        >
                                            Show more
                                        </button>
                                    )}
                                </div>

                                <ul className="mb-6 grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                                    <li>
                                        <span className="text-neutral-500">
                                            Type
                                        </span>
                                        <br />
                                        <span className="font-medium capitalize">
                                            {room.type}
                                        </span>
                                    </li>
                                    <li>
                                        <span className="text-neutral-500">
                                            Bed
                                        </span>
                                        <br />
                                        <span className="font-medium capitalize">
                                            {room.bedType
                                                ? room.bedType
                                                : "N/A"}
                                        </span>
                                    </li>
                                    <li>
                                        <span className="text-neutral-500">
                                            Size
                                        </span>
                                        <br />
                                        <span className="font-medium">
                                            {room.size} m²
                                        </span>
                                    </li>
                                    <li>
                                        <span className="text-neutral-500">
                                            Max Capacity
                                        </span>
                                        <br />
                                        <span className="font-medium">
                                            {room.capacity} guest
                                            {room.capacity > 1 ? "s" : ""}
                                        </span>
                                    </li>
                                    <li>
                                        <span className="text-neutral-500">
                                            Status
                                        </span>
                                        <br />
                                        <span
                                            className={cn(
                                                "rounded-full px-2 py-1 text-xs font-medium capitalize",
                                                room.status == "available"
                                                    ? "bg-green-500/10 text-green-600 ring ring-green-600"
                                                    : room.status ===
                                                        "unavailable"
                                                        ? "bg-red-500/10 text-red-600 ring ring-red-600"
                                                        : "bg-yellow-500/10 text-yellow-600 ring ring-yellow-600",
                                            )}
                                        >
                                            {room.status}
                                        </span>
                                    </li>
                                    <li>
                                        <span className="text-neutral-500">
                                            Price
                                        </span>
                                        <br />
                                        <span className="font-medium text-green-600">
                                            {convertTo(room.price)}
                                        </span>
                                    </li>
                                </ul>

                                <div className="mb-6">
                                    <span className="mb-2 block text-sm text-neutral-500">
                                        Services
                                    </span>
                                    <div className="flex flex-wrap gap-2">
                                        {Array.isArray(room.services) &&
                                            room.services.length > 0 ? (
                                            room.services.map((item, i) => (
                                                <span
                                                    key={i}
                                                    className="rounded-full border border-blue-500 bg-blue-50 px-3 py-1 text-xs text-blue-600"
                                                >
                                                    {item}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-sm text-neutral-400">
                                                -
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="shadow-t absolute inset-x-0 bottom-0 z-10 flex w-full justify-between gap-4 bg-white/90 p-4 backdrop-blur-sm">
                                <Link
                                    prefetch
                                    href={room.slug + "/create"}
                                    className="w-full cursor-pointer rounded-full bg-blue-600 px-4 py-2 text-center font-semibold text-white transition hover:bg-blue-700 lg:px-8"
                                >
                                    Book Now
                                </Link>
                                <a
                                    href={`https://wa.me/6281274141926?text=${encodeURI(`Hello, I would like to consult about the room: ${room.name}`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full cursor-pointer rounded-full border border-blue-500 bg-white px-4 py-2 text-center font-semibold text-blue-600 transition hover:bg-blue-50 lg:px-8"
                                >
                                    Consultation
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default withLayout(RoomDetails, (page) => (
    <MainLayout children={page} />
));
