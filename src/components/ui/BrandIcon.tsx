import type { SVGProps } from "react";
import { brands, type BrandName } from "@/data/brands";

export type { BrandName };

interface BrandIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: BrandName;
  /** Fill with the brand colour instead of currentColor. */
  colored?: boolean;
}

export function BrandIcon({ name, colored = false, ...props }: BrandIconProps) {
  const brand = brands[name];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={colored ? brand.color : "currentColor"}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {brand.path !== null ? (
        <path d={brand.path} />
      ) : (
        <text
          x="12"
          y="18.5"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          letterSpacing="-0.5"
          fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
        >
          {"text" in brand ? brand.text : ""}
        </text>
      )}
    </svg>
  );
}
