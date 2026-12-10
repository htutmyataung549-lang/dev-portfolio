import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-purple-500/15 bg-[#06040d] text-center text-xs text-gray-500">
      <p>
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Next.js,
        Tailwind CSS & Framer Motion.
      </p>
    </footer>
  );
}
