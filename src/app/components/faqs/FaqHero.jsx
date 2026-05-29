import React from "react";

const FAQHero = () => {
  return (
<section className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden font-[Nunito_Sans]">
      <div
  className="absolute h-[550px] inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f85d748303783d63da76.png')`,
        }}
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 text-center">
        <h1 className="text-white text-5xl md:text-6xl font-extrabold tracking-wide">
          FAQ&apos;s
        </h1>
      </div>
    </section>
  );
};

export default FAQHero;