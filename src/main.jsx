import { createRoot } from "react-dom/client";
import { restaurants } from "../materials/mock";
import { Fragment } from "react";

const rootElement = document.getElementById("root");

const reactRoot = createRoot(rootElement);

reactRoot.render(
  <>
    {restaurants.map((restaurant) => (
      <Fragment key={restaurant.id}>
        <h2>{restaurant.name}</h2>
        <h3>Меню</h3>
        <ul>
          {restaurant.menu.map((dish) => (
            <li key={dish.id}>{dish.name}</li>
          ))}
        </ul>
        <h3>Отзывы</h3>
        <ul>
          {restaurant.reviews.map((review) => (
            <li key={review.id}>
              ({review.rating}) {review.user}: {review.text}
            </li>
          ))}
        </ul>
      </Fragment>
    ))}
  </>
);
