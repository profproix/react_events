import Restaurant from "./Restaurant";

function RestaurantsContainer({ restaurants }) {
  return (
    <section>
      <h1>Restaurants</h1>
      {restaurants.map((r) => (
        <Restaurant key={r.id} restaurant={r} />
      ))}
    </section>
  );
}

export default RestaurantsContainer;
