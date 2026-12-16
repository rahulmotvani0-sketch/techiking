import Link from "next/link";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="TECHIKING home">
      <span className={`${footer ? "h-11 w-11" : "h-10 w-10"} relative grid shrink-0 place-items-center rounded-xl bg-ember shadow-[0_8px_20px_rgba(54,89,227,0.2)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105`} aria-hidden="true">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <path d="M7 10h26M20 10v22" stroke="white" strokeWidth="4" strokeLinecap="round" />
          <path d="M29 21v11" stroke="#a9f3df" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-display text-[17px] font-extrabold tracking-[-0.04em] text-hi">
        TECHI<span className="px-0.5 text-ember">/</span>KING
      </span>
    </Link>
  );
}
