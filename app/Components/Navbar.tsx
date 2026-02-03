"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="header-inner">
                {/* LOGO */}
                <div className="logo">
                    <Link href="/">Ultimate Digitizing</Link>
                </div>

                {/* MENU */}
                <nav className={`nav ${open ? "open" : ""}`}>
                    <Link href="#services" onClick={() => setOpen(false)}>
                        Services
                    </Link>
                    <Link href="#portfolio" onClick={() => setOpen(false)}>
                        Work
                    </Link>

                    <a
                        href="https://wa.me/92258062306"
                        target="_blank"
                        className="nav-cta whatsapp"
                    >
                        WhatsApp
                    </a>

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=saadkambohofficial@gmail.com"
                        target="_blank"
                        className="nav-cta gmail"
                    >
                        Gmail
                    </a>

                    <a
                        href="https://www.facebook.com/saadkamboh.official"
                        target="_blank"
                        className="nav-cta facebook"
                    >
                        Facebook
                    </a>
                </nav>

                {/* HAMBURGER */}
                <div className="hamburger" onClick={() => setOpen(!open)}>
                    ☰
                </div>
            </div>
        </header>
    );
}
