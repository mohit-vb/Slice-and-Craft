import { Wheat } from "lucide-react";

export default function SectionHeader() {
  return (
    <div className="section-header">
      <span className="heading-sub">Our</span>
      <div className="heading-main">
        <h1>Menu</h1>
        <Wheat />
      </div>
      <p>
        Bold Indian flavors. 8 creative pizzas to choose from. Inspired by
        classic spices, local ingredients, and made fresh to order.
      </p>
    </div>
  );
}
