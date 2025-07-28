import { TextAnimate } from "@/components/ui/text-animate";

function About() {
    return (
        <section className="px-6 py-20 text-white md:px-12 lg:px-24">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    About Us
                </TextAnimate>
                <p className="text-base text-white/80 md:text-lg">
                    ADSHotel is your gateway to exceptional hospitality in the
                    heart of the city. We combine modern elegance with warm,
                    personalized service to create memorable experiences for
                    every guest. Whether you're traveling for business, leisure,
                    or a special occasion, our thoughtfully designed spaces and
                    dedicated team ensure your stay is comfortable, convenient,
                    and inspiring.
                </p>
            </div>
        </section>
    );
}

export default About;
