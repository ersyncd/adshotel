import { cn } from "@/lib/utils";

export default function HeroWrapper({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={cn("relative mx-auto w-full", className)}>
            {children}
        </div>
    );
}
