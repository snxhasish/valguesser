"use client";

import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger, } from "@/components/ui/tooltip";
import { SiDiscord, SiGithub, SiValorant, SiX } from "react-icons/si";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaHome, FaUser } from "react-icons/fa";
import { FaChartSimple, FaShop } from "react-icons/fa6";

export default function Sidebar({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full h-screen flex flex-col items-center gap-2 p-0">
            <nav className="w-full flex justify-between items-center gap-4 px-8 py-4">
                <Avatar className="rounded-md">
                    <AvatarImage src="/valguesser.png" alt="ValGuesser" />
                    <AvatarFallback>V</AvatarFallback>
                </Avatar>

                <div className="flex justify-center items-center gap-4">
                    <NavbarLinkItem href="https://discord.gg/"><SiDiscord /></NavbarLinkItem>
                    <NavbarLinkItem href="https://github.com/snxhasish/valguesser"><SiGithub /></NavbarLinkItem>
                    <NavbarLinkItem href="https://x.com/snxhasish"><SiX /></NavbarLinkItem>
                </div>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Badge
                            variant="default"
                            className="px-5 py-1 text-base font-medium flex gap-4"
                        >
                            <SiValorant className="scale-150" />
                            <span>9999</span>
                        </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>ValGuesser Credits. Can be exchanged for in-shop rewards.</p>
                    </TooltipContent>
                </Tooltip>
            </nav>

            <FloatingNavbar />

            <div className="w-full h-full p-4">
                {children}
            </div>
        </div>
    )
}

export function NavbarLinkItem({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} target="_blank">
            <Button variant="link" className="text-secondary">
                {children}
            </Button>
        </Link>
    )
}

export function FloatingNavbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-1/2 left-6 -translate-y-1/2 z-50 bg-transparent">
            <div className="flex flex-col items-center gap-5 px-4 py-8 rounded-full bg-card/10 backdrop-blur-xs border shadow-card shadow-sm">
                <NavbarButton href="/" pathname={pathname}>
                    <FaHome className="size-5" />
                </NavbarButton>
                <NavbarButton href="/leaderboard" pathname={pathname}>
                    <FaChartSimple className="size-5" />
                </NavbarButton>
                <NavbarButton href="/shop" pathname={pathname}>
                    <FaShop className="size-5" />
                </NavbarButton>
                <NavbarButton href="/account" pathname={pathname}>
                    <FaUser className="size-5" />
                </NavbarButton>
            </div>
        </nav>
    );
}

function NavbarButton({ href, pathname = "/", children }: { href: string, pathname?: string, children: React.ReactNode }) {
    return (
        <Link href={href}>
            <Button size="icon-lg" variant={pathname === href ? "secondary" : "ghost"} className="rounded-full size-12">
                {children}
            </Button>
        </Link>
    );
}