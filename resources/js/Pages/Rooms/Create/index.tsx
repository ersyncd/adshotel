import RangeCalendar from "@/components/elements/RangeCalendar"
import MainLayout from "@/components/layouts/MainLayout"
import { withLayout } from "@/components/layouts/withLayout"
import { Input } from "@/components/ui/Input"
import { Room } from "@/types/Room"
import { Head } from "@inertiajs/react"
import { ArrowLeft } from "lucide-react"
import http from "@/lib/http"
import { useState } from "react"

function Edit({ title, room }: { title: string, room: Room }) {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget as HTMLFormElement);
        const data = Object.fromEntries(formData.entries());

        setIsLoading(true);
        console.log("loading");
        try {

            const res = await http.post('/booking', data)
            console.log(res);
            console.log("sender");

        } catch (error) {
            return "Errors: " + error;
        } finally {
            console.log("not loading");
            setIsLoading(false);
        }
    }

    return (
        <>
            <Head title={title} />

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
                        <h2 className="text-4xl text-center font-bold">BOOKING</h2>
                        <div className="flex justify-center gap-2">
                            <span className="text-base">{room.name}</span>
                            -
                            <span className="text-base text-green-600">${(room.price / 16000).toFixed(2) + "(Days)"}</span>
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
