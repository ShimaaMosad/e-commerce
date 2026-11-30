"use client";
import Link from "next/link";
import React, { useContext, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

import { CartContext } from "@/src/context/CartContext";
import { WishlistContext } from "@/src/context/wishlistContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { numberOfCartItem } = useContext(CartContext)!;
  const { numberOfWishlistItem } = useContext(WishlistContext)!;
  const { data: session } = useSession();
  const pathname = usePathname();

  function logout() {
    setIsOpen(false);
    signOut({ callbackUrl: "/login" });
  }

  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
    ...(session
      ? [
          { href: "/allorders", label: "Orders" },
          { href: "/change-password", label: "Update profile" },
        ]
      : []),
  ];

  return (
    <nav className="bg-gray-800 text-white sticky top-0 z-50 shadow-md">
      <div className="w-[92%] lg:w-[80%] mx-auto py-3">
        {/* Top Bar: Brand + Quick Actions + Mobile Toggle */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="text-2xl font-semibold flex items-center gap-2 shrink-0"
          >
            <i className="fa-solid fa-cart-shopping text-emerald-400"></i>
            <span>FreshCart</span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`hover:text-emerald-400 transition-colors ${
                    pathname === link.href ? "text-emerald-400 font-medium" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side (Cart/Wishlist Icons + Desktop Auth + Mobile Hamburger) */}
          <div className="flex items-center gap-4">
            {session && (
              <>
                <Link
                  href="/cart"
                  onClick={closeMenu}
                  aria-label="Shopping cart"
                  className="relative hover:text-emerald-400 transition-colors"
                >
                  <i className="fa-solid fa-cart-shopping text-xl"></i>
                  {numberOfCartItem > 0 && (
                    <span className="absolute -top-2.5 -end-2.5 flex size-5 rounded-full justify-center items-center bg-rose-500 text-white font-bold text-xs">
                      {numberOfCartItem}
                    </span>
                  )}
                </Link>

                <Link
                  href="/wishlist"
                  onClick={closeMenu}
                  aria-label="Wishlist"
                  className="relative"
                >
                  <i className="fa-solid fa-heart text-xl text-rose-500"></i>
                  {numberOfWishlistItem > 0 && (
                    <span className="absolute -top-2.5 -end-2.5 flex size-5 rounded-full justify-center items-center bg-rose-500 text-white font-bold text-xs">
                      {numberOfWishlistItem}
                    </span>
                  )}
                </Link>
              </>
            )}

            {/* Desktop Auth Actions */}
            <div className="hidden lg:flex items-center gap-4 border-s border-gray-600 ps-4">
              {!session ? (
                <>
                  <Link href="/login" className="hover:text-emerald-400">
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <span className="text-sm text-gray-300">
                    Hi, {session.user?.name}
                  </span>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-sm text-rose-400 hover:text-rose-300 cursor-pointer"
                  >
                    Signout
                  </button>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              className="lg:hidden p-2 rounded-md text-gray-200 hover:bg-gray-700 focus:outline-none"
            >
              <i
                className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-xl`}
              ></i>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-gray-700 flex flex-col gap-3">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`block py-1.5 px-2 rounded hover:bg-gray-700 ${
                      pathname === link.href
                        ? "text-emerald-400 font-medium bg-gray-700/50"
                        : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-gray-700 flex flex-col gap-2">
              {!session ? (
                <div className="flex gap-3">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="flex-1 text-center py-2 rounded border border-gray-600 hover:bg-gray-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className="flex-1 text-center py-2 rounded bg-emerald-500 hover:bg-emerald-600 font-medium"
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="text-sm text-gray-300">
                    Hi, {session.user?.name}
                  </span>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-sm text-rose-400 hover:text-rose-300 font-medium cursor-pointer"
                  >
                    Signout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
