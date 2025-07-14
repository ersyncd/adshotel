import MainLayout from "@/components/layouts/MainLayout";
import SuspendLoading from "@/components/elements/SuspendLoading";
import { Head } from "@inertiajs/react";
import { HeroBackground } from "@/components/elements/background";
import { withLayout } from "@/components/layouts/withLayout";
import { lazy, Suspense } from "react";

const Hero = lazy(() => import("./Hero"));
const Galleries = lazy(() => import("./Galleries"));
const Testimonial = lazy(() => import("./Testimonial"));
const MembershipCTA = lazy(() => import("@/components/elements/MembershipCTA"));
const InfoList = lazy(() => import("./InfoList"));

function Hotel({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <HeroBackground url="/images/hero2.webp" brightness={50} />

            <Suspense fallback={<SuspendLoading />}>
                <Hero />
                <Galleries />
                <Testimonial />
                <MembershipCTA />
                <InfoList />
            </Suspense>
        </>
    );
}

export default withLayout(Hotel, (page) => <MainLayout children={page} />);
