import { useEffect, useState } from "react";
import { NavLink } from "../elements/button";
import { Link } from "@inertiajs/react";
import { Menu, X } from "lucide-react";
import useIsMobile from "@/lib/use-media";
import { cn } from "@/lib/utils";
import { useCurrencyType } from "@/stores/currency";

export default function Header() {
    const isMobile = useIsMobile();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScroll, setIsScroll] = useState(false);
    const { currency, setCurrency } = useCurrencyType();

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }

        return () => {
            document.body.classList.remove("overflow-hidden");
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const getCurrency = localStorage.getItem('currency') as | 'usd' | 'idr';
        setCurrency(getCurrency);

        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (scrollY > 100) {
                setIsScroll(true);
            } else {
                setIsScroll(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleCurrencyClick = (currency: 'usd' | 'idr') => {
        setCurrency(currency);
    };

    useEffect(() => {
        localStorage.setItem("currency", currency);
    }, [currency]);

    return (
        <header
            className={cn(
                "fixed z-50 flex w-full flex-col text-white lg:duration-300",
                isMobileMenuOpen && isMobile && "bg-black/80",
                isScroll && !isMobile && "bg-black/20 backdrop-blur-sm",
            )}
        >
            <div className="flex w-full flex-col items-center justify-between lg:flex-row lg:px-6">
                <div className="flex w-full justify-between px-6 py-4 lg:max-w-sm">
                    <div className="flex max-w-md flex-col space-y-1 lg:flex-row lg:space-y-0 lg:space-x-2">
                        <h1 className="text-xl font-extrabold lg:text-3xl">
                            ADSHotel
                        </h1>
                        <p className="my-auto text-xs lg:text-sm">
                            Your comfort is our priority
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setIsMobileMenuOpen((prev) => !prev);
                        }}
                        className="focus:outline-none lg:hidden"
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>

                <nav
                    className={`${isMobileMenuOpen ? "block" : "hidden"} w-full duration-500 lg:block`}
                >
                    <ul className="flex h-screen flex-col items-start space-y-8 px-6 py-2 lg:h-fit lg:flex-row lg:items-center lg:justify-evenly lg:space-y-0">
                        <li>
                            <NavLink
                                href="/"
                                onClick={() => setIsMobileMenuOpen(false)}
                                prefetch
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/hotel"
                                onClick={() => setIsMobileMenuOpen(false)}
                                prefetch
                            >
                                Hotel
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/rooms"
                                onClick={() => setIsMobileMenuOpen(false)}
                                prefetch
                            >
                                Rooms
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                prefetch
                            >
                                Contact
                            </NavLink>
                        </li>

                        <li className="lg:hidden">
                            <Link
                                href="/login"
                                className="text-sm hover:text-neutral-300"
                            >
                                Login
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="ml-auto hidden w-full max-w-sm justify-end gap-4 lg:flex">
                    <div className="flex items-center gap-2">
                        <button
                            className={cn(
                                "rounded-full px-3 py-1 text-sm border-2",
                                "transition-colors duration-200",
                                "border-white",
                                "text-white",
                                "hover:bg-white hover:text-black",
                                currency === "usd" && "bg-white text-black"
                            )}
                            type="button"
                            onClick={() => handleCurrencyClick("usd")}
                        >
                            USD
                        </button>
                        <button
                            className={cn(
                                "rounded-full px-3 py-1 text-sm border-2",
                                "transition-colors duration-200",
                                "border-white",
                                "text-white",
                                "hover:bg-white hover:text-black",
                                currency === "idr" && "bg-white text-black"
                            )}
                            type="button"
                            onClick={() => handleCurrencyClick("idr")}
                        >
                            IDR
                        </button>
                    </div>
                    <Link
                        href="/login"
                        className="min-w-28 rounded-full border-2 border-white px-4 py-2 text-center text-sm"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="min-w-28 rounded-full border-2 border-white bg-white px-4 py-2 text-center text-sm font-semibold text-black"
                    >
                        Register
                    </Link>
                </div>
            </div>
        </header>
    );
}
