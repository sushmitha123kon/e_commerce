import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReactStars from "react-stars";

export default function Search() {
  const { query } = useParams();
  const [searchProducts, setSearchProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchProducts() {
    const url = `https://dummyjson.com/products/search?q=${query}`;
    try {
      let response = await fetch(url);
      let data = await response.json();
      setSearchProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (query) {
      fetchProducts();
    }
  }, [query]);

  const styles = {
    productGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      justifyContent: "center",
      padding: "20px",
    },
    productCard: {
      backgroundColor: "#CFC9C9",
      borderRadius: "8px",
      overflow: "hidden",
      textAlign: "center",
      width: "100%",
      maxWidth: "300px",
      margin: "auto",
      padding: "10px",
    },
    productImage: {
      width: "100%",
      height: "250px",
      objectFit: "cover",
      borderRadius: "8px 8px 0 0",
    },
    productTitle: {
      fontSize: "1rem",
      fontWeight: "bold",
      color: "#000FFF",
      fontFamily: "'Roboto', sans-serif",
      margin: "10px",
    },
    ratingContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "5px",
      marginTop: "8px",
    },
    ratingText: {
      fontSize: "0.9rem",
      color: "#333",
    },
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#F3F4F6", borderRadius: "8px", marginTop: "20px" }}>
      <h2 style={{ fontSize: "1.5rem", fontWeight: "600", textAlign: "center", marginBottom: "20px" }}>
        Search Results for "{query}"
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading products...</p>
      ) : searchProducts.length > 0 ? (
        <div style={styles.productGrid}>
          {searchProducts.map((product) => (
            <div key={product.id} style={styles.productCard}>
              <img src={product.thumbnail} alt={product.title} style={styles.productImage} />
              <p style={styles.productTitle}>{product.title} - ${product.price}</p>
              <div style={styles.ratingContainer}>
                <span style={styles.ratingText}>{product.rating}</span>
                <ReactStars count={5} size={18} value={product.rating} edit={false} color2={"#ffd700"} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No products found.</p>
      )}
    </div>
  );
}
