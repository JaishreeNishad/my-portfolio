"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    // { href: "/services", label: "Services" },
    { href: "/project", label: "Projects" },
    { href: "/contacts", label: "Contact" },
  ];

  return (
    <nav className=" z-50 text-white px-8 md:px-6 lg:px-24 fixed w-full bg-black">
      <div className="container py-2 flex justify-center md:justify-between items-center">
        <Link href="/">
          <div className="text-2xl font-bold hidden md:inline cursor-pointer">
            Jaishree
          </div>
        </Link>
        <div className="space-x-6">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors duration-300 ${
                  isActive
                    ? "text-blue-400 font-semibold underline"
                    : "text-white hover:text-gray-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <Link
          href="/contacts"
          className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 rounded-full px-4 py-2"
        >
          Connect Me
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
