/** Black rule, heading, one plain line and a count. */
export function SectionHead({ title, goal, count }: { title: string; goal?: string; count?: number }) {
  return (
    <div className="hb-sh">
      <h2>{title}</h2>
      {goal && <p>{goal}</p>}
      {count !== undefined && <span>{count}</span>}
    </div>
  );
}
