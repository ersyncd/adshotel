import SuspendLoading from "@/components/elements/SuspendLoading";
import MainLayout from "@/components/layouts/MainLayout";
import { Suspense, lazy } from "react";
import { Head, WhenVisible } from "@inertiajs/react";
import { HeroBackground } from "@/components/elements/background";
import { withLayout } from "@/components/layouts/withLayout";
import { HeroWrapper } from "@/components/elements";
import Hero from "./Hero";
import About from "./About";
import SignatureServices from "./SignatureServices";
import Rooms from "./Rooms";
import MembershipCTA from "@/components/elements/MembershipCTA";
import FindUs from "./FindUs";

function Home({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <HeroBackground url="/images/hero.webp" brightness={50} preload />

            <HeroWrapper>
                <Hero />
                <WhenVisible fallback={<div className="w-full h-4"></div>} data="home">
                    <About />
                </WhenVisible>
                <WhenVisible fallback={<div className="w-full h-4"></div>} data="home">
                    <SignatureServices />
                </WhenVisible>
                <WhenVisible fallback={<div className="w-full h-4"></div>} data="home">
                    <Rooms />
                </WhenVisible>
                <WhenVisible fallback={<div className="w-full h-4"></div>} data="home">
                    <MembershipCTA />
                </WhenVisible>
                <WhenVisible fallback={<div className="w-full h-4"></div>} data="home">
                    <FindUs />
                </WhenVisible>
            </HeroWrapper>
        </>
    );
}

export default withLayout(Home, (page) => <MainLayout children={page} />);
