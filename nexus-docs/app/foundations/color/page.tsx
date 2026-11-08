// Wireframe only — placeholders show the information each section will carry.
const SEMANTIC_GROUPS = ["Text", "Surface", "Border", "Status", "State"];
const RAMPS = ["Grey", "Neutral", "Dark", "Brand", "Success", "Warning", "Danger", "Caution", "Accent", "Chart"];

function Swatch() {
  return (
    <div className="wf-box wf-swatch">
      <div className="wf-chip" />
      <div className="wf-line">Token name</div>
      <div className="wf-line">Value</div>
      <div className="wf-line">Usage note</div>
    </div>
  );
}

export default function ColorPage() {
  return (
    <>
      <h1>Color</h1>
      <div className="wf-box wf-block">Overview: what color does in Nexus, how semantic and primitive tokens relate</div>

      <h2>Semantic colors</h2>
      {SEMANTIC_GROUPS.map((group) => (
        <section key={group}>
          <h3>{group}</h3>
          <div className="wf-box wf-block">{group} intro: when to use this group</div>
          <div className="wf-grid">
            <Swatch />
            <Swatch />
            <Swatch />
            <Swatch />
          </div>
        </section>
      ))}

      <h2>Primitive colors</h2>
      <div className="wf-box wf-block">Primitives intro: raw ramps, not for use directly in components</div>
      {RAMPS.map((ramp) => (
        <section key={ramp}>
          <h3>{ramp}</h3>
          <div className="wf-ramp">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="wf-box wf-ramp-step">
                <div className="wf-line">Step</div>
                <div className="wf-line">Value</div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <h2>Usage guidance</h2>
      <div className="wf-grid">
        <div className="wf-box wf-block">Do: example + explanation</div>
        <div className="wf-box wf-block">Don't: example + explanation</div>
      </div>

      <h2>Accessibility</h2>
      <div className="wf-box wf-block">Contrast pairs: foreground / background / ratio / pass level</div>
    </>
  );
}
