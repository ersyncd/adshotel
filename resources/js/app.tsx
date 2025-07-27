import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./bootstrap";

const queryClient = new QueryClient();

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

const pages = import.meta.glob("./pages/**/*.{ts,tsx}", { eager: false });

createInertiaApp({
    title: (title) => `${title ? title : "[None]"} - ${appName}`,
    resolve: async (name) => {
        const paths = [`./pages/${name}.tsx`, `./pages/${name}.ts`];

        const match = paths.find((path) => path in pages);
        if (match) {
            const mod = (await pages[match]()) as {
                default: React.ComponentType;
            };
            return mod.default;
        }

        throw new Error(`❌ Page not found: ${name}`);
    },
    setup({
        el,
        App,
        props,
    }: {
        el: HTMLElement;
        App: React.ComponentType<any>;
        props: any;
    }) {
        createRoot(el).render(
            <QueryClientProvider client={queryClient}>
                <App {...props} />
            </QueryClientProvider>,
        );
    },

    progress: {
        color: "oklch(48.8% 0.243 264.376)",
    },
});
