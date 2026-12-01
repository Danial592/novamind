export default function SectionTitle({ eyebrow, title, text, center = false, dark = false }) {
  return (
    <div
      style={{
        textAlign: center ? 'center' : 'left',
        maxWidth: center ? 720 : '100%',
        margin: center ? '0 auto 56px' : '0 0 56px',
      }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 style={{ color: dark ? '#fff' : 'var(--navy)' }}>{title}</h2>
      {text && (
        <p className="lead" style={{ marginTop: 16, marginInline: center ? 'auto' : 0 }}>
          {text}
        </p>
      )}
    </div>
  );
}
