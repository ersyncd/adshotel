import { lazy } from "react";
import { usePage } from "@inertiajs/react";

const Header = lazy(() => import("./Header"));
const Footer = lazy(() => import("./Footer"));

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { props } = usePage();

    const showHeader = props.showHeader !== false;
    const showFooter = props.showFooter !== false;

    return (
        <div className="relative">
            {showHeader && <Header />}
            <main className="relative min-h-screen w-full bg-neutral-950 text-white">
                {children}
            </main>
            {showFooter && <Footer />}
        </div>
    );
}
