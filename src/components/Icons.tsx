export function Arrow({ direction = 'out' }: { direction?: 'down' | 'up' | 'out' | 'right' | 'left' }) {
  return (
    <svg
      className={'arrow ' + direction}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M12 4l8 8-8 8" />
    </svg>
  );
}

export function Mark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 42 34"
      width="39"
      height="32"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M0 30 13 4h8L8 30zm12 0L25 4h8L20 30zm12 0 9-18 9 18h-8l-1-3-1.5 3z" />
    </svg>
  );
}

export function Github() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .45a11.8 11.8 0 0 0-3.73 23c.59.1.8-.26.8-.57v-2.2c-3.28.71-3.98-1.4-3.98-1.4-.54-1.36-1.31-1.72-1.31-1.72-1.07-.73.08-.72.08-.72 1.18.09 1.81 1.22 1.81 1.22 1.05 1.81 2.76 1.29 3.43.99.1-.77.41-1.29.75-1.59-2.62-.3-5.37-1.31-5.37-5.83 0-1.29.46-2.34 1.21-3.16-.12-.3-.53-1.5.12-3.13 0 0 .99-.32 3.25 1.21a11.2 11.2 0 0 1 5.9 0c2.26-1.53 3.25-1.21 3.25-1.21.65 1.63.24 2.83.12 3.13.75.82 1.21 1.87 1.21 3.16 0 4.53-2.76 5.53-5.39 5.82.42.37.8 1.09.8 2.2v3.23c0 .31.21.68.81.56A11.8 11.8 0 0 0 12 .45Z" />
    </svg>
  );
}
