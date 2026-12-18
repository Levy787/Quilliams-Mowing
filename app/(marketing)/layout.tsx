import { NavbarWithContent } from "@/components/layout/NavbarWithContent";
import { FooterWithContent } from "@/components/layout/FooterWithContent";
import { CookieBanner } from "@/components/CookieBanner";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { PersonSchema } from "@/components/seo/PersonSchema";
import { WebSiteSchema } from "@/components/seo/WebSiteSchema";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <LocalBusinessSchema />
            <PersonSchema />
            <WebSiteSchema />
            <NavbarWithContent />
            {children}
            <FooterWithContent />
            <CookieBanner />
        </>
    );
}
