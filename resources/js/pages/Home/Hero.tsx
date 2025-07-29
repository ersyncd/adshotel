import { HeroContent, HeroSection } from "@/components/elements";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { Link } from "@inertiajs/react";

function Hero() {
    const handleScroll = () => {
        window.scrollTo({ top: 800, behavior: "smooth" });
    };
    return (
        <HeroSection className="flex-col space-y-10 lg:flex-row lg:justify-between lg:px-8">
            <HeroContent className="mt-24 space-y-8 lg:mt-0">
                <BlurFade
                    className="w-fit rounded-full px-6 py-2 shadow-md ring-2 ring-white/20"
                    direction="right"
                    inView
                >
                    <TextAnimate
                        className="text-sm font-semibold tracking-wide text-white uppercase lg:text-base"
                        animation="blurIn"
                        by="word"
                        as="h2"
                        duration={0.5}
                        delay={0.2}
                        once
                    >
                        Welcome to ADSHotel
                    </TextAnimate>
                </BlurFade>
                <div className="mt-4 flex flex-col">
                    <TextAnimate
                        className="text-4xl font-bold text-white lg:text-6xl lg:leading-16"
                        animation="blurIn"
                        by="word"
                        as="span"
                        duration={1}
                        delay={0.4}
                        once
                    >
                        Experience luxury and comfort at its finest.
                    </TextAnimate>
                    <TextAnimate
                        className="text-md font-light text-white lg:text-4xl lg:leading-16"
                        animation="blurIn"
                        by="word"
                        as="span"
                        duration={1}
                        delay={0.6}
                        once
                    >
                        Discover exclusive deals and unforgettable stays with
                        ADSHOTEL.
                    </TextAnimate>
                </div>

                <BlurFade
                    className="mt-6 flex gap-4 w-full"
                    direction="up"
                    delay={0.8}
                    inView
                >
                    <Link
                        href="/rooms"
                        className="w-full rounded-full bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white shadow transition hover:bg-blue-700 lg:w-fit lg:min-w-34 lg:px-5 lg:py-2"
                        prefetch
                    >
                        Booking
                    </Link>
                    <button
                        type="button"
                        onClick={handleScroll}
                        className="w-full rounded-full border border-white/40 px-4 py-2 text-center text-sm font-medium text-white/90 transition hover:bg-white/10 lg:w-fit lg:min-w-34 lg:px-5 lg:py-2">
                        Continue
                    </button>
                </BlurFade>
            </HeroContent>

            <HeroContent className="items-end space-y-6 text-start">
                <BlurFade
                    direction="left"
                    delay={1}
                    inView
                    className="max-w-xs rounded-xl p-4 shadow-lg ring-2 ring-white/20"
                >
                    <h3 className="mb-2 text-lg font-semibold text-white">
                        Why Choose Us?
                    </h3>
                    <ul className="list-inside list-disc space-y-2 text-sm text-white/90">
                        <li className="leading-snug">
                            5-Star International Standard Rooms
                        </li>
                        <li className="leading-snug">
                            Infinity Pool with Ocean View
                        </li>
                        <li className="leading-snug">
                            24/7 Personal Concierge
                        </li>
                        <li className="leading-snug">
                            Luxury Spa & Wellness Center
                        </li>
                    </ul>
                </BlurFade>

                <BlurFade
                    direction="up"
                    delay={1.2}
                    inView
                    className="text-xs text-white/80 italic"
                >
                    "Hospitality is not just service – it’s an experience. Let
                    us redefine your stay."
                </BlurFade>
            </HeroContent>
        </HeroSection>
    );
}

export default Hero;
