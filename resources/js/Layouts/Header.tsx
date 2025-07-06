import { useEffect, useState } from "react";
import { NavLink } from "../Components/Button";
import { Link } from "@inertiajs/react";
import { Menu, X } from "lucide-react";
import useIsMobile from "@/lib/use-media";

export default function Header() {
    const isMobile = useIsMobile();
    const [isStart, setIsStart] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScroll, setIsScroll] = useState(false);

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
        const startLoad = setTimeout(() => {
            setIsStart(true);
        }, 1000 * 3);

        const handleScroll = () => {
            const verticalScroll = window.scrollY;

            if (verticalScroll >= 80) {
                setIsScroll(true);
            } else {
                setIsScroll(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearTimeout(startLoad);
        };
    }, []);

    return (
        <header
            className={`fixed z-50 flex w-full flex-col text-white ${isMobileMenuOpen && isMobile ? "bg-black/50" : ""}`}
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
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/hotel"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Hotel
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/rooms"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Rooms
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/wellness"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Wellness
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/services"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Services
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                href="/contact"
                                onClick={() => setIsMobileMenuOpen(false)}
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
