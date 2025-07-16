import MainLayout from "@/components/layouts/MainLayout";
import { withLayout } from "@/components/layouts/withLayout";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { Head } from "@inertiajs/react";
import { SendHorizonal } from "lucide-react";
import { InputWithBlur } from "@/components/ui/InputWithBlur";
import { TextareaWithBlur } from "@/components/ui/TextareaWithBlur";
import { Instagram, LinkedIn, Whatsapp } from "@/components/icons";

function Contact({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />

            <section className="flex h-screen flex-col items-center justify-evenly p-4 pt-16 lg:flex-row">
                <div className="w-full max-w-xl text-white space-y-2 lg:space-y-6">
                    <TextAnimate
                        by="character"
                        className="text-center text-2xl lg:text-4xl"
                    >
                        Say Hello to everyone.
                    </TextAnimate>
                    <TextAnimate
                        by="character"
                        className="text-center text-xs lg:text-md"
                    >
                        contact@arusdigital.id | +62 812-7414-1926
                    </TextAnimate>
                </div>
                <div className="w-full max-w-xl text-white">
                    <form
                        action=""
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

                        <div className="flex flex-col lg:flex-row w-full space-y-6 lg:space-y-0 lg:space-x-4">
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
                    </form>
                </div>
            </section>
        </>
    );
}

export default withLayout(Contact, (page: React.ReactNode) => (
    <MainLayout children={page} />
));
