import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import type { Business } from "../types";

type Props = {
  business: Business;
  onOpen: () => void;
};

export default function BusinessCard({ business, onOpen }: Props) {
  return (
    <article className="business-card">
      <img src={business.image} alt="" />
      <div className="business-content">
        <div className="business-title-row">
          <h3>{business.name}</h3>
          <span className="rating"><Star size={14} fill="currentColor" /> {business.rating}</span>
        </div>
        <p>{business.description}</p>
        <div className="meta">
          <span><MapPin size={15} /> {business.distance}</span>
          <span><Phone size={15} /> Call available</span>
        </div>
        <button className="link-button" onClick={onOpen}>
          View details <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}