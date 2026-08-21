import { Search, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { categories } from "./data/categories";
import { businesses } from "./data/businesses";
import type { CategoryId } from "./types";
import CategoryCard from "./components/CategoryCard";
import BusinessCard from "./components/BusinessCard";
import BusinessDetails from "./components/BusinessDetails";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return businesses.filter((business) => {
      const matchesCategory = category === "all" || business.category === category;
      const matchesQuery =
        !normalized ||
        business.name.toLowerCase().includes(normalized) ||
        business.description.toLowerCase().includes(normalized) ||
        business.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const selected = businesses.find((b) => b.id === selectedId);

  if (selected) {
    return <BusinessDetails business={selected} onBack={() => setSelectedId(null)} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">KL</span>
          <span>Kanipakam Local</span>
        </div>
        <span className="location-pill"><MapPin size={15} /> 517131</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">LOCAL • SIMPLE • USEFUL</span>
            <h1>Discover Kanipakam,<br /><em>locally.</em></h1>
            <p>Find food, stays, transport, shops and useful local services around Kanipakam.</p>
          </div>
          <div className="search-box">
            <Search size={21} />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setCategory("all"); }}
              placeholder="Search food, hotels, cabs..."
              aria-label="Search businesses"
            />
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE</span>
              <h2>What do you need?</h2>
            </div>
            {category !== "all" && <button className="clear-button" onClick={() => setCategory("all")}>Show all</button>}
          </div>
          <div className="category-grid">
            {categories.map((item) => (
              <CategoryCard
                key={item.id}
                name={item.name}
                description={item.description}
                icon={item.icon}
                onClick={() => { setCategory(item.id); setQuery(""); }}
              />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DISCOVER</span>
              <h2>{category === "all" ? "Local businesses" : categories.find(c => c.id === category)?.name}</h2>
            </div>
            <span className="result-count">{filtered.length} results</span>
          </div>

          {filtered.length ? (
            <div className="business-grid">
              {filtered.map((business) => (
                <BusinessCard key={business.id} business={business} onOpen={() => setSelectedId(business.id)} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={30} />
              <h3>No businesses found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </section>

        <section className="trust-strip">
          <ShieldCheck size={22} />
          <div>
            <strong>Built for Kanipakam</strong>
            <span>We will verify real local businesses before publishing their details.</span>
          </div>
          <ArrowRight size={18} />
        </section>
      </main>

      <footer>
        <strong>Kanipakam Local</strong>
        <span>A community-first local discovery project.</span>
        <small>Phase 1 MVP • 517131</small>
      </footer>
    </div>
  );
}