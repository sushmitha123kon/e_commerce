import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  const [list, setList] = useState([]); // State to store categories

  async function fetchCategories() {
    const url = "https://dummyjson.com/products/categories";
    try {
      let response = await fetch(url);
      let categories = await response.json();
      setList(categories); // Update state with fetched data
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg mt-4">
  <h2 className="text-xl font-semibold">Product Categories</h2>
  <ul className="mt-2">
    {list.map((cat, index) => (
      <li key={index} className="py-1 text-gray-800">
        <Link
          to={`/category/${cat.slug}`} // 
          className="submit-link"
          style={{ color: 'blue', textDecoration: 'none' }}
        >
          {cat.name} 
        </Link>
      </li>
    ))}
  </ul>
</div>
  );
}
