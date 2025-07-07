import MainLayout from "@/Layouts/MainLayout";
import SuspendLoading from "@/Components/Elements/SuspendLoading";
import { Head } from "@inertiajs/react";
import { HeroBackground } from "@/Components/Background";
import { withLayout } from "@/Layouts/withLayout";
import { lazy, Suspense } from "react";

const Hero = lazy(() => import("./Hero"));
const Galleries = lazy(() => import("./Galleries"));
const Testimonial = lazy(() => import("./Testimonial"));
const MembershipCTA = lazy(() => import("@/Components/Elements/MembershipCTA"));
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

export default withLayout(Hotel, (page) => <MainLayout>{page}</MainLayout>);
