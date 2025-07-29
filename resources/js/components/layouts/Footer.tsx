import { Mail, MapPin, Phone } from "lucide-react";
import { Instagram, LinkedIn, Whatsapp } from "@/components/icons";
import { Link } from "@inertiajs/react";

function Footer() {
    return (
        <footer className="bg-neutral-950 px-6 pt-32 pb-10 text-white md:px-16">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="relative">
                    <h2 className="mb-2 text-2xl font-bold">ADSHotel</h2>
                    <p className="text-sm text-neutral-400">
                        Discover exclusive deals and unforgettable stays with
                        ADSHOTEL.
                    </p>
                    <div className="mt-4 flex space-x-4">
                        <a
                            href="https://wa.me/6281274141926"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Whatsapp />
                        </a>
                        <a
                            href="https://www.instagram.com/arusdigital.id"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Instagram />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/arus-digital-sinergi"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <LinkedIn />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-lg font-semibold">Navigations</h3>
                    <ul className="space-y-2 text-sm text-neutral-300">
                        <li>
                            <Link prefetch cacheFor="10s" href="/" className="hover:underline">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link prefetch cacheFor="10s" href="/rooms" className="hover:underline">
                                Rooms
                            </Link>
                        </li>
                        <li>
                            <Link prefetch cacheFor="10s" href="/contact" className="hover:underline">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link prefetch cacheFor="10s" href="/faq" className="hover:underline">
                                FAQ
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-3 text-lg font-semibold">Contact us</h3>
                    <ul className="space-y-2 text-sm text-neutral-300">
                        <li className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            <span>contact@arusdigital.id</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>+62 812 7414 1926</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>
                                Jl. Hang Kasturi Gg. Elang Laut No. 1A,
                                Kepulauan Riau.
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="mt-10 border-t border-neutral-800 pt-6 text-center text-sm text-neutral-400">
                &copy; {new Date().getFullYear()} ADSHotel. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
