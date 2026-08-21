export type CategoryId =
  | "food"
  | "transport"
  | "hotels"
  | "pooja"
  | "shops"
  | "services";

export type Business = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  mapsUrl: string;
  openingHours: string;
  rating: number;
  priceRange: string;
  distance: string;
  image: string;
};