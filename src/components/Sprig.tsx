export default function Sprig() {
  return (
    <svg className="sprig" viewBox="0 0 120 44" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path className="stem" pathLength="1" d="M2 30C39 19 62 38 98 15" />
      <g className="leaves">
        <path d="M27 26Q15 24 10 13Q23 15 27 26ZM35 26Q21 27 15 38Q28 37 35 26Z" />
        <path d="M50 27C39 26 32 17 30 8Q44 12 50 27ZM57 27Q39 28 34 42Q50 39 57 27Z" />
        <path d="M68 26Q54 21 53 5Q66 12 68 26ZM73 25Q62 39 50 39Q57 28 73 25Z" />
        <path d="M85 22Q75 13 79 2Q87 9 85 22ZM87 21Q96 19 109 30Q95 32 87 21Z" />
        <path d="M98 15Q103 5 118 4Q112 14 98 15Z" />
      </g>
      <path className="buds" d="M40 26Q30 21 29 13M58 27Q52 20 51 16M74 25Q71 21 72 13M81 23Q81 30 90 35M97 16L109 17" />
      <g className="buds" fill="currentColor" stroke="none">
        <circle cx="29" cy="12" r="1.8" /><circle cx="51" cy="15" r="1.5" />
        <circle cx="72" cy="12" r="2" /><circle cx="91" cy="35" r="1.8" /><circle cx="110" cy="17" r="2" />
      </g>
    </svg>
  );
}
