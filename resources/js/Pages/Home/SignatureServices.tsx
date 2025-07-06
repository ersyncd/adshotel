import { BlurFade } from "@/Components/ui/blur-fade";
import { TextAnimate } from "@/Components/ui/text-animate";
import {
    Martini,
    HeartPlus,
    WavesLadder,
    ConciergeBell
} from "lucide-react";

function SignatureServices() {

    const signatureServices = [
        {
            icon: Martini,
            title: "Rooftop Bar",
            desc: "Enjoy panoramic city views and curated cocktails.",
        },
        {
            icon: HeartPlus,
            title: "Spa & Wellness",
            desc: "Relax with massage therapies and sauna facilities.",
        },
        {
            icon: WavesLadder,
            title: "Infinity Pool",
            desc: "Swim with the skyline at our rooftop pool.",
        },
        {
            icon: ConciergeBell,
            title: "24/7 Concierge",
            desc: "Dedicated to fulfilling your every request.",
        },
    ];

    return (
        <section className="bg-neutral-950 px-6 py-20 text-white md:px-12 lg:px-24">
            <div className="mb-12 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    Our Signature Services
                </TextAnimate>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {
                    signatureServices.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <BlurFade
                                key={i}
                                className="rounded-lg bg-neutral-900 p-6 text-center shadow-lg"
                                direction="up"
                                delay={0.1 * i}
                                offset={24}
                                inView
                            >
                                <Icon className="w-8 h-8 text-primary mx-auto" />
                                <h3 className="text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm text-white/80">
                                    {item.desc}
                                </p>
                            </BlurFade>
                        )
                    })}
            </div>
        </section>
    )
}

export default SignatureServices;
