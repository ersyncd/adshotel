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

const fetchBookings = async () => {
    try {
        const res = await http.get('/bookings');
        return res;
    } catch (error) {
        console.log(error);
    }
}

export default function RangeCalendar() {
    const [bookedDates, setBookedDates] = useState<string[]>([]);

    const page = usePage();

    const parseBookedDates = bookedDates.map(dateStr => new Date(dateStr));

    const getNextAvailableDate = (start: Date, maxCheck = 365): Date => {
        let candidate = new Date(start);
        for (let i = 0; i < maxCheck; i++) {
            const isBooked = parseBookedDates.some(d => isSameDay(d, candidate));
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

    interface SelectionRange {
        startDate: Date;
        endDate: Date;
        key: string;
    }

    const handleSelect = (ranges: RangeKeyDict): void => {
        const selection = ranges.selection as SelectionRange;
        const { startDate, endDate } = selection;

        const isInvalid: boolean = parseBookedDates.some((date: Date) =>
            date >= startDate && date <= endDate
        );

        if (isInvalid) {
            alert("The date range you selected includes dates that are already booked!");
            return;
        }

        setSelectionRange(selection);
    };

    useEffect(() => {
        const getBookings = async () => {
            const getBooks = await fetchBookings();

            const getRoomId = await http.get('/rooms/' + page.url.split('/')[2])

            if (getBooks) {
                const data = getBooks.data as [];
                const roomId = getRoomId.data?.id;
                const roomBookings = data.filter((booking: any) => booking.room_id === roomId);

                const booked = roomBookings.flatMap((booking: any) => {
                    const checkIn = new Date(booking.check_in);
                    const checkOut = new Date(booking.check_out);
                    const dates = [];
                    dates.push(checkIn.toDateString(), checkOut.toDateString());

                    return dates;
                });

                setBookedDates(booked)

            }
        }

        getBookings();
    }, [])

    return (
        <div className="w-full flex flex-col-reverse lg:flex-col gap-4">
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

            <div className="p-4 rounded-lg bg-neutral-900 border border-neutral-800 shadow-sm text-base">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col items-start">
                        <span className="text-xs text-neutral-500 uppercase font-semibold mb-1">Check-in</span>
                        <span className="font-medium text-neutral-200 tracking-wide">
                            {selectionRange.startDate.toLocaleDateString(undefined, {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </span>
                    </div>
                    <span className="mx-2">
                        <MoveRight />
                    </span>
                    <div className="flex flex-col items-start">
                        <span className="text-xs text-neutral-500 uppercase font-semibold mb-1">Check-out</span>
                        <span className="font-medium text-neutral-200 tracking-wide">
                            {selectionRange.endDate.toLocaleDateString(undefined, {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
