import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import {
  Computer,
  Contact,
  Home,
  LucideComputer,
  Menu,
  Server,
  ToolCase,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface mobilenav {
  className?: string;
}
export default function MobileNav(props: mobilenav) {
  return (
    <div className={cn("", props.className)}>
      <Sheet>
        <SheetTrigger>
          <div>
            <Menu />
          </div>
        </SheetTrigger>
        <SheetContent className="w-full ">
          <h2 className="text-2xl p-4 font-bold">marcus.oware.dev</h2>
          {/* navigation links */}
          <nav className="flex flex-col mx-auto gap-6  tracking-wide uppercase font-bold   ">
            <Link
              className="cursor-pointer hover:text-blue-500  flex items-center gap-4 p-4 text-2xl"
              href="#home"
            >
              <Home />
              <span>home</span>
            </Link>
            <Link
              className="cursor-pointer hover:text-blue-500  flex items-center gap-4 p-4 text-2xl"
              href="#skills"
            >
              <ToolCase />
              <span>skills</span>
            </Link>
            <Link
              className="cursor-pointer hover:text-blue-500  flex items-center gap-4 p-4 text-2xl"
              href="#projects"
            >
              <LucideComputer />
              projects
            </Link>
            <Link
              className="cursor-pointer hover:text-blue-500  flex items-center gap-4 p-4 text-2xl"
              href="#about"
            >
              <User />
              about
            </Link>
            <Link
              className="cursor-pointer hover:text-blue-500  flex items-center gap-4 p-4 text-2xl"
              href="#contact"
            >
              <Contact />
              contact
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
