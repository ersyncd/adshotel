import RangeCalendar from "@/components/elements/RangeCalendar"
import MainLayout from "@/components/layouts/MainLayout"
import { withLayout } from "@/components/layouts/withLayout"
import { Input } from "@/components/ui/Input"
import { Room } from "@/types/Room"
import { Head } from "@inertiajs/react"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import http from "@/lib/http"
import toast, { Toaster } from 'react-hot-toast';
import { isAxiosError } from "axios"

function Edit({ title, room }: { title: string, room: Room }) {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const currentTarget = e.currentTarget as HTMLFormElement;
        const formData = new FormData(currentTarget);
        const data = Object.fromEntries(formData.entries());

        setIsLoading(true);

        try {
            const response = await toast.promise(
                http.post('/bookings', data),
                {
                    loading: 'Processing booking...',
                    success: (res) => res.data.message || 'Booking successful!',
                    error: (error) => {
                        if (isAxiosError(error) && error.response?.data) {
                            const resData = error.response.data;
                            if (resData.error) return `Error: ${resData.error}`;
                            if (resData.message) return `Error: ${resData.message}`;
                        }
                        return 'An unknown error occurred.';
                    }
                }
            );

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
                <div className="absolute w-full min-h-screen bg-black/50 z-50" />
            )}

            <section className="flex justify-center items-center min-h-screen py-4">
                <div className=" w-full max-w-3xl">
                    <form onSubmit={handleSubmit} method="post">
                        <button
                            type="button"
                            className="group absolute top-4 left-4 z-10 cursor-pointer"
                            onClick={() =>
                                window.history.length > 1
                                    ? window.history.back()
                                    : window.location.assign("/rooms")
                            }
                            aria-label="Go back"
                        >
                            <ArrowLeft className="h-8 w-8 rounded-full bg-white stroke-black p-1 duration-200 ease-in group-hover:scale-105" />
                        </button>
                        <h2 className="text-4xl text-center font-bold mb-2">{room.name}</h2>
                        <div className="flex justify-center gap-2">
                            <span className="text-base text-green-600">${(room.price / 16000).toFixed(2)}</span>
                        </div>
                        <div className="w-full mb-4 p-4">
                            <Input
                                type="hidden"
                                id="room_id"
                                name="room_id"
                                value={room.id}
                                required
                                readOnly
                            />

                            <div className="flex flex-col lg:flex-row gap-4">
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
                            <div className="flex flex-col lg:flex-row gap-4">
                                <RangeCalendar />
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 px-4">
                            <button
                                type="button"
                                className="w-full lg:w-fit text-nowrap cursor-pointer font-semibold px-4 py-2 hover:px-6 duration-200 bg-green-600 hover:bg-green-500 rounded-xl">
                                Check Availability
                            </button>
                            <button
                                type="submit"
                                className="w-full text-nowrap cursor-pointer font-semibold px-4 py-2 hover:px-6 duration-200 bg-neutral-900 hover:bg-neutral-800 rounded-xl"
                                disabled={isLoading}
                            >
                                {!isLoading ? "Book Now" : (
                                    <svg className="mx-auto size-5 animate-spin" viewBox="0 0 24 24" fill="none">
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
    )

}

export default withLayout(Edit, (page: React.ReactNode) => <MainLayout children={page} />)
