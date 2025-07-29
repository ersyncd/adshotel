import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { Head, Link } from "@inertiajs/react";
import { SendHorizonal } from "lucide-react";
import { InputWithBlur } from "@/components/ui/InputWithBlur";
import { TextareaWithBlur } from "@/components/ui/TextareaWithBlur";
import { Instagram, LinkedIn, Whatsapp } from "@/components/icons";
import { useState } from "react";
import http from "@/lib/http";
import toast, { Toaster } from "react-hot-toast";
import SuspendLoading from "@/components/elements/SuspendLoading";

function Contact({ title }: { title: string }) {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const currentTarget = e.currentTarget as HTMLFormElement;
        const formData = new FormData(currentTarget);
        const data = Object.fromEntries(formData.entries());

        setIsLoading(true);

        const toastId = toast.loading("Sending message...");
        try {
            console.log(data);
            const res = await http.post("/contact", data);

            console.log(res);
            toast.success("Message sent successfully!", { id: toastId });
            currentTarget.reset();
        } catch {
            toast.error("Failed to send message. Please try again.", {
                id: toastId,
            });
            return;
        } finally {
            setIsLoading(false);
            toast.dismiss(toastId);
        }
    };

    return (
        <>
            <Head title={title} />

            <Toaster />

            {isLoading && (
                <div className="absolute z-50 min-h-screen w-full bg-black/50" />
            )}

            <section className="flex min-h-screen flex-col items-center justify-evenly p-4 pt-24 lg:flex-row">
                <div className="w-full max-w-xl space-y-2 text-white lg:space-y-6 mb-4">
                    <TextAnimate
                        by="character"
                        className="text-center text-2xl lg:text-4xl"
                    >
                        Say Hello to everyone.
                    </TextAnimate>
                    <TextAnimate
                        by="character"
                        className="lg:text-md text-center text-xs"
                    >
                        contact@arusdigital.id | +62 812-7414-1926
                    </TextAnimate>
                </div>
                <div className="w-full max-w-xl text-white">
                    <form
                        onSubmit={handleSubmit}
                        method="post"
                        className="flex flex-col space-y-6 lg:space-y-10"
                    >
                        <InputWithBlur
                            type="text"
                            id="name"
                            name="name"
                            autoComplete="name"
                            delay={0.1 * 1}
                        >
                            Name
                        </InputWithBlur>

                        <div className="flex w-full flex-col space-y-6 lg:flex-row lg:space-y-0 lg:space-x-4">
                            <InputWithBlur
                                type="text"
                                id="subject"
                                name="subject"
                                autoComplete="subject"
                                delay={0.1 * 2}
                            >
                                Subject
                            </InputWithBlur>
                            <InputWithBlur
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                delay={0.1 * 3}
                            >
                                Email
                            </InputWithBlur>
                        </div>

                        <TextareaWithBlur
                            id="message"
                            name="message"
                            autoComplete="message"
                            className="resize-none lg:min-h-52"
                            delay={0.1 * 4}
                        >
                            Message
                        </TextareaWithBlur>

                        <BlurFade
                            direction="right"
                            delay={0.1 * 5}
                            className="flex flex-col gap-4 lg:flex-row"
                        >
                            <div className="flex justify-between gap-4">
                                <a
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-4 duration-200 hover:bg-green-950 hover:px-8 lg:w-fit"
                                    href="https://wa.me/6281274141926"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Whatsapp className="text-[#25D366]" />
                                </a>
                                <a
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-4 duration-200 hover:bg-pink-950 hover:px-8 lg:w-fit"
                                    href="https://www.instagram.com/arusdigital.id"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Instagram className="text-[#FF0069]" />
                                </a>
                                <a
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-4 duration-200 hover:bg-blue-950 hover:px-8 lg:w-fit"
                                    href="https://www.linkedin.com/company/arus-digital-sinergi"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <LinkedIn className="text-[#0A66C2]" />
                                </a>
                            </div>
                            <button
                                type="submit"
                                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 px-6 py-4 duration-200 hover:bg-neutral-800 hover:px-8"
                            >
                                Submit
                                <SendHorizonal className="h-6 w-6" />
                            </button>
                        </BlurFade>
                        <div className="text-sm">
                            Need help? Read our{" "}
                            <Link prefetch cacheFor="10s" href="/faq" className="text-blue-400">
                                FAQ
                            </Link>
                            .
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}

export default withLayout(Contact, (page: React.ReactNode) => (
    <MainLayout children={page} />
));
