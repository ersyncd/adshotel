import { lazy } from "react";

const Header = lazy(() => import("./Header"));

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative">
            <Header />
            <main className="relative min-h-screen w-full">{children}</main>
        </div>
    );
}
