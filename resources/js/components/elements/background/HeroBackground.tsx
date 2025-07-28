import { cn } from "@/lib/utils";
import { Head } from "@inertiajs/react";
import { useState } from "react";

type HeroBackgroundProps = {
    className?: string;
    url: string;
    brightness?: number;
    contrast?: number;
    opacity?: number;
    preload?: boolean;
};

export default function HeroBackground({
    className,
    url,
    brightness = 70,
    contrast = 100,
    opacity = 0.5,
    preload = false,
}: HeroBackgroundProps) {
    const [loaded, setLoaded] = useState(false);

    return (
        <>
            <Head>
                <link
                    rel={preload ? "prefetch" : "prefetch"}
                    as="image"
                    href={url}
                    type="image/webp"
                />
            </Head>

            <img
                src={url}
                alt="Hero Background"
                className="hidden"
                onLoad={() => setLoaded(true)}
            />

            <div className="absolute inset-0 z-0 h-screen overflow-hidden bg-black">
                <img
                    src={url}
                    alt="Hero"
                    className={cn(
                        "h-full w-full object-cover transition-opacity duration-700 ease-out",
                        loaded ? "opacity-100" : "opacity-0",
                        className,
                    )}
                    style={{
                        filter: `brightness(${brightness}%) contrast(${contrast}%)`,
                    }}
                />
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background: `radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(0,0,0,${opacity}) 100%)`,
                    }}
                />
            </div>
        </>
    );
}
