import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import useIsMobile from "@/lib/use-media";
import { useState } from "react";

function Galleries() {
    const isMobile = useIsMobile();
    const [isShowMore, setIsShowMore] = useState(false);

    const galleries = [
        {
            title: "lobby",
            thumbnail:
                "modern-luxury-hotel-office-reception-lounge-with-meeting-room.webp",
        },
        {
            title: "room",
            thumbnail:
                "modern-studio-apartment-design-with-bedroom-living-space.webp",
        },
        {
            title: "pool",
            thumbnail: "hammocks-with-palm-trees.webp",
        },
        {
            title: "restaurant",
            thumbnail: "restaurant-interior.webp",
        },
        {
            title: "spa",
            thumbnail:
                "medium-vecteezy_spa-room-with-white-and-beige-decor_53369344_medium.webp",
        },
        {
            title: "view",
            thumbnail: "hammocks-near-pool.webp",
        },
    ];

    const maxItemsToShow = isShowMore || !isMobile ? 6 : 3;
    const displayedGalleries = galleries.slice(
        0,
        Math.min(maxItemsToShow, galleries.length),
    );

    return (
        <section className="relative z-10 min-h-screen space-y-12 px-6 py-20 text-white backdrop-blur-sm md:px-12 lg:px-24">
            <TextAnimate
                className="text-center text-3xl font-bold md:text-4xl"
                animation="blurIn"
                by="word"
                as="h2"
                once
            >
                Gallery & Atmosphere
            </TextAnimate>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayedGalleries.map(({ title, thumbnail }, i) => (
                    <BlurFade
                        key={i}
                        className="group content-visibility-auto relative flex items-center justify-center overflow-hidden rounded-xl shadow-lg will-change-transform"
                        direction="up"
                        delay={0.4 + 0.2 * (i % 3)}
                        inView
                    >
                        <span className="absolute z-10 w-full cursor-default text-center text-6xl font-extrabold text-balance duration-200 ease-in group-hover:text-transparent lg:text-7xl">
                            {title}
                        </span>
                        <img
                            src={`images/galleries/${thumbnail}`}
                            alt={thumbnail}
                            className="z-0 h-64 w-full object-cover brightness-50 transition-transform duration-500 group-hover:scale-105 group-hover:brightness-[60%]"
                            loading="lazy"
                            decoding="async"
                            fetchPriority="low"
                        />
                    </BlurFade>
                ))}
            </div>
            <button
                type="button"
                className="w-full text-center text-xs"
                onClick={() => setIsShowMore((prev) => !prev)}
                hidden={!isMobile}
            >
                Show {isShowMore ? "Less" : "More"}
            </button>
        </section>
    );
}

export default Galleries;
