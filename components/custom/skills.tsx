import { skills } from "@/lib/constants";
import React from "react";
import SkillsCard from "./skillscard";

export default function Skills() {
  return (
    <div className="">
      <h2 className="text-2xl text-center uppercase font-bold">skills</h2>
      <div className="p-8 grid grid-cols-3  gap-4 ">
        {skills.map((item: any, index) => {
          return <SkillsCard key={index} {...item} />;
        })}
      </div>
    </div>
  );
}
