export function Seta({ externa = false }: { externa?: boolean }) {
  return (
    <svg className="seta" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={externa ? "M6 18 18 6M8 6h10v10" : "M4 12h16M13 5l7 7-7 7"} />
    </svg>
  );
}
