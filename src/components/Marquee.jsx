const ITEMS = [
  'Strength training',
  'Conditioning',
  'Recovery',
  'Boxing',
  'Dynamic Pilates',
  'Run club',
  'Hyrox prep',
  'Mobility',
];

function MarqueeGroup({ ariaHidden = false }) {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee__group" aria-hidden={ariaHidden || undefined}>
      {doubled.map((item, index) => (
        <span className="marquee__item" key={`${item}-${index}`}>
          {item}
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marquee-band" aria-label="What we do at Kinetic">
      <div className="marquee">
        <div className="marquee__track">
          <MarqueeGroup />
          <MarqueeGroup ariaHidden />
        </div>
      </div>
    </section>
  );
}
