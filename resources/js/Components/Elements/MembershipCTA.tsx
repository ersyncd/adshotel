import { TextAnimate } from "@/components/ui/text-animate";

function MembershipCTA() {
    return (
        <section className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-20 text-white shadow-2xl md:px-12 lg:px-24">
            <div className="mx-auto max-w-3xl space-y-6 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    Join the ADSHotel Elite Club
                </TextAnimate>
                <p className="text-lg text-white/90">
                    Get access to exclusive member rates, early access to deals,
                    and priority services across all our locations.
                </p>
                <a
                    href="/membership"
                    className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-gray-100"
                >
                    Become a Member
                </a>
            </div>
        </section>
    );
}

export default MembershipCTA;
