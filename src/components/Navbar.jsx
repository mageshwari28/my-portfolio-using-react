import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white shadow z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

      
        <h1 className="font-bold text-xl">MAGESHWARI</h1>

      
        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li><a href="#hero" className="hover:text-blue-500">Home</a></li>
          <li><a href="#services" className="hover:text-blue-500">Services</a></li>
          <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
          <li><a href="#about" className="hover:text-blue-500">About me</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>

       
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {open && (
        <ul className="md:hidden bg-white shadow text-center space-y-4 py-6 text-sm font-medium">
          <li><a href="#hero" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
          <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About me</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
}
