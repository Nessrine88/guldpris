"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "../button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots, // Import CarouselDots explicitly
} from "../carousel"; // Adjust the import path to your carousel file
import { urlFor } from "@/lib/sanity/urlFor";

interface ProductCarouselProps {
  title?: string;
  bgColor?: string;
  products?: any[];
  hideDots?: boolean;
  autoScroll?: boolean;
  autoScrollInterval?: number;
}

export default function ProductCarousel({
  title,
  bgColor,
  products = [],
  hideDots = false,
  autoScroll = true,
  autoScrollInterval = 3000,
}: ProductCarouselProps) {
  const [shouldHideDots, setShouldHideDots] = useState(hideDots);
  const [api, setApi] = useState<any>(null);

  useEffect(() => {
    const handleResize = () => {
      setShouldHideDots(window.innerWidth <= 640);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Duplicate products for smoother infinite loop
  const duplicatedProducts = [
    ...products.slice(-2), // Last 2 items at the beginning
    ...products,
    ...products.slice(0, 2), // First 2 items at the end
  ];

  // Auto-scroll effect for infinite scrolling
  useEffect(() => {
    if (!api || !autoScroll || products.length <= 1) return;

    const interval = setInterval(() => {
      const currentSlide = api.selectedScrollSnap();
      if (currentSlide === products.length + 1) {
        // Reached the last "real" slide (before appended duplicates)
        api.scrollTo(2); // Jump to the first real slide (skip prepended duplicates)
      } else {
        api.scrollNext();
      }
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [api, autoScroll, autoScrollInterval, products.length]);

  // Calculate the adjusted selected index for dots
  const [selectedIndex, setSelectedIndex] = useState(0);
  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      const internalIndex = api.selectedScrollSnap();
      // Map the internal index (including duplicates) to the unique product index
      const actualIndex =
        ((internalIndex - 2 + products.length) % products.length + products.length) %
        products.length;
      setSelectedIndex(actualIndex);
    };
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, products.length]);

  return (
    <div className="w-full md:max-w-screen-xl px-8 mb-16 mx-auto">
      <div
        className="my-16 md:my-0 px-5 pb-16 pt-10 rounded-xl"
        style={{ background: bgColor || "#fff" }}
      >
        <h2 className="md:text-[42px] text-[26px] leading-8 md:text-left text-canter font-semibold mb-8">
          {title || "Buy Silver: Compare Prices Here!"}
        </h2>
        <Carousel
          className="max-w-full"
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
            slidesToScroll: 1,
            containScroll: "trimSnaps",
          }}
          hideDots={true} // We'll render custom dots manually
        >
          <CarouselContent className="w-[75%] md:w-[90%]">
            {duplicatedProducts.length > 0 ? (
              duplicatedProducts.map((product: any, index: number) => (
                <CarouselItem
                  key={`${product._key || index}-${index}`}
                  className="pl-2 basis-full sm:basis-1/2 lg:basis-1/4"
                >
                  <div className="bg-white shadow-lg rounded-lg h-[310px] flex flex-col items-center">
                    <div className="flex justify-center items-center h-40 w-full mb-4 aspect-square">
                      <Image
                        src={urlFor(product.image).url() || "/placeholder.svg"}
                        alt={product.name}
                        width={160}
                        height={160}
                        className="object-contain"
                      />
                    </div>
                    <h3 className="font-medium text-base mb-1 text-center">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      from €{product.price}
                    </p>
                    <Button
                      variant="default"
                      className="w-4/5 bg-black text-white hover:bg-black/90 rounded-full mx-auto px-10"
                    >
                      {product.buttonText || "Compare Price"}
                    </Button>
                  </div>
                </CarouselItem>
              ))
            ) : (
              <CarouselItem>
                <p className="text-center w-full py-10">No products available</p>
              </CarouselItem>
            )}
          </CarouselContent>
          <div className="absolute md:right-28 md:-top-10 top-[350px] lg:right-28 right-1/2 translate-x-1/2 md:translate-x-0 flex gap-2">
            <CarouselPrevious className="p-5 rounded-full border-2 border-gray-200 hover:border-black hover:text-ink hover:bg-transparent static" />
            <CarouselNext className="p-5 rounded-full border-2 border-gray-200 hover:border-black hover:text-ink hover:bg-transparent static" />
          </div>
          {/* Custom Dots with unique product count */}
          {!shouldHideDots && products.length > 1 && (
            <CarouselDots
              count={products.length} // Use unique product count
              selectedIndex={selectedIndex}
              hideDots={shouldHideDots}
            />
          )}
        </Carousel>
      </div>
    </div>
  );
}