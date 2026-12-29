import { Suspense } from "react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import SEO from "./Components/SEO";

const appName = import.meta.env.VITE_APP_NAME || "JK Sons";

export const inertiaOptions = {
    title: (title) =>
        title ? (title.includes("JK Sons") ? title : `${title} - ${appName}`) : appName,

    resolve: async (name) => {
        const page = await resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        );

        const isDashboardOrAuth =
            name.startsWith("Admin/") ||
            name.startsWith("MarketingTeam/") ||
            name.startsWith("Auth/");

        if (!isDashboardOrAuth) {
            page.default.layout =
                page.default.layout ||
                ((pageElement) => (
                    <>
                        <SEO />
                        <Navbar />
                        {pageElement}
                        <Suspense>
                            <Footer />
                        </Suspense>
                    </>
                ));
        }

        return page;
    },

    progress: {
        color: "var(--color-primary)",
    },
};
