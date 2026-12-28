// portal/src/components/layout/Logo.tsx
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

type LogoVariant = "light" | "dark" | "mark";

// light = navy text, for white backgrounds (mobile header)
// dark  = white text, for the navy sidebar
// mark  = Z icon only, for the collapsed sidebar
const LOGOS: Record<LogoVariant, { src: string; width: number; height: number; className: string }> = {
    light: { src: "/iz-logo-full.png", width: 1600, height: 377, className: "h-11" },
    dark: { src: "/iz-logo-white.png", width: 1918, height: 280, className: "h-7" },
    mark: { src: "/iz-mark.png", width: 524, height: 512, className: "h-10" },
};

export function Logo({ variant = "light", className }: { variant?: LogoVariant; className?: string }) {
    const logo = LOGOS[variant];

    return (
        <Link href={ROUTES.dashboard} className={cn("flex shrink-0 items-center", className)}>
            <Image
                src={logo.src}
                alt="IndiaZakat.com – Giving with Purpose. An Initiative of Association of Muslim Professionals"
                width={logo.width}
                height={logo.height}
                priority
                className={cn("w-auto", logo.className)}
            />
        </Link>
    );
}