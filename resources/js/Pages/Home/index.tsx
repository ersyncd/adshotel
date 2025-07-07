import SuspendLoading from "@/Components/Elements/SuspendLoading";
import MainLayout from "@/Layouts/MainLayout";
import { Suspense, lazy } from "react";
import { Head } from "@inertiajs/react";
import { HeroBackground } from "@/Components/Background";
import { withLayout } from "@/Layouts/withLayout";
import { HeroWrapper } from "@/Components/Elements";

const Hero = lazy(() => import("./Hero"));
const About = lazy(() => import("./About"));
const SignatureServices = lazy(() => import("./SignatureServices"));
const Rooms = lazy(() => import("./Rooms"));
const MembershipCTA = lazy(() => import("@/Components/Elements/MembershipCTA"));
const FindUs = lazy(() => import("./FindUs"));

function Home({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <HeroBackground url="/images/hero.webp" brightness={50} />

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

export default withLayout(Home, (page) => <MainLayout>{page}</MainLayout>);
