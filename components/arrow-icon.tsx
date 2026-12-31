type ArrowIconProps = {
  direction?: "forward" | "back";
};

export function ArrowIcon({ direction = "forward" }: ArrowIconProps) {
  const transform = direction === "back" ? "rotate(180 12 12)" : undefined;

  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 24 24"
      width="24"
      height="24"
    >
      <path
        d="M4 12h15m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        transform={transform}
      />
    </svg>
  );
}
