import { TextAnimate } from "@/Components/ui/text-animate";

function About() {
    return (
        <section className="bg-neutral-950 px-6 py-20 text-white md:px-12 lg:px-24">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    Experience Redefined
                </TextAnimate>
                <p className="text-base text-white/80 md:text-lg">
                    ADSHotel is more than just a place to stay — it's a
                    lifestyle destination. Whether you're here for
                    business, pleasure, or both, we provide the perfect
                    blend of comfort, style, and service.
                </p>
            </div>
        </section>
    )
}


export default About;
