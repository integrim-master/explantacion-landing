"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Heading } from "@/components/ui/typography";
import { TESTIMONIALS } from "@/constants/explan.contants";
import { AnimatedSectionBg } from "@/components/landing/animated-section-bg";
import { InlineCTA } from "@/components/landing/inline-cta";
import { VerticalTestimonialVideo } from "@/components/landing/vertical-testimonial-video";
import { Button } from "@/components/ui/button";

const carouselBtnClass =
  "static translate-y-0 h-9 w-9 rounded-full border border-brand/30 bg-bg/80 text-brand hover:bg-brand hover:text-black";

export function TestimonialsSection() {
  console.log(TESTIMONIALS)
  return (
    <section
      id="resultados"
      className="relative py-10 md:py-10 px-4 md:px-8 overflow-hidden"
    >
      <AnimatedSectionBg />
      <div className="relative z-10 max-w-7xl mx-auto space-y-10 md:space-y-14">
        <div className="text-center space-y-3">
          <Heading
            as="h2"
            className="!text-brand font-extrabold text-[clamp(2rem,4.5vw,3.5rem)]"
          >
            Lo que dicen nuestras pacientes
          </Heading>
        </div>

        <div className="w-full max-w-5xl mx-auto">
          <Carousel
            opts={{ loop: true, watchDrag: true, align: "center" }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 items-center">
              {TESTIMONIALS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="pl-3 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/3"
                >
                  <div className="w-full max-w-[380px] sm:max-w-[340px] mx-auto py-2">
                    <VerticalTestimonialVideo
                      id={item.id}
                      name={item.name}
                      city={item.city}
                      technique={item.technique}
                      video={item.video}
                      thumbnail={item.thumbnail}
                 
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="flex items-center justify-center gap-4 mt-4">
              <CarouselPrevious className={carouselBtnClass} />
              <span className="text-foreground/30 text-[10px] tracking-[0.3em] uppercase">
                desliza
              </span>
              <CarouselNext className={carouselBtnClass} />
            </div>
          </Carousel>
        </div>

        <div className="text-center pt-4">
          <a
            href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%20me%20gustaria%20tener%20mas%20informacion"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="lg" className="mx-auto">
              Mas informacion →
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
