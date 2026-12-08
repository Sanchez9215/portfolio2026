// ServiceNow logo, single color (currentColor): the shared SVG's shape used as a
// mask. Height is set by the caller.
export default function ServiceNowLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 181 28"
      fill="currentColor"
      role="img"
      aria-label="ServiceNow"
    >
      <mask id="servicenow-logo-mask" style={{ maskType: "alpha" }}>
        <image href="/SVG/ServiceNow.svg" width="181" height="28" />
      </mask>
      <rect width="181" height="28" mask="url(#servicenow-logo-mask)" />
    </svg>
  );
}
