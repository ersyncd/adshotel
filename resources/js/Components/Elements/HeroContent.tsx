import { cn } from "@/lib/utils";

export default function HeroContent({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className={cn(
                "max-w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-[50%]",
                className,
            )}
        >
            {children}
        </div>
    );
}
