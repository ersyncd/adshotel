import { Head } from "@inertiajs/react";
import { useState } from "react";

type HeroBackgroundProps = {
    url: string;
    brightness?: number;
    contrast?: number;
    opacity?: number;
};

export default function HeroBackground({
    url,
    brightness = 70,
    contrast = 100,
    opacity = 0.5,
}: HeroBackgroundProps) {
    const [loaded, setLoaded] = useState(false);

    return (
        <>
            <Head>
                <link rel="preload" as="image" href={url} type="image/webp" />
            </Head>

            <img
                src={url}
                alt="Hero Background"
                className="hidden"
                onLoad={() => setLoaded(true)}
            />

            <div className="absolute inset-0 -z-10 h-screen overflow-hidden bg-black">
                <img
                    src={url}
                    alt="Hero"
                    className={`h-full w-full object-cover transition-opacity duration-700 ease-out ${
                        loaded ? "opacity-100" : "opacity-0"
                    }`}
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
