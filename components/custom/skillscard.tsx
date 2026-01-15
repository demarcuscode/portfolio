import React from "react";
import { Card, CardContent, CardDescription, CardTitle } from "../ui/card";
import { cn } from "@/lib/utils";

interface skillscardprops {
  className?: string;
  id: string;
  name: string;
  role: string;
}
export default function SkillsCard(props: skillscardprops) {
  return (
    <div className={cn("", props.className)}>
      <Card className="shadow-lg">
        <CardContent className="text-center">
          <CardTitle className="uppercase tracking-wide">
            {props.name}
          </CardTitle>
          <CardDescription>{props.role}</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
