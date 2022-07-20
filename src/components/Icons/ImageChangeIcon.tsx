export const ImageChangeIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      { ...props }
    >
      <path
        d="M20.8335 4.50001C21.1399 4.19359 21.5037 3.95052 21.904 3.78469C22.3044 3.61886 22.7335 3.53351 23.1668 3.53351C23.6002 3.53351 24.0293 3.61886 24.4296 3.78469C24.83 3.95052 25.1937 4.19359 25.5002 4.50001C25.8066 4.80642 26.0496 5.1702 26.2155 5.57055C26.3813 5.9709 26.4667 6.4 26.4667 6.83334C26.4667 7.26668 26.3813 7.69578 26.2155 8.09613C26.0496 8.49649 25.8066 8.86026 25.5002 9.16667L9.75016 24.9167L3.3335 26.6667L5.0835 20.25L20.8335 4.50001Z"
        stroke="#13202F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="0.5"
        y="0.5"
        width="29"
        height="29"
        rx="3.5"
        stroke="black"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke-dasharray="22 22"
      />
    </svg>
  );
};
