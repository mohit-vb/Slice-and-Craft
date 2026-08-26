import { Pizza, Wheat } from "lucide-react";
export default function App() {
  return (
    <div className="app">
      <header className="header">
        <span>EST.</span>
        <h6>
          Slice <Pizza /> Craft
        </h6>
        <span>2026</span>
      </header>
      <section className="section-menu">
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
      </section>
    </div>
  );
}
