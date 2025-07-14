import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { BedDouble, Utensils, StretchHorizontal } from "lucide-react";

function Hero() {
    const features = [
        {
            title: "Spacious & Elegant Rooms",
            description:
                "Enjoy breathtaking views and refined interiors that ensure restful nights and productive mornings.",
            icon: BedDouble,
        },
        {
            title: "Fine Dining Experiences",
            description:
                "Savor gourmet dishes and curated drinks at our rooftop bar, crafted by culinary experts.",
            icon: Utensils,
        },
        {
            title: "Wellness & Relaxation",
            description:
                "Refresh your body and mind with our spa treatments, yoga lounge, and 24/7 fitness studio.",
            icon: StretchHorizontal,
        },
    ];

    return (
        <section className="relative z-10 min-h-screen space-y-16 pt-32 text-white md:px-12 lg:px-24">
            <div className="mt-80 max-w-4xl space-y-6 px-6 lg:mt-0">
                <TextAnimate
                    className="text-3xl leading-tight font-bold md:text-5xl lg:leading-16"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    duration={0.5}
                    once
                >
                    Discover the Essence of Luxury Hospitality
                </TextAnimate>
                <TextAnimate
                    className="text-base leading-relaxed text-white/80 md:text-lg"
                    animation="blurIn"
                    by="word"
                    as="p"
                    duration={1}
                    once
                >
                    At ADSHotel, we redefine what it means to stay in style. Set
                    in the heart of the city, our hotel blends sophisticated
                    design with thoughtful comfort and world-class service.
                </TextAnimate>
            </div>

            <div className="w-full bg-neutral-950 py-8 lg:bg-transparent">
                <div className="grid grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map(({ title, description, icon }, i) => {
                        const Icon = icon;
                        return (
                            <BlurFade
                                key={i}
                                className="space-y-3 rounded-2xl bg-black/30 p-6 shadow ring-1 ring-white/20 transition duration-300 hover:scale-[1.02]"
                                direction="up"
                                delay={0.1 * i}
                                offset={24}
                                inView
                            >
                                <Icon className="h-8 w-8" />
                                <h3 className="text-xl font-semibold">
                                    {title}
                                </h3>
                                <p className="text-sm text-white/80">
                                    {description}
                                </p>
                            </BlurFade>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Hero;
