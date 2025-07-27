import SuspendLoading from "@/components/elements/SuspendLoading";
import MainLayout from "@/components/layouts/MainLayout";
import { Suspense, lazy } from "react";
import { Head } from "@inertiajs/react";
import { HeroBackground } from "@/components/elements/background";
import { withLayout } from "@/components/layouts/withLayout";
import { HeroWrapper } from "@/components/elements";

const Hero = lazy(() => import("./Hero"));
const About = lazy(() => import("./About"));
const SignatureServices = lazy(() => import("./SignatureServices"));
const Rooms = lazy(() => import("./Rooms"));
const MembershipCTA = lazy(() => import("@/components/elements/MembershipCTA"));
const FindUs = lazy(() => import("./FindUs"));

function Home({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <HeroBackground url="/images/hero.webp" brightness={50} preload />

            <Suspense fallback={<SuspendLoading />}>
                <HeroWrapper>
                    <Hero />
                    <About />
                    <SignatureServices />
                    <Rooms />
                    <MembershipCTA />
                    <FindUs />
                </HeroWrapper>
            </Suspense>
        </>
    );
}

export default withLayout(Home, (page) => <MainLayout children={page} />);
