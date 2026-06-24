"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { BeforeAfterSlider } from "./before-after-slider";
import type { TechniqueCase } from "@/constants/techniques";

const carouselBtnClass =
  "static translate-y-0 h-9 w-9 rounded-full border border-brand/30 bg-bg/80 text-brand hover:bg-brand hover:text-black";

export function CaseCarouselGrid({
  cases,
  imageClassName = "tecnica-img",
  onChangeExpand,
}: {
  cases: readonly TechniqueCase[];
  imageClassName?: string;
  onChangeExpand: (data: any) => void;
}) {
  const useDesktopCarousel = cases.length > 3;

  return (
    <>

      <div className="md:hidden w-full">
        <Carousel opts={{ loop: true, watchDrag: false, align: "center" }} className="w-full">
          <CarouselContent className="-ml-3">
            {cases.map((item, i) => (
              <CarouselItem key={item.id} className="pl-3 basis-[88%]">
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  label={item.label}
                  index={i}
                  onChangeExpand={onChangeExpand}
                />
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

      {useDesktopCarousel ? (
        <div className="hidden md:block w-full">
          <Carousel opts={{ loop: true, watchDrag: false, align: "center" }} className="w-full">
            <CarouselContent className="-ml-4">
              {cases.map((item, i) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 basis-1/3"
                >
                  <BeforeAfterSlider
                    before={item.before}
                    after={item.after}
                    label={item.label}
                    index={i}
                    onChangeExpand={onChangeExpand}
                  />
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
      ) : (
        <div className="hidden md:flex md:flex-wrap gap-14 justify-center">
          {cases.map((item, i) => (
            <div key={item.id} className={`${imageClassName} w-full max-w-[280px]`}>
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                label={item.label}
                index={i}
                onChangeExpand={onChangeExpand}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}