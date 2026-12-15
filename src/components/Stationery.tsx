export function Rings() {
  return (
    <svg className="engraving rings" viewBox="0 0 120 76" aria-hidden="true">
      <g transform="rotate(-18 60 40)">
        <circle className="ink" pathLength="1" cx="46" cy="38" r="25" />
        <circle className="ink" pathLength="1" cx="46" cy="38" r="22" />
        <circle className="ink" pathLength="1" cx="75" cy="44" r="25" />
        <circle className="ink" pathLength="1" cx="75" cy="44" r="22" />
      </g>
      <path d="M83 2v9m-4-4.5h8M13 36v7m-3.5-3.5h7M105 45v11m-5.5-5.5h11" />
    </svg>
  );
}

export function Journey() {
  return (
    <svg className="engraving journey" viewBox="0 0 280 90" aria-hidden="true">
      <circle cx="12" cy="59" r="4" />
      <path className="ink" pathLength="1" d="M16 59C53 59 65 12 107 28S125 72 111 60S131 24 159 50S211 90 256 46" />
      <path d="M256 46C251 39 239 28 239 19a17 17 0 0 1 34 0c0 9-12 20-17 27Z" />
      <circle cx="256" cy="19" r="6" />
    </svg>
  );
}

export function Letter() {
  return (
    <svg className="engraving letter" viewBox="0 0 108 86" aria-hidden="true">
      <path fill="var(--ivory)" d="M9 35 50 5Q54 2 58 5L99 35V81H9Z" />
      <g className="letter-insert">
        <path fill="var(--paper)" d="M19 15H89V69H19Z" />
        <path d="M26 22H82M26 27H82M54 37c-6-9-17 1 0 10 17-9 6-19 0-10Z" />
      </g>
      <path fill="var(--ivory)" d="M9 35 54 63 99 35V81H9Z" />
      <path fill="var(--paper)" d="M9 81 49 55Q54 52 59 55L99 81Z" />
    </svg>
  );
}
