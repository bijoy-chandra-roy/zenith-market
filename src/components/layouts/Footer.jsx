import React from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import Logo from "@/components/ui/Logo";

const Footer = () => {
  return (
    <footer className="footer footer-center p-10 bg-base-300 text-base-content">
      <aside>
        <Logo className="text-3xl mb-2" />
        <p className="font-medium">
          Providing reliable tech and premium products since 2024.
        </p>
        <p>Copyright © {new Date().getFullYear()} - All rights reserved</p>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4">
          <Link href="#" className="text-2xl hover:text-primary transition-colors">
            <FaFacebook />
          </Link>
          <Link href="#" className="text-2xl hover:text-primary transition-colors">
            <FaTwitter />
          </Link>
          <Link href="#" className="text-2xl hover:text-primary transition-colors">
            <FaInstagram />
          </Link>
          <Link href="#" className="text-2xl hover:text-primary transition-colors">
            <FaLinkedin />
          </Link>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;