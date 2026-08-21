import { ArrowLeft, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import type { Business } from "../types";

type Props = {
  business: Business;
  onBack: () => void;
};

export default function BusinessDetails({ business, onBack }: Props) {
  return (
    <main className="page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> Back</button>
      <section className="details-card">
        <img className="details-image" src={business.image} alt="" />
        <div className="details-body">
          <div className="details-title">
            <div>
              <span className="eyebrow">{business.category.replace("-", " / ")}</span>
              <h1>{business.name}</h1>
            </div>
            <span className="rating large"><Star size={15} fill="currentColor" /> {business.rating}</span>
          </div>
          <p className="details-description">{business.description}</p>
          <div className="details-info">
            <span><MapPin size={18} /> {business.address}</span>
            <span><Clock size={18} /> {business.openingHours}</span>
            <span><strong>{business.priceRange}</strong> Price range</span>
          </div>
          <div className="action-grid">
            <a className="action primary" href={`tel:${business.phone}`}><Phone size={19} /> Call</a>
            <a className="action whatsapp" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hi, I found your business on Kanipakam Local. I would like to know more about your services.`)}`} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>
            <a className="action secondary" href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={19} /> Directions</a>
          </div>
        </div>
      </section>
      <div className="demo-notice">
        Demo listing: the contact details and images in this starter project are placeholders. Replace them only with verified business information after getting permission.
      </div>
    </main>
  );
}