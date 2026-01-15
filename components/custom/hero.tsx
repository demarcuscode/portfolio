import { cn } from "@/lib/utils";
import React from "react";
import Info from "./info";

interface heroprops {
  className?: string;
}
export default function Hero(props: heroprops) {
  return (
    <section id="hero" className={cn("h-[75vh]", props.className)}>
      <div className="p-20 mt-40 space-y-5 flex items-center justify-center flex-col">
        <p className="uppercase tracking-wide">
          let's build something together .
        </p>
        <h2 className="text-4xl md:text-7xl font-bold tracking-wide text-center capitalize tracking-wider">
          a software engineer
        </h2>
        <p className=" text-lg md:max-w-4xl md:text-center  text-left capitalize md:text-2xl tracking-wide ">
          {" "}
          Hi, I'm Marcus, a six plus years software engineer focused on building
          reponsive fullstack web applications,mobile applications and
          artificial intelligence technologies.I handle front-end application
          and integrate them to back-end technologies.{" "}
        </p>
        <Info />
      </div>
    </section>
  );
}
