import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import "./bootstrap";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

// Lazy-load semua halaman di folder Pages (tanpa eager)
const pages = import.meta.glob("./Pages/**/*.{ts,tsx}");

createInertiaApp({
    title: (title) => `${title ? title : "[None]"} - ${appName}`,

    resolve: async (name) => {
        const paths = [
            `./Pages/${name}.tsx`,
            `./Pages/${name}.ts`,
            `./Pages/${name}/index.tsx`,
            `./Pages/${name}/index.ts`,
        ];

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
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: "oklch(48.8% 0.243 264.376)",
    },
});
