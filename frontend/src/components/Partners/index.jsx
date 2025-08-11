import React from "react";
import Slider from "react-slick";
import { useTranslation } from "react-i18next";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const partners = [
  {
    id: 1,
    src: "/public/assets/images/partners/partner1.png",
    alt: "Partner 1",
  },
  {
    id: 2,
    src: "/public/assets/images/partners/partner2.png",
    alt: "Partner 2",
  },
  {
    id: 3,
    src: "/public/assets/images/partners/partner3.png",
    alt: "Partner 3",
  },
  {
    id: 4,
    src: "/public/assets/images/partners/partner4.svg",
    alt: "Partner 4",
  },
];

const Partners = () => {
  const { t } = useTranslation();

  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-white py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold">
          {t("partners.title")}
        </h2>
      </div>
      <div className="px-6 sm:px-16">
        <Slider {...settings}>
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex justify-center items-center p-4"
            >
              <img
                src={partner.src}
                alt={partner.alt}
                className="max-h-16 object-contain transition duration-300"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Partners;
