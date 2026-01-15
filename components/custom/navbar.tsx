"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import MobileNav from "./mobilenav";

interface navbarprops {
  className?: string;
}

export default function NavBar(props: navbarprops) {
  return (
    <div className={cn("", props.className)}>
      <p className="text-2xl italics text-clip cursor-none ">
        marcus.oware.dev
      </p>
      <nav className="flex gap-4 tracking-wide capitalize  font-bold hidden lg:flex  ">
        <Link className="cursor-pointer hover:text-blue-500" href="#home">
          home
        </Link>
        <Link className="cursor-pointer hover:text-blue-500" href="#skills">
          skills
        </Link>
        <Link className="cursor-pointer hover:text-blue-500" href="#projects">
          projects
        </Link>
        <Link className="cursor-pointer hover:text-blue-500" href="#about">
          about
        </Link>
        <Link className="cursor-pointer hover:text-blue-500" href="#contact">
          contact
        </Link>
      </nav>
      <MobileNav className="lg:hidden" />
    </div>
  );
}
