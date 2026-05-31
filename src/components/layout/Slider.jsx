import { useEffect, useState } from "react";

const images = [
  "/homepage_img/img1.jpg",
  "/homepage_img/img2.jpg",
  "/homepage_img/img3.jpg"
];

const titles = [
  "Smart Traffic System",
  "Real-Time Monitoring",
  "AI Powered Traffic Control"
];

const descriptions = [
  "Advanced Traffic Management for Safer Roads",
  "Track cameras and radars live across the city",
  "Analyze traffic patterns with intelligent systems"
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-screen h-[60vh] md:h-[80vh] overflow-hidden relative">

      {/* 🔥 SLIDER TRACK */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full h-full relative">

            {/* IMAGE */}
            <img
              src={img}
              alt={`slide-${i}`}
              className="w-full h-full object-cover"
            />

            {/* 🔥 DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* 🔥 CONTENT */}
            <div className="absolute top-1/2 left-4 md:left-16 transform -translate-y-1/2 text-white z-10 max-w-xl">

              <h1 className="text-2xl md:text-5xl font-bold mb-3">
                {titles[i]}
              </h1>

              <p className="text-sm md:text-lg mb-4">
                {descriptions[i]}
              </p>

              <button className="px-4 py-2 md:px-6 md:py-3 bg-yellow-400 text-black font-semibold rounded hover:bg-white transition">
                Explore More
              </button>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Slider;