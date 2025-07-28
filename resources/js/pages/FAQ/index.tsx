import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { Head } from "@inertiajs/react";
import {
    ArrowLeft,
    ChevronRight,
    FileQuestionMark,
    GraduationCap,
    MoveRight,
} from "lucide-react";

function FAQ({ title }: { title: string }) {
    const faqData = [
        {
            category: "Booking & Reservations",
            questions: [
                {
                    question: "How do I book a room on ADSHotel?",
                    answer: "Search for your destination, select dates, choose a hotel, and follow the booking process. Payment is required to confirm your reservation.",
                },
                {
                    question: "Do I need an account to make a booking?",
                    answer: "No, you can book as a guest, but creating an account helps manage reservations and access exclusive deals.",
                },
                {
                    question: "How do I know if my booking is confirmed?",
                    answer: "You’ll receive a confirmation email with booking details. You can also check under 'My Bookings' in your account.",
                },
            ],
        },
        {
            category: "Cancellations & Refunds",
            questions: [
                {
                    question: "What is the cancellation policy?",
                    answer: "Policies vary by hotel. Check your booking details or contact the hotel directly.",
                },
                {
                    question: "How long does it take to receive a refund?",
                    answer: "Refunds are processed within 5–10 business days, depending on your bank.",
                },
            ],
        },
        {
            category: "Pricing & Payments",
            questions: [
                {
                    question: "Are taxes included in the price shown?",
                    answer: "Prices displayed include all mandatory taxes and fees unless stated otherwise.",
                },
                {
                    question: "What payment methods are accepted?",
                    answer: "We accept credit/debit cards, PayPal, and select regional payment options.",
                },
            ],
        },
        {
            category: "Hotel & Stay",
            questions: [
                {
                    question: "How do I check hotel amenities?",
                    answer: "Each hotel listing includes details like Wi-Fi, parking, breakfast, etc.",
                },
                {
                    question:
                        "Can I request special accommodations (e.g., wheelchair access)?",
                    answer: "Yes, note your needs during booking or contact the hotel directly.",
                },
            ],
        },
        {
            category: "Technical & Support",
            questions: [
                {
                    question:
                        "I didn’t receive a confirmation email. What should I do?",
                    answer: "Check your spam folder or contact support with your booking details.",
                },
                {
                    question: "How do I reset my password?",
                    answer: "Click 'Forgot Password' on the login page and follow the instructions.",
                },
            ],
        },
    ];

    return (
        <>
            <Head title={title} />
            <div className="mx-auto max-w-2xl px-4 py-20">
                {/* Back button */}
                <button
                    type="button"
                    className="group absolute top-4 left-4 z-10 cursor-pointer"
                    onClick={() =>
                        window.history.length > 1
                            ? window.history.back()
                            : window.location.assign("/rooms")
                    }
                    aria-label="Go back"
                >
                    <ArrowLeft className="h-8 w-8 rounded-full bg-white stroke-black p-1 duration-200 ease-in group-hover:scale-105" />
                </button>

                <h1 className="mb-6 text-3xl font-bold text-white">
                    Frequently Asked Questions
                </h1>

                <div className="space-y-6">
                    {faqData.map((category) => (
                        <div key={category.category} className="">
                            <div className="mb-4 flex items-center gap-2">
                                <GraduationCap className="h-6 w-6" />
                                <h2 className="text-xl font-semibold text-neutral-100">
                                    {category.category}
                                </h2>
                            </div>
                            <div className="space-y-4">
                                {category.questions.map((item, index) => (
                                    <div
                                        key={index}
                                        className="border-b border-neutral-400 p-6 shadow"
                                    >
                                        <div className="mb-4 flex items-center gap-2">
                                            <ChevronRight className="h-4 w-4" />
                                            <h3 className="text-lg font-medium text-neutral-200">
                                                {item.question}
                                            </h3>
                                        </div>
                                        <p className="text-neutral-400">
                                            {item.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default withLayout(FAQ, (page) => <MainLayout children={page} />);
