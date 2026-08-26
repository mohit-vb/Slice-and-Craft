export default function MenuList() {
  return (
    <ul className="menu-list">
      <li>
        <div className="menu-item">
          <div className="menu-item__img" role="image">
            &nbsp;
          </div>
          <div className="menu-item__details">
            <h2 className="title">Pepper Barbecue Chicken </h2>
            <p className="description">
              Pepper barbecue chicken for that extra flavorful kick.
            </p>
            <p className="toppings">Pepper Barbecue Chicken</p>
            <div className="details-footer">
              <p className="size-n-crust">
                <span>Medium</span>
                <span>|</span>
                <span>New Hand Tossed</span>
              </p>
              <span className="price">449</span>
            </div>
          </div>
        </div>
      </li>
    </ul>
  );
}
