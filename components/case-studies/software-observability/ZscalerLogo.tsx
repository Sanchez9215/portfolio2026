// Zscaler logo, single color (currentColor): the supplied webp's alpha used as a
// mask. The viewBox crops the file's transparent padding. Height is set by the
// caller.
export default function ZscalerLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="41 331 747 160"
      fill="currentColor"
      role="img"
      aria-label="Zscaler"
    >
      <mask id="zscaler-logo-mask" style={{ maskType: "alpha" }}>
        <image href="/SVG/ZscalerLogo.webp" width="833" height="833" />
      </mask>
      <rect width="833" height="833" mask="url(#zscaler-logo-mask)" />
    </svg>
  );
}
