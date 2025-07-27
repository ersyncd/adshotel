import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";

function Rooms() {
    const RoomsSuites = [
        {
            name: "Deluxe Room",
            price: "From $120",
            img: "luxury-hotel-reception-hall-lounge-restaurant-with-high-ceiling.webp",
        },
        {
            name: "Executive Suite",
            price: "From $180",
            img: "modern-luxury-hotel-office-reception-lounge-with-meeting-room.webp",
        },
        {
            name: "Presidential Suite",
            price: "From $350",
            img: "modern-studio-apartment-design-with-bedroom-living-space.webp",
        },
    ];

    return (
        <section className="px-6 py-20 text-white md:px-12 lg:px-24">
            <div className="mb-12 text-center">
                <TextAnimate
                    className="text-3xl font-bold md:text-4xl"
                    animation="blurIn"
                    by="word"
                    as="h2"
                    once
                >
                    Most Popular
                </TextAnimate>
                <p className="mt-2 text-white/70">
                    Explore our selection of comfortable and stylish rooms.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {RoomsSuites.map((room, i) => (
                    <BlurFade
                        key={i}
                        className="group relative overflow-hidden rounded-lg shadow-lg"
                        direction="up"
                        delay={0.4 + 0.2 * (i % 3)}
                        inView
                    >
                        <img
                            src={`/storage/images/rooms/${room.img}`}
                            alt={room.name}
                            className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                            fetchPriority="low"
                        />
                        <div className="absolute bottom-0 w-full bg-neutral-950/60 p-4">
                            <h3 className="text-lg font-semibold">
                                {room.name}
                            </h3>
                            <p className="text-sm text-white/80">
                                {room.price}
                            </p>
                        </div>
                    </BlurFade>
                ))}
            </div>
        </section>
    );
}

export default Rooms;
