import { TextAnimate } from "@/Components/ui/text-animate";

function FindUs() {
    return (
        <section className="bg-neutral-950 px-6 py-20 text-white md:px-12 lg:px-24">
            <div className="mb-8 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    Find Us
                </TextAnimate>
                <p className="text-white/70">
                    We’re located in the heart of the city.
                </p>
            </div>
            <div className="h-96 w-full">
                <iframe
                    title="Location PT Arus Digital Sinergi"
                    src="https://www.google.com/maps?q=0.902458,104.5136445&output=embed"
                    className="h-full w-full rounded-xl border-0"
                    loading="lazy"
                ></iframe>
            </div>
        </section>
    )
}

export default FindUs;
