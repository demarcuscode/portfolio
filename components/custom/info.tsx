import { cn } from "@/lib/utils";
import {
  Github,
  LetterText,
  Linkedin,
  Newspaper,
  Mail,
  File,
} from "lucide-react";
import Link from "next/link";
import React from "react";

interface infoprops {
  className?: string;
}

export default function Info(props: infoprops) {
  return (
    <div className={cn("p-0", props.className)}>
      <div className="flex items-center justify-center gap-6 p-0">
        <Link href="">
          <Github
            size={40}
            className="shadow-lg text-white cursor-pointer  bg-gray-400 rounded-full p-2"
          />
        </Link>
        <Link href={""}>
          <Linkedin
            size={40}
            className="shadow-lg text-white cursor-pointer  bg-gray-400 rounded-full p-2"
          />
        </Link>
        <Link href="">
          <File
            size={40}
            className="shadow-lg text-white cursor-pointer  bg-gray-400 rounded-full p-2"
          />
        </Link>
        <Link href="mailto:marcuskofigideonoware@gmail.com">
          <Mail
            size={40}
            className="shadow-lg text-white cursor-pointer  bg-gray-400 rounded-full p-2"
          />
        </Link>
      </div>
    </div>
  );
}
