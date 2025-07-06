import { cn } from "@/lib/utils";

export default function HeroSection({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className={cn(
                "flex h-screen w-full items-center justify-center lg:p-8",
                className,
            )}
        >
            {children}
        </div>
    );
}
