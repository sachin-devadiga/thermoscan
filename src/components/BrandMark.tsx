import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  inverse?: boolean;
  priority?: boolean;
}

export default function BrandMark({
  className,
  inverse = false,
  priority = false,
}: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex h-12 w-12 shrink-0 overflow-hidden rounded-[11px] border",
        inverse
          ? "border-white/20 bg-black"
          : "border-line bg-black",
        className
      )}
    >
      <Image
        src="/logo.jpeg"
        alt=""
        fill
        priority={priority}
        sizes="48px"
        className="object-cover"
      />
    </span>
  );
}
