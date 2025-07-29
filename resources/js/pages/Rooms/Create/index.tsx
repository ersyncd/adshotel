import RangeCalendar from "@/components/elements/RangeCalendar";
import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { Input } from "@/components/ui/Input";
import { Room } from "@/types/Room";
import { Head } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import http from "@/lib/http";
import toast, { Toaster } from "react-hot-toast";
import { isAxiosError } from "axios";
import { useCurrencyUtils } from "@/utils/convertCurrency";

function Edit({ title, room }: { title: string; room: Room }) {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { convertTo } = useCurrencyUtils();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const currentTarget = e.currentTarget as HTMLFormElement;
        const formData = new FormData(currentTarget);
        const data = Object.fromEntries(formData.entries());

        setIsLoading(true);

        try {
            const response = await toast.promise(http.post("/bookings", data), {
                loading: "Processing booking...",
                success: (res) => res.data.message || "Booking successful!",
                error: (error) => {
                    if (isAxiosError(error) && error.response?.data) {
                        const resData = error.response.data;
                        if (resData.error) return `${resData.error}`;
                        if (resData.message) return `${resData.message}`;
                    }
                    return "An unknown error occurred.";
                },
            });

            if (response.status === 201) return currentTarget.reset();
        } catch (error) {
            console.error("Booking failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Head title={title} />

            <Toaster />

            {isLoading && (
                <div className="absolute z-50 min-h-screen w-full bg-black/50" />
            )}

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

            <section className="flex min-h-screen items-center justify-center py-4">
                <div className="w-full max-w-3xl">
                    <form onSubmit={handleSubmit} method="post">
                        <h2 className="mb-2 text-center text-4xl font-bold">
                            {room.name}
                        </h2>
                        <div className="flex justify-center gap-2">
                            <span className="text-base text-green-600">
                                {convertTo(room.price)}
                            </span>
                        </div>
                        <div className="mb-4 w-full p-4">
                            <Input
                                type="hidden"
                                id="room_id"
                                name="room_id"
                                value={room.id}
                                required
                                readOnly
                            />

                            <div className="flex flex-col gap-4 lg:flex-row">
                                <Input
                                    type="text"
                                    name="guest_name"
                                    className="mb-4 py-5"
                                    placeholder="Name"
                                    required
                                    autoFocus
                                />
                                <Input
                                    type="email"
                                    name="guest_email"
                                    placeholder="Email"
                                    required
                                    className="mb-4 py-5"
                                />
                            </div>
                            <div className="flex flex-col gap-4 lg:flex-row">
                                <RangeCalendar />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-4 px-4 lg:flex-row">
                            {/* <button
                                type="button"
                                className="w-full cursor-pointer rounded-xl bg-green-600 px-4 py-2 font-semibold text-nowrap duration-200 hover:bg-green-500 hover:px-6 lg:w-fit"
                            >
                                Check Availability
                            </button> */}
                            <button
                                type="submit"
                                className="w-full cursor-pointer rounded-xl bg-neutral-900 px-4 py-2 font-semibold text-nowrap duration-200 hover:bg-neutral-800 hover:px-6"
                                disabled={isLoading}
                            >
                                {!isLoading ? (
                                    "Book Now"
                                ) : (
                                    <svg
                                        className="mx-auto size-5 animate-spin"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}

export default withLayout(Edit, (page: React.ReactNode) => (
    <MainLayout children={page} />
));
