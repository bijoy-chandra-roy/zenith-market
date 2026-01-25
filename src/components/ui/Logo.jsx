import Link from "next/link";

const Logo = ({ className = "text-xl" }) => {
  return (
    <Link href="/" className={`font-bold text-primary gap-0 flex items-center ${className}`}>
      ZENITH<span className="text-base-content">MARKET</span>
    </Link>
  );
};

export default Logo;