interface PackingChecklistProps {
    items: string[];
  }
  
  export default function PackingChecklist({ items }: PackingChecklistProps) {
    return (
      <div className="mt-6">
        <h3 className="text-xl font-bold mb-2">🧳 Packing Checklist</h3>
        <ul className="list-disc list-inside space-y-1">
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
  