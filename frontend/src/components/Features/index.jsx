import React from "react";
import {
  FaShieldAlt,
  FaHandsHelping,
  FaRecycle,
  FaRegSmile,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt className="text-2xl text-yellow-500" />,
    title: "Təhlükəsizlik Standartları",
    description: "Beynəlxalq normativlərə uyğun sertifikatlı məhsullar",
  },
  {
    icon: <FaHandsHelping className="text-2xl text-yellow-500" />,
    title: "Etibarlı Tərəfdaşlıq",
    description: "100+ yerli və xarici şirkətlə əməkdaşlıq",
  },
  {
    icon: <FaRecycle className="text-2xl text-yellow-500" />,
    title: "Davamlı istehsal",
    description: "Ekoloji materiallardan məsuliyyətli istehsal",
  },
  {
    icon: <FaRegSmile className="text-2xl text-yellow-500" />,
    title: "Zəmanətli məmnunluq",
    description: "Müştəri dəstəyi və sürətli həllər",
  },
];

const Features = () => {
  return (
    <section className="px-6 sm:px-16 py-12 bg-white">
      <div className=" mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center gap-3"
          >
            <div className="w-14 h-14 flex items-center justify-center border border-gray-300 rounded-full">
              {item.icon}
            </div>
            <h3 className="font-semibold text-lg text-black">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
