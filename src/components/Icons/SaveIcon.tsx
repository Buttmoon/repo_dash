import React from 'react';

export const SaveIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="15"
      height="15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      { ...props }
    >
      <path
        d="M12.6272 13.4169H3.13572C2.7761 13.4169 2.43122 13.2727 2.17693 13.0162C1.92264 12.7596 1.77979 12.4116 1.77979 12.0488V2.47229C1.77979 2.10946 1.92264 1.76148 2.17693 1.50492C2.43122 1.24835 2.7761 1.10422 3.13572 1.10422H10.5933L13.9832 4.5244V12.0488C13.9832 12.4116 13.8403 12.7596 13.586 13.0162C13.3317 13.2727 12.9869 13.4169 12.6272 13.4169Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.2714 13.4169V7.94459H4.4917V13.4169"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.4917 1.10422V4.5244H9.91543"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
