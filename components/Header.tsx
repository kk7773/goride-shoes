
"use client";

import Link from "next/link";
import { Menu, Search, Heart, ShoppingBag, MoveRight } from "lucide-react";
import { useState } from "react";

const menuItems = [
    { title: "Best Seller", href: "#" },
    { title: "Just Launched", href: "#" },
    // { title: "Corporate Gifts", href: "#" },
    { title: "Bulk Orders", href: "#bulk-form" },
];

export default function Header() {
    const [mobileMenu, setMobileMenu] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
            <div className="container mx-auto px-4">
                <div className="flex h-20 items-center justify-between">
                    {/* Mobile Menu */}
                    <button
                        className="lg:hidden"
                        onClick={() => setMobileMenu(!mobileMenu)}
                    >
                        <Menu size={24} />
                    </button>

                    {/* Logo */}
                    <Link href="/" className="font-bold text-2xl">
                        <img src={"/logo.webp"} />
                        {/* BULK<span className="text-orange-500">STORE</span> */}
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {menuItems.map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="font-semibold hover:text-black transition hover:underline underline-offset-4"
                            >
                                {item.title}
                            </Link>
                        ))}
                    </nav>
                    

                    {/* Search */}
                    <div className="hidden lg:flex items-center relative w-96">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full border rounded-lg py-2 pl-4 pr-12 focus:outline-none"
                        />

                        <button className="absolute right-2 bg-black p-2 rounded-md text-white">
                            <Search size={18} />
                        </button>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        <button>
                            <Search className="lg:hidden" size={22} />
                        </button>

                        <button className="relative">
                            <Heart size={22} />
                            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </button>

                        <button className="relative">
                            <ShoppingBag size={22} />
                            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {mobileMenu && (
                    <div className="lg:hidden border-t py-4">
                        <div className="space-y-4">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="block font-medium"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </div>

                        {/* App Download */}
                        <div className="mt-8 rounded-xl bg-gray-100 p-4 text-center">
                            <h4 className="font-semibold text-sm">
                                DOWNLOAD OUR APP
                                <br />
                                GET THE BEST DEALS & OFFERS
                            </h4>

                            <div className="flex justify-center gap-4 mt-4">
                                <img
                                    src="/qr-code.png"
                                    alt="QR Code"
                                    className="w-20 h-20 rounded"
                                />

                                <img
                                    src="/playstore.png"
                                    alt="Play Store"
                                    className="w-24 object-contain"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
