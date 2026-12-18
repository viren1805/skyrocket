export default function RollingText({ children }) {
  return (
    <span className="rolling-text-wrap">
      <span className="rolling-text-inner">
        <span className="rolling-text-line">{children}</span>
        <span className="rolling-text-line rolling-text-clone" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}
