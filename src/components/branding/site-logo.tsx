import Image from "next/image"
import Link from "next/link"
import { APP_NAME, LOGO_PATH } from "@/lib/branding"
import { cn } from "@/lib/utils"

type SiteLogoProps = {
  /** Footer: slightly smaller than header but still prominent */
  size?: "header" | "footer"
  className?: string
}

/** Cropped transparent mark (wordmark + tagline). Height classes below size it in the header and footer. */
const LOGO_INTRINSIC = { width: 803, height: 797 }

export function SiteLogo({ size = "header", className }: SiteLogoProps) {
  const isFooter = size === "footer"
  return (
    <Link
      href="/"
      aria-label={`${APP_NAME} home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={LOGO_PATH}
        alt={APP_NAME}
        width={LOGO_INTRINSIC.width}
        height={LOGO_INTRINSIC.height}
        className={cn(
          "w-auto object-contain object-left",
          isFooter
            ? "h-[4.5rem] max-h-[4.5rem] max-w-[min(100vw-2rem,22rem)] sm:h-24 sm:max-h-24 sm:max-w-[min(100vw-2rem,28rem)]"
            : "h-[4.25rem] max-h-[4.25rem] max-w-[min(100vw-5rem,24rem)] sm:h-[4.75rem] sm:max-h-[4.75rem] sm:max-w-[min(100vw-8rem,30rem)]",
        )}
        priority={!isFooter}
        sizes="(max-width: 640px) 90vw, 30rem"
      />
    </Link>
  )
}
