const Footer = () => {
  return (
    <footer className="w-full h-[384px] border-t border-gray-200 bg-white text-black flex items-center justify-center">
      <div className="max-w-[1440px] w-full px-[120px] flex flex-col items-center text-center gap-6">
        {/* Logo + Title */}
        <div className="flex items-center gap-4">
          <img
            src="/Logo.svg"
            alt="Logo"
            className="w-10 h-10"
          />
          <h1 className="text-xl font-bold">Booky</h1>
        </div>

        {/* Description */}
        <p className="text-sm text-[#0A0D12] max-w-xl">
          Discover inspiring stories & timeless knowledge, ready to borrow
          anytime. Explore online or visit our nearest library branch.
        </p>

        {/* Social Title */}
        <p className="text-sm text-[#0A0D12]">Follow on Social Media</p>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4">
          <img
            src="/Facebook.svg"
            alt="Facebook"
            className="w-8 h-8"
          />
          <img
            src="/Instagram.svg"
            alt="Instagram"
            className="w-8 h-8"
          />
          <img
            src="/LinkedIn.svg"
            alt="LinkedIn"
            className="w-8 h-8"
          />
          <img
            src="/Tiktok.svg"
            alt="TikTok"
            className="w-8 h-8"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
