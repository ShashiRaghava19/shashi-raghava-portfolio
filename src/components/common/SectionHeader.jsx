import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Reveal
      className="section-header"
      style={align === 'center' ? { marginInline: 'auto', textAlign: 'center' } : undefined}
    >
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
