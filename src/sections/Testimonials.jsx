import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Azhi is an incredibly talented graphic and social media designer. His creativity and ability to transform concepts into eye-catching, engaging designs always stand out.",
    author: "Jonel Pansacala Carcueva",
    role: "Professional Cyclist",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1MdrdSTu4CQ-1FWhty5jDNA7hCm8q9FoXrw&s",
  },
  {
    quote:
      "Working with Azhi was a huge asset to my project. His designs were always delivered on time, visually outstanding, and elevated the overall quality of my social media and branding materials.",
    author: "Junreck Carcueva",
    role: "Former Professional Cyclist",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoZ9Y3TLHm9fN2CSfMhKnSQyoXu9kUb66owQ&s",
  },
  {
    quote:
      "Our team was invited by our adviser to participate in the Student Research Colloquium, and they were highly satisfied with the app that Azhi created for our research/capstone project. The system received positive feedback for its functionality, design, and contribution to their presentation.",
    author: "Angelle Rose Villanueva",
    role: "Graduating Student, BS Computer Science",
    avatar:
      "https://scontent.fwnp1-1.fna.fbcdn.net/v/t39.30808-6/471995804_1321104462637994_3354937700340374609_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEWG-eMAvfKtbSUZE6cZbaaJJih5_iztPEkmKHn-LO08bqe5ZEbE4DCXI2YPo2CueJrW6YyKu5Vl84ytTfxDyfG&_nc_ohc=t-P21d8AkqoQ7kNvwFTnUHw&_nc_oc=AdryxIbyaS7eltth_9NQuAR1fyf4FChwUYEBYgmW4z9w3KvlPzExXGDe3ett79uyb1s&_nc_zt=23&_nc_ht=scontent.fwnp1-1.fna&_nc_gid=p2gchoHI_KtFprQhy30H6Q&_nc_ss=7b2a8&oh=00_Af5b3hMF_gFZGRBZQjbsIjGsBKKlX2prgF8AdDquIbKvFQ&oe=6A17ADA1",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto 
      px-6 relative z-10"
      >
        {/* Section Header */}
        <div
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            What People Say
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground"
          >
            Kind words from{" "}
            <span
              className="font-serif italic 
            font-normal text-white"
            >
              amazing people.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Testimonial */}
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>

              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                "{testimonials[activeIdx].quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[activeIdx].avatar}
                  alt={testimonials[activeIdx].author}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <div className="font-semibold">
                    {testimonials[activeIdx].author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonials[activeIdx].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
