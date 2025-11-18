export default function LeftArrow({ size = 14, color = "#f1f1f1" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <path
        fill={color}
        d="M14 17.308L8.692 12L14 6.692l.708.708l-4.6 4.6l4.6 4.6z"
        stroke-width="0.5"
        stroke={color}
      />
    </svg>
  );
}

