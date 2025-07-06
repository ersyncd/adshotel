import { TextAnimate } from "@/Components/ui/text-animate";

function InfoList() {
    const infoList = [
        {
            title: "Check-in & Check-out",
            content: "Check-in: 14:00 - 23:00\nCheck-out: Until 12:00",
        },
        {
            title: "Pet Policy",
            content: "Pets are not allowed, except certified service animals.",
        },
        {
            title: "Parking",
            content:
                "Valet and self-parking available. EV charging stations on site.",
        },
        {
            title: "Cancellation Policy",
            content:
                "Free cancellation up to 24 hours before check-in. Terms apply.",
        },
    ];

    return (
        <section className="relative z-10 space-y-12 bg-neutral-950 px-6 py-20 text-white md:px-12 lg:px-24">
            <TextAnimate
                className="text-center text-3xl font-bold md:text-4xl"
                animation="blurIn"
                by="word"
                as="h2"
                once
            >
                Need to Know
            </TextAnimate>
            <div className="grid grid-cols-1 gap-10 text-sm text-white/80 md:grid-cols-2">
                {infoList.map(({ title, content }, i) => (
                    <div key={i}>
                        <h3 className="mb-2 font-semibold text-white">
                            {title}
                        </h3>
                        <p className="whitespace-pre-line">{content}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default InfoList;
