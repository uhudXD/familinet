export function SheetMenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path
        d="M4 7h16"
        className="origin-center transition-[transform,translate,rotate] duration-300 ease-in-out group-[[data-open]:not([data-starting-style]):not([data-ending-style])]/sheet:translate-y-[5px] group-[[data-open]:not([data-starting-style]):not([data-ending-style])]/sheet:rotate-45 motion-reduce:transition-none"
        style={{ transformBox: "fill-box" }}
      />
      <path
        d="M9 12h11"
        className="transition-opacity duration-300 group-[[data-open]:not([data-starting-style]):not([data-ending-style])]/sheet:opacity-0 motion-reduce:transition-none"
      />
      <path
        d="M4 17h16"
        className="origin-center transition-[transform,translate,rotate] duration-300 ease-in-out group-[[data-open]:not([data-starting-style]):not([data-ending-style])]/sheet:-translate-y-[5px] group-[[data-open]:not([data-starting-style]):not([data-ending-style])]/sheet:-rotate-45 motion-reduce:transition-none"
        style={{ transformBox: "fill-box" }}
      />
    </svg>
  )
}
