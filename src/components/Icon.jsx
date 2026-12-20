// Shared, inline SVG symbols keep icons sharp at every size.
export function IconSymbols() {
  return (
    <svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="mail" viewBox="0 0 24 24">
        <rect x="2" y="4.5" width="20" height="15" rx="3" />
        <path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6" />
      </symbol>
      <symbol id="gh" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M12 .7a11.55 11.55 0 0 0-3.65 22.51c.58.1.79-.24.79-.55v-2.15c-3.22.69-3.9-1.37-3.9-1.37-.52-1.35-1.28-1.71-1.28-1.71-1.05-.73.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.97.1-.75.4-1.26.74-1.55-2.57-.3-5.26-1.29-5.26-5.72 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.48.11-3.07 0 0 .98-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.07.74.81 1.18 1.84 1.18 3.1 0 4.45-2.7 5.42-5.27 5.71.41.36.78 1.07.78 2.15v3.18c0 .31.21.66.8.55A11.55 11.55 0 0 0 12 .7Z"
        />
      </symbol>
      <symbol id="li" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          fillRule="evenodd"
          d="M3.3 1.3h17.4a2 2 0 0 1 2 2v17.4a2 2 0 0 1-2 2H3.3a2 2 0 0 1-2-2V3.3a2 2 0 0 1 2-2Zm1.4 8h3.1v10.1H4.7Zm1.56-5.1a1.82 1.82 0 1 0 0 3.64 1.82 1.82 0 0 0 0-3.64Zm3.55 5.1v10.1h3.14v-5c0-1.31.26-2.58 1.89-2.58 1.59 0 1.65 1.48 1.65 2.67v4.91h3.14v-5.55c0-2.72-.58-4.8-3.76-4.8-1.52 0-2.55.84-2.96 1.62h-.05V9.3Z"
        />
      </symbol>
      <symbol id="grid" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1.4" />
        <rect x="14" y="3" width="7" height="7" rx="1.4" />
        <rect x="3" y="14" width="7" height="7" rx="1.4" />
        <rect x="14" y="14" width="7" height="7" rx="1.4" />
      </symbol>
      <symbol id="file" viewBox="0 0 24 24">
        <path d="M6 2h8l5.5 5.7V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM13 2v6.5h6.5M8 13h7.5M8 17h6" />
      </symbol>
      <symbol id="chat" viewBox="0 0 24 24">
        <path d="M21.5 11.6a9.5 9.5 0 0 1-14.2 8.2L2 21.3l1.6-5.2A9.5 9.5 0 1 1 21.5 11.6Z" />
        <path d="M8 12h.01m4 0h.01m4 0h.01" strokeWidth="2.6" />
      </symbol>
      <symbol id="book" viewBox="0 0 24 24">
        <path d="M12 6c-3-2-6.5-2-10-1v14q5-1.5 10 1 5-2.5 10-1V5c-3.5-1-7-1-10 1v14" />
      </symbol>
      <symbol id="board" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="18" rx="3" />
        <path d="M7 8v5m5-5v9m5-9v3" />
      </symbol>
      <symbol id="case" viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="3" />
        <path d="M8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 5 20 0M12 13v3" />
      </symbol>
      <symbol id="chart" viewBox="0 0 24 24">
        <path d="M3 3v18h18M7 16l5-6 4 3 5-8" />
      </symbol>
      <symbol id="copy" viewBox="0 0 24 24">
        <rect x="8" y="8" width="13" height="13" rx="2.4" />
        <path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1.5" />
      </symbol>
      <symbol id="plus" viewBox="0 0 24 24">
        <path d="M4 12h16M12 4v16" />
      </symbol>
      <symbol id="check" viewBox="0 0 24 24">
        <path d="m4 12 5.2 5.2L20 6.5" />
      </symbol>
      <symbol id="close" viewBox="0 0 24 24">
        <path d="m5 5 14 14M5 19 19 5" />
      </symbol>
      <symbol id="pin" viewBox="0 0 24 24">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.7" />
      </symbol>
    </svg>
  );
}

export default function Icon({ name }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}
