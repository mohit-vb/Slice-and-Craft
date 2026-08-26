import MenuItem from "./MenuItem";
import { pizzaData } from "../../data";
export default function MenuList() {
  return (
    <ul className="menu-list">
      {pizzaData.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}
