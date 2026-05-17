"use client";

import React from "react";

export default function WorkGallery({ images }) {
  return (
    <div className="mt-[5vh]">
      <div className="mx-[10vw] flex flex-col">
        <h2 className="main-heading font-extralight leading-tight">
          Working{" "}
          <span className="font-bold">
            with the best
            <span className="underline relative -top-10 ml-[2vw] font-extralight text-lg md:text-lg lg:text-xl">
              view all
            </span>
          </span>
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex space-x-6 whitespace-nowrap animate-scroll px-[10vw]"
          style={{ animationDuration: "40s" }}
        >
          {[...images, ...images].map((image, i) => (
            <img
              key={`${image.url}-${i}`}
              src={image.url}
              alt={image.alt}
              className="inline-block w-48 h-48 object-cover rounded-lg shadow-md"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation-name: scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
}
