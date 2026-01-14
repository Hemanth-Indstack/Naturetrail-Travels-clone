import React from "react";

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold tracking-wide">
          NatureTrail
        </div>

        {/* Menu */}
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button onClick={() => scrollTo("news")}>News</button>
          <button onClick={() => scrollTo("travel")}>Travel</button>
          <button onClick={() => scrollTo("services")}>Services</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
      </div>
    </header>
  );
}
