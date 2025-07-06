import { BlurFade } from "@/Components/ui/blur-fade";
import { TextAnimate } from "@/Components/ui/text-animate";

function Testimonial() {
    const testimonials = [
        {
            name: "Alexandra T.",
            text: "“I stayed for a weekend and it was the most relaxing experience I've had. Everything was perfect.”",
        },
        {
            name: "Dimas R.",
            text: "“The service, the food, the ambiance—outstanding. Highly recommend ADSHotel!”",
        },
        {
            name: "Lisa M.",
            text: "“Beautiful views, clean rooms, and truly luxurious service. Will come back soon.”",
        },
    ];

    return (
        <section className="relative z-10 bg-neutral-950 px-6 py-20 text-white md:px-12 lg:px-24">
            <TextAnimate
                className="mb-12 text-center text-3xl font-bold md:text-4xl"
                animation="blurIn"
                by="word"
                as="h2"
                once
            >
                What Our Guests Say
            </TextAnimate>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((review, i) => (
                    <BlurFade
                        key={i}
                        className="rounded-xl p-6 shadow ring-1 ring-white/20"
                        direction="up"
                        delay={0.1 * i}
                        offset={24}
                        inView
                    >
                        <p className="mb-4 text-white/90 italic">
                            {review.text}
                        </p>
                        <p className="text-sm font-semibold text-white/70">
                            {review.name}
                        </p>
                    </BlurFade>
                ))}
            </div>
        </section>
    );
}

export default Testimonial;
