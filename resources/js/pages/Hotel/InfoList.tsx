import { TextAnimate } from "@/components/ui/text-animate";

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
        <section className="relative z-10 space-y-12 px-6 py-20 text-white md:px-12 lg:px-24">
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
                    <div key={i} className="p-6 group">
                        <h3 className="mb-2 font-semibold text-white">
                            {title}
                        </h3>
                        <p className="whitespace-pre-line">{content}</p>
                        <div className="relative w-full h-[1px] bg-white/20 my-6 flex items-center">
                            <div className="w-0 h-full group-hover:w-full bg-gradient-to-r from-blue-600 to-purple-600 duration-700 ease-out"></div>
                            <div className="w-2 h-2 bg-blue-600 rounded-full group-hover:bg-purple-600 duration-1000 ease-in-out"></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default InfoList;
