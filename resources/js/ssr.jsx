import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
import { ThemeProvider } from "./Contexts/ThemeContext";
import { inertiaOptions } from "./inertiaOptions";

createServer((page) => createInertiaApp({
    ...inertiaOptions,
    page,
    render: renderToString,
    setup: ({ App, props }) => (
        <ThemeProvider>
            <App {...props} />
        </ThemeProvider>
    ),
}), { host: process.env.INERTIA_SSR_HOST || "127.0.0.1" });
