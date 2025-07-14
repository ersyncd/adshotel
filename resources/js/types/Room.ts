type Room = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    size: number;
    capacity: number;
    services: string[] | null;
    bedType: "king" | "queen" | null;
    type: "standard" | "deluxe" | "suite";
    status: "available" | "unavailable" | "maintenance";
    image: string | null;
    created_at: Date;
    updated_at: Date;
};

export type { Room };
