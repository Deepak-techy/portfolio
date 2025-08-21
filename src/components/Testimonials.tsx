import React from "react";
import Marquee from "react-fast-marquee";

const testimonials = [
  { name: "John Doe", message: "Deepak is a fantastic developer!" },
  { name: "Jane Smith", message: "Loved working on the project with Deepak!" },
  { name: "Alex Turner", message: "Very professional and timely delivery." },
  { name: "Sam Wilson", message: "Great skills and communication!" },
];

const Testimonials = () => {
  return (
    <section 
      id="testimonials" 
      data-aos="fade-up" 
      className="py-10 bg-gray-900"
    >
      <h2 className="text-white text-4xl font-semibold text-center mb-20 px-4 md:px-0">
        Testimonials
      </h2>

      {/* Container with max width and padding */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <Marquee gradient={false} speed={60} pauseOnHover>
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="
                min-w-[280px] 
                max-w-xs 
                mx-4 
                mt-10 
                bg-gray-800 
                text-white 
                p-6 
                rounded-xl 
                shadow-md
                flex-shrink-0
                sm:min-w-[300px]
                sm:max-w-sm
              "
              role="group"
              aria-label={`Testimonial from ${t.name}`}
            >
              <p className="italic text-sm sm:text-base">"{t.message}"</p>
              <p className="mt-4 text-right font-semibold text-sm sm:text-base">- {t.name}</p>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Testimonials;
