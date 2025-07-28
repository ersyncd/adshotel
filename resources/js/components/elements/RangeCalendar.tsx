import React, { useEffect, useState } from "react";
import { DateRange } from "react-date-range";
import { addDays, isSameDay } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import type { RangeKeyDict } from "react-date-range";
import { MoveRight } from "lucide-react";
import useIsMobile from "@/lib/use-media";
import http from "@/lib/http";
import { usePage } from "@inertiajs/react";
import toast from "react-hot-toast";

type Booking = {
    room_id: number;
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    status: string;
    notes?: string;
};

type SelectionRange = {
    startDate: Date;
    endDate: Date;
    key: string;
};

const fetchBookings = async () => {
    try {
        const res = await http.get("/bookings");
        return res;
    } catch (error) {
        console.log(error);
    }
};

export default function RangeCalendar() {
    const [bookedDates, setBookedDates] = useState<Date[]>([]);

    const page = usePage();

    const parseBookedDates = bookedDates.map((dateStr) => new Date(dateStr));

    const getNextAvailableDate = (start: Date, maxCheck = 365): Date => {
        let candidate = new Date(start);
        for (let i = 0; i < maxCheck; i++) {
            const isBooked = parseBookedDates.some((d) =>
                isSameDay(d, candidate),
            );

            if (!isBooked) {
                return candidate;
            }
            candidate = addDays(candidate, 1);
        }
        return addDays(start, 1);
    };

    const firstAvailableDate = getNextAvailableDate(new Date());
    const isMobile = useIsMobile();

    const [selectionRange, setSelectionRange] = useState({
        startDate: firstAvailableDate,
        endDate: addDays(firstAvailableDate, 1),
        key: "selection",
    });

    const handleSelect = (ranges: RangeKeyDict): void => {
        const selection = ranges.selection as SelectionRange;

        const { startDate, endDate } = selection;

        const isInvalid: boolean = parseBookedDates.some(
            (date: Date) => date >= startDate && date <= endDate,
        );

        if (isInvalid) {
            toast.error(
                "The date range you selected includes dates that are already booked!",
            );
            return;
        }

        setSelectionRange(selection);
    };

    useEffect(() => {
        const getBookings = async () => {
            const getBooks = await fetchBookings();
            const getRoomId = await http.get(
                "/rooms/" + page.url.split("/")[2],
            );

            if (getBooks) {
                const data = getBooks.data;
                const roomId = getRoomId.data?.id;
                const roomBookings = data.filter(
                    (booking: Booking) => booking.room_id === roomId,
                );

                const booked = roomBookings.flatMap((booking: Booking) => {
                    const checkIn = new Date(booking.check_in);
                    const checkOut = new Date(booking.check_out);
                    const diffTime = checkOut.getTime() - checkIn.getTime();
                    const diffDays = diffTime / (1000 * 60 * 60 * 24);
                    const dates: Date[] = [];

                    for (let i = 0; i <= diffDays; i++) {
                        dates.push(new Date(checkIn));
                        checkIn.setDate(checkIn.getDate() + 1);
                    }

                    return dates;
                });
                setBookedDates(booked);
            }
        };

        getBookings();
    }, []);

    return (
        <div className="flex w-full flex-col-reverse gap-4 lg:flex-col">
            <DateRange
                ranges={[selectionRange]}
                onChange={handleSelect}
                minDate={new Date()}
                disabledDates={parseBookedDates}
                moveRangeOnFirstSelection={false}
                months={isMobile ? 1 : 2}
                direction="horizontal"
            />

            <input
                id="check_in"
                name="check_in"
                type="hidden"
                value={selectionRange.startDate.toDateString()}
            />
            <input
                id="check_out"
                name="check_out"
                type="hidden"
                value={selectionRange.endDate.toDateString()}
            />

            <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 text-base shadow-sm">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col items-start">
                        <span className="mb-1 text-xs font-semibold text-neutral-500 uppercase">
                            Check-in
                        </span>
                        <span className="font-medium tracking-wide text-neutral-200">
                            {selectionRange.startDate.toLocaleDateString(
                                undefined,
                                {
                                    weekday: "short",
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                },
                            )}
                        </span>
                    </div>
                    <div className="mx-2 flex flex-col items-center justify-center">
                        <MoveRight />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="mb-1 text-xs font-semibold text-neutral-500 uppercase">
                            Check-out
                        </span>
                        <span className="font-medium tracking-wide text-neutral-200">
                            {selectionRange.endDate.toLocaleDateString(
                                undefined,
                                {
                                    weekday: "short",
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                },
                            )}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
