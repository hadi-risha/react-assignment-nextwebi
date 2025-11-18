export default function RightArrow({ size = 14, color = "#f1f1f1" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <path
        fill={color}
        d="M10 6.692L15.308 12L10 17.308l-.708-.708l4.6-4.6l-4.6-4.6z"
        strokeWidth="0.5"
        stroke={color}
      />
    </svg>
  );
}
