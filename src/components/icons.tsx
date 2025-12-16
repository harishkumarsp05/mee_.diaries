import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="100"
    height="24"
    viewBox="0 0 100 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <text
      x="0"
      y="18"
      fontFamily="Inter, sans-serif"
      fontSize="20"
      fontWeight="500"
      fill="currentColor"
    >
      mee
      <tspan fill="currentColor" opacity="0.5">
        _
      </tspan>
      .diaries
    </text>
  </svg>
);
