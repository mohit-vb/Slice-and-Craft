import { Clock, Pizza } from "lucide-react";
export default function Footer() {
  return (
    <footer>
      <div className="for-customer-note">
        <Clock />
        <span> | </span>
        <p>
          <span>We're open untill 22:00</span>
          <span>Come visit us or order online.</span>
        </p>
      </div>
      <button>
        <Pizza />
        <span>Order Now</span>
      </button>
    </footer>
  );
}
