import { Phone } from "lucide-react";

export default function CTAButton() {
  return (
    <a href="tel:+919579767372" className="block">
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-black text-2xl rounded-full py-8 px-12 text-center shadow-2xl hover:shadow-yellow-500/50 transition-all hover:scale-105">
        <div className="flex items-center justify-center gap-4">
          <Phone className="w-10 h-10" />
          <div>
            <div>FOR MORE DETAIL :</div>
            <div>WWW.AGRAWALBROTHERS.COM</div>
            <div className="text-3xl">+91 95797 67372</div>
          </div>
        </div>
      </div>
    </a>
  );
}