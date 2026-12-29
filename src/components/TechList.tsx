export default function TechList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="tech-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
