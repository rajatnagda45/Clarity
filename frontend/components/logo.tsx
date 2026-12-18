import Image from "next/image"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/clarity-mark.svg"
      width={40}
      height={40}
      alt=""
      className={cn("shrink-0", className)}
    />
  )
}
