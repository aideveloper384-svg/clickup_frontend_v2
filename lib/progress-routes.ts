import {
  accountLinks,
  footerGroups,
  navigationMenus,
  pricingLink,
} from "@/lib/navigation";

const navigationRoutes = navigationMenus.flatMap((menu) =>
  menu.items.map((item) => item.href),
);
const footerRoutes = footerGroups.flatMap((group) =>
  group.links.map((link) => link.href),
);

export const progressRoutes: string[] = Array.from(
  new Set([
    "/",
    "/faqs",
    pricingLink.href,
    accountLinks.login.href,
    accountLinks.signup.href,
    ...navigationRoutes,
    ...footerRoutes,
  ]),
).sort();
