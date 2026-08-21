import type { LucideIcon } from "lucide-react";

type Props = {
  name: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
};

export default function CategoryCard({ name, description, icon: Icon, onClick }: Props) {
  return (
    <button className="category-card" onClick={onClick}>
      <span className="category-icon"><Icon size={22} /></span>
      <span>
        <strong>{name}</strong>
        <small>{description}</small>
      </span>
    </button>
  );
}