import MainLayout from "@/components/layouts/MainLayout";
import SuspendLoading from "@/components/elements/SuspendLoading";
import { Head, WhenVisible } from "@inertiajs/react";
import { HeroBackground } from "@/components/elements/background";
import { withLayout } from "@/components/layouts/withLayout";
import { lazy, Suspense } from "react";
import Hero from "./Hero";
import Galleries from "./Galleries";
import Testimonial from "./Testimonial";
import MembershipCTA from "@/components/elements/MembershipCTA";
import InfoList from "./InfoList";

function Hotel({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <HeroBackground url="/images/hero2.webp" brightness={50} />

            <Hero />
            <WhenVisible fallback={<div className="w-full h-4"></div>} data="hotel">
                <Galleries />
            </WhenVisible>
            <WhenVisible fallback={<div className="w-full h-4"></div>} data="hotel">
                <Testimonial />
            </WhenVisible>
            <WhenVisible fallback={<div className="w-full h-4"></div>} data="hotel">
                <MembershipCTA />
            </WhenVisible>
            <WhenVisible fallback={<div className="w-full h-4"></div>} data="hotel">
                <InfoList />
            </WhenVisible>
        </>
    );
}

export default withLayout(Hotel, (page) => <MainLayout children={page} />);
