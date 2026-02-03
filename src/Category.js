import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import ReactStars from "react-stars";
import { Link } from "react-router-dom";

export default function Category() {
    const { category } = useParams();
    const [products, setProducts] = useState([]);

    async function fetchProducts() {
        const url = `https://dummyjson.com/products/category/${category}`;
        try {
            let response = await fetch(url);
            let data = await response.json();
            setProducts(data.products);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [category]);

    // Inline Styles
    const styles = {
        productGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            justifyContent: "center",
            padding: "20px",
        },
        productCard: {
            backgroundColor: "#eaeaea",
            borderRadius: "8px",
            overflow: "hidden",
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
            color: "#575e6c",
            fontFamily: "'Roboto', sans-serif",
            margin: "10px",
        }
    };

    return (
        <>
        <nav
        className="navbar"
        style={{
          backgroundColor: "#002147", // Deep Navy for trust
          height: "120px",
          padding: "20px",
          borderBottom: "4px solid #f4b400", // Gold accent
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ paddingLeft: "20px" }}>
          <a
            className="navbar-brand"
            href="#"
            style={{
              fontSize: "2.2rem",
              fontWeight: "bold",
              color: "#ffffff", // White text
              textDecoration: "none",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            ShopIt.Com
          </a>
          <p
            style={{
              fontSize: "1rem",
              color: "#ddd",
              marginTop: "5px",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Your one-stop shop for everything you need!
          </p>
        </div>
      </nav>
        <div style={{ padding: "20px", backgroundColor: "#FFFFFF", borderRadius: "8px", marginTop: "20px" }}>
    <h2 style={{ fontSize: "1.0rem", fontWeight: "100", textAlign: "left", marginBottom: "20px" }}>
        Showing {products.length} products in {category}
    </h2>
</div>

{/* Grid Layout for Products */}
<div style={styles.productGrid}>
    {products.length > 0 ? (
        products.map((product) => (
            <div key={product.id} style={styles.productCard}>
                
                {/* Product Image Section */}
                <div style={{
                    backgroundColor: "#F5F5F5",  // Light gray background
                    padding: "10px",
                    borderRadius: "8px 8px 0 0", // Rounded top corners
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <img src={product.thumbnail} alt={product.title} style={{
                        width: "100%",
                        height: "150px",
                        objectFit: "contain"
                    }} />
                </div>

                {/* Product Details Section */}
                <div style={{
                    backgroundColor: "#FFFFFF",  // White background for details
                    padding: "10px",
                    borderRadius: "0 0 8px 8px", // Rounded bottom corners
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%"
                }}>
                    {/* Product Title */}
                    <Link
                        to={`/description/${product.id}`}
                        className="submit-link"
                        style={{
                            color: '#333333',
                            textDecoration: 'none',
                            fontSize: "1.1rem",
                            fontWeight: "600",
                            marginBottom: "10px"
                        }}
                    >
                        {product.title}
                    </Link>

                    {/* Discounted and Original Price */}
                    <div style={{ display: "flex", gap: "15px", marginTop: "10px", alignItems: "center" }}>
                        <p style={{ fontSize: "1rem", color: "#333", fontWeight: "600" }}>
                            ${ (product.price * (1 - product.discountPercentage / 100)).toFixed(2) }
                        </p>

                        <p style={{ fontSize: "1rem", color: "#888", fontWeight: "500", textDecoration: "line-through" }}>
                            ${product.price}
                        </p>
                    </div>
                </div>
            </div>
        ))
    ) : (
        <p>Loading products...</p>
    )}
</div>


</>
    );
}
