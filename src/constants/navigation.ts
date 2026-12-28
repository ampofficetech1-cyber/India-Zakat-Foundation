// portal/src/constants/navigation.ts
import {
    BookOpen,
    CreditCard,
    FileText,
    HandCoins,
    Landmark,
    LayoutDashboard,
    UserRound,
    type LucideIcon,
} from "lucide-react";
import { ROUTES } from "./routes";

export type NavBadge = { label: string; tone: "count" | "warning" };
export type NavItem = { label: string; href: string; icon: LucideIcon; badge?: NavBadge };

// Badge values are mock until the API is wired
export const USER_NAV: NavItem[] = [
    { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
    { label: "My Causes", href: ROUTES.myCauses, icon: BookOpen, badge: { label: "5", tone: "count" } },
    { label: "Donations On My Causes", href: ROUTES.donationsOnMyCauses, icon: CreditCard },
    { label: "My Withdrawals", href: ROUTES.myWithdrawals, icon: Landmark, badge: { label: "Pending", tone: "warning" } },
    { label: "My Donations", href: ROUTES.myDonations, icon: HandCoins },
    { label: "My Blogs", href: ROUTES.myBlogs, icon: FileText },
    { label: "My Profile", href: ROUTES.profile, icon: UserRound },
];