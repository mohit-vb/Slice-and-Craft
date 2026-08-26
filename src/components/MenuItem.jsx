export default function MenuItem({ pizza }) {
  const { title, description, toppings, img, size, crust, price } = pizza;
  return (
    <li className="menu-item">
      <div
        className="menu-item__img"
        role="image"
        style={{ backgroundImage: `url(${img})` }}
      >
        &nbsp;
      </div>
      <div className="menu-item__details">
        <h2 className="title">{title}</h2>
        <p className="description">{description}</p>
        <p className="toppings">
          {toppings.map((topping) => (
            <span>{`${topping}, etc.`}</span>
          ))}
        </p>
        <div className="details-footer">
          <p className="size-n-crust">
            <span>{size}</span>
            <span>|</span>
            <span>{crust}</span>
          </p>
          <span className="price">₹ {price}</span>
        </div>
      </div>
    </li>
  );
}
