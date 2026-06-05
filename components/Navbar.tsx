export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 
      bg-black/40 backdrop-blur-md border-b border-white/10">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-400">
          Abinandha
        </h1>

        {/* Links */}
        <ul className="flex gap-8 text-sm text-gray-300">

          <li>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </li>

        </ul>

      </div>
    </nav>
  );
}