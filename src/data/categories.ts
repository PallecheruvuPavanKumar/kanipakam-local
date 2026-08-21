import {
  CarFront,
  Hotel,
  House,
  ShoppingBag,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { CategoryId } from "../types";

export const categories: {
  id: CategoryId;
  name: string;
  description: string;
  icon: typeof House;
}[] = [
  { id: "food", name: "Food", description: "Restaurants & tiffin", icon: Utensils },
  { id: "transport", name: "Auto / Cab", description: "Local travel", icon: CarFront },
  { id: "hotels", name: "Hotels", description: "Stay nearby", icon: Hotel },
  { id: "pooja", name: "Pooja Items", description: "Flowers & essentials", icon: Sparkles },
  { id: "shops", name: "Shops", description: "Local shopping", icon: ShoppingBag },
  { id: "services", name: "Local Services", description: "Useful services", icon: House },
];