export default function TeamPhotoCard() {
  return (
    <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/30 shadow-2xl">
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
        alt="Agrawal Brothers Team"
        className="w-full rounded-2xl shadow-2xl"
      />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-black text-lg px-8 py-4 rounded-full shadow-2xl">
        One agency. Zero headaches. Explosive result.
      </div>
    </div>
  );
}