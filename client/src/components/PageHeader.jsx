export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header container">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-title">{title}</h1>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}
