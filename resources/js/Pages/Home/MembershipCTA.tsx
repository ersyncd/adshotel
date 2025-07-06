import { TextAnimate } from "@/Components/ui/text-animate";

function MembershipCTA() {
    return (
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-20 text-center text-white md:px-12 lg:px-24">
            <TextAnimate
                className="mb-4 text-3xl font-bold md:text-4xl"
                animation="blurIn"
                by="word"
                as="h2"
                once
            >
                Join ADSHotel Elite
            </TextAnimate>
            <p className="mb-6 text-white/90">
                Get exclusive discounts, priority access, and VIP perks.
            </p>
            <a
                href="/membership"
                className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-white/90"
            >
                Become a Member
            </a>
        </section>
    )
}

export default MembershipCTA;
