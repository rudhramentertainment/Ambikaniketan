import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../api";

const VideoCarousel = () => {
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await api.get("a/homevideo/getvideo");
        if (
          res.data &&
          res.data.success &&
          Array.isArray(res.data.data) &&
          res.data.data.length > 0
        ) {
          setVideo(res.data.data[0]); // ✅ first / featured video
        }
      } catch (err) {
        console.error("Error fetching hero video:", err);
      }
    };
    fetchVideos();
  }, []);

  return (
    <section className="relative w-full overflow-hidden min-h-[250px] sm:min-h-[300px] md:min-h-screen flex items-center">
      {/* ✅ Background Video or Fallback Image */}
      {video ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          controls
          className="
            absolute inset-0 w-full h-[250px] sm:h-[300px] md:h-screen
            object-contain md:object-cover
          "
        >
          <source
            src={`http://localhost:8000/api/homevideo/stream/${video.videoUrl
              .split("/")
              .pop()}`}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/bghome.png')` }}
        />
      )}

      {/* ✅ Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* ✅ Content on top */}
      <div className="relative z-10 container mx-auto px-6 py-6 md:py-10 flex flex-col md:flex-row items-center md:items-start md:justify-between">
        <div className="md:w-1/2 w-full text-white md:text-right text-center md:ml-auto">
          <img
            src="/sau nu karo kalyan.png"
            alt="સૌનું કરો કલ્યાણ"
            className="mx-auto md:ml-auto md:mr-0 w-[160px] sm:w-[200px] md:w-[260px]"
          />
          <p className="mt-1 text-sm" style={{ color: "#8D2032" }}>
            Bharti Maiya
          </p>

          <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            
          </p>
          <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed">
            Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus.
          </p>
          <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
