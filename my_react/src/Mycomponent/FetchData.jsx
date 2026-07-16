import { useState, useEffect } from "react";

function FetchData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>Products</h2>

      <ul>
        {users.map((product) => (
          <li key={product.id}>
            {product.title} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;