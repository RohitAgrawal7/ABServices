import { Crown } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="relative z-50 py-8">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center md:justify-start gap-4">
        <Crown className="w-12 h-12 text-yellow-400 drop-shadow-lg" />
        <div>
          <h1 className="text-5xl md:text-6xl font-black text-yellow-400 tracking-wider drop-shadow-2xl">
            AGRAWAL
          </h1>
          <h2 className="text-4xl md:text-5xl font-black text-white -mt-3 tracking-wider">
            BROTHER'S
          </h2>
        </div>
      </div>
    </nav>
  );
}