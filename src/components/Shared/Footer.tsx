const Footer = () => {
  return (
    <footer className="px-6 md:px-12 lg:px-20 py-12 bg-stone-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-sm font-light text-stone-500 tracking-wide">
          © 2025 All rights reserved.
        </span>
        <div className="flex items-center gap-8">
          {["Instagram", "LinkedIn", "Pinterest"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-sm font-light text-stone-500 hover:text-white transition-colors duration-300"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
