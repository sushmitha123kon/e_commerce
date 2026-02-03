import React from "react";
import { useState, useEffect } from "react";
import ReactStars from 'react-stars'
import Categories from "./Categories";
import { Link, useParams,useLocation } from "react-router-dom";


const Home = ({ title }) => {
  const [products, setProducts] = useState([]); // State to store products
  const [showCategories, setShowCategories] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const { state } = useLocation();

  const { firstName, lastName, image} = state || {};

  async function prod() {
    const url = 'https://dummyjson.com/products/?limit=4';
    try {
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData)
      setProducts(parsedData.products); // Update state with fetched data
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  }

  // Call the prod function when the component mounts
  useEffect(() => {
    prod();
  }, []);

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
        <div style={{ display: "flex", alignItems: "center" }}>
        <p style={{ color: "#ffffff", fontSize: "1.2rem" }}>
            Welcome, {firstName} {lastName} 
          </p>
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              overflow: "hidden",
              marginRight: "10px",
              marginLeft:"10px"
            }}
          >
            <img
              src={image}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
          
        </div>
      </nav>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingRight: "20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "1rem",
            borderRadius: "5px",
            border: "1px solid #ddd",
            outline: "none",
            width: "250px",
          }}
        />
        <button
          style={{
            padding: "10px 15px",
            fontSize: "1rem",
            fontWeight: "bold",
            backgroundColor: "#f4b400",
            color: "#002147",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#d99a00")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#f4b400")}
        >
          <Link
            to={`/search/${encodeURIComponent(searchInput)}`}
            className="submit-link"
            style={{ color: "blue", textDecoration: "none" }}
          >
            Search
          </Link>
        </button>
        <button>
        <Link
            to={`/cart`}
            className="submit-link"
            style={{ color: "blue", textDecoration: "none" }}
          >
            Cart
          </Link>
        </button>
       
      </div>

      {/* Navigation Bar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          backgroundColor: "#f8f9fa",
          padding: "10px 20px",
          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div className="container-fluid" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Menu Icon */}
          <a className="navbar-brand" href="#" style={{
            fontSize: "1.4rem",
            fontWeight: "bold",
            color: "#002147",
            textDecoration: "none",
            fontFamily: "'Poppins', sans-serif",
          }}>
            All
          </a>
          <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Our Store</h1>
      
      <button
        onClick={() => setShowCategories(!showCategories)}
        className="bg-blue-600 text-white px-4 py-2 mt-4 rounded-lg shadow-md hover:bg-blue-700"
      >
        {showCategories ? "Hide Categories" : "Show Categories"}
      </button>
      {showCategories && <Categories />}
    </div>

          {/* Chevron Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="currentColor"
            className="bi bi-chevron-double-right"
            viewBox="0 0 16 16"
          >
            <path d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
            <path d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
          </svg>

          {/* Category Links */}
          <div style={{ display: "flex", gap: "20px", marginLeft: "20px" }}>
            {["Books", "Electronics", "Computers", "Food & Grocery", "Sports", "Baby"].map((category, index) => (
              <a
                key={index}
                href="#"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  color: "#002147",
                  textDecoration: "none",
                  fontFamily: "'Poppins', sans-serif",
                  transition: "color 0.3s ease-in-out",
                }}
                onMouseEnter={(e) => e.target.style.color = "#f4b400"} // Hover effect
                onMouseLeave={(e) => e.target.style.color = "#002147"}
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div
        className="container-fluid"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#002147", // Deep navy background
          height: "250px",
          borderRadius: "10px", // Rounded corners for modern look
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)", // Subtle shadow
        }}
      >
        <p
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#ffffff", // White text for contrast
            textDecoration: "none",
            fontFamily: "'Poppins', sans-serif",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          50% Off Winter Sale!! ❄️🔥
        </p>
        <button
          style={{
            width: "200px",
            padding: "12px",
            backgroundColor: "#f4b400", // Gold accent color
            color: "#002147", // Navy text for contrast
            fontSize: "1.2rem",
            fontWeight: "bold",
            fontFamily: "'Poppins', sans-serif",
            border: "none",
            borderRadius: "8px", // Rounded for a modern look
            cursor: "pointer",
            transition: "background-color 0.3s ease-in-out, transform 0.2s ease",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // Button shadow for depth
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#ffcc33"; // Lighter gold on hover
            e.target.style.transform = "scale(1.05)"; // Slight pop-out effect
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "#f4b400";
            e.target.style.transform = "scale(1)";
          }}
        >
          Shop Now
        </button>
        </div>
        <div className="container-fluid"
          style={{
            display: "flex",
            alignItems: "center", // Center children horizontally
            justifyContent: "center",
            flexDirection: "column",
            backgroundColor: "red",
            height: "500px",
            padding: "10px",
          }}
        ><p
        style={{
          fontSize: "1.8rem", // Larger font size
          fontWeight: "bold", // Bold text
          color: "#000FFF", // Navy blue color
          textDecoration: "none", // Remove underline
          fontFamily: "'Roboto', sans-serif", // Modern font
          margin: "10px"
        }}
      >
        Popular Categories
      </p>
      <div
            style={{
              display: "flex",
              justifyContent: "center", // Center cards horizontally
              gap: "50px"// Add space between cards
            }}
          >
            {/* Card 1 */}
            <div className="card" style={{ width: "20rem", height: "400px", backgroundColor: "#CFC9C9" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", position: "absolute" }}></div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", padding: "0px" }}>
                <img
                  src="/images.jpg" // Ensure the image is placed in the 'public' folder for this path to work
                  alt="Card Image"
                  style={{ width: "20rem", height: "350px", borderRadius: "8px" }} // Style for responsive and rounded corners
                />
                <p style={{
                  fontSize: "1.5rem", // Larger font size
                  fontWeight: "bold", // Bold text
                  color: "#000FFF", // Navy blue color
                  textDecoration: "none", // Remove underline
                  fontFamily: "'Roboto', sans-serif", // Modern font
                  margin: "10px",
                  textAlign: "center"
                }}>Men</p>
              </div>
            </div>
            <div className="card" style={{ width: "20rem", height: "400px", backgroundColor: "#CFC9C9" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", position: "absolute" }}></div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", padding: "0px" }}>
                <img
                  src="/images.jpg" // Ensure the image is placed in the 'public' folder for this path to work
                  alt="Card Image"
                  style={{ width: "20rem", height: "350px", borderRadius: "8px" }} // Style for responsive and rounded corners
                />
                <p style={{
                  fontSize: "1.5rem", // Larger font size
                  fontWeight: "bold", // Bold text
                  color: "#000FFF", // Navy blue color
                  textDecoration: "none", // Remove underline
                  fontFamily: "'Roboto', sans-serif", // Modern font
                  margin: "10px",
                  textAlign: "center"
                }}>Women</p>
              </div>
            </div>
            <div className="card" style={{ width: "20rem", height: "400px", backgroundColor: "#CFC9C9" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", position: "absolute" }}></div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", padding: "0px" }}>
                <img
                  src="/images.jpg" // Ensure the image is placed in the 'public' folder for this path to work
                  alt="Card Image"
                  style={{ width: "20rem", height: "350px", borderRadius: "8px" }} // Style for responsive and rounded corners
                />
                <p style={{
                  fontSize: "1.5rem", // Larger font size
                  fontWeight: "bold", // Bold text
                  color: "#000FFF", // Navy blue color
                  textDecoration: "none", // Remove underline
                  fontFamily: "'Roboto', sans-serif", // Modern font
                  margin: "10px",
                  textAlign: "center"
                }}>Home</p>
              </div>
            </div>
            <div className="card" style={{ width: "20rem", height: "400px", backgroundColor: "#CFC9C9" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", position: "absolute" }}></div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", padding: "0px" }}>
                <img
                  src="/images.jpg" // Ensure the image is placed in the 'public' folder for this path to work
                  alt="Card Image"
                  style={{ width: "20rem", height: "350px", borderRadius: "8px" }} // Style for responsive and rounded corners
                />
                <p style={{
                  fontSize: "1.5rem", // Larger font size
                  fontWeight: "bold", // Bold text
                  color: "#000FFF", // Navy blue color
                  textDecoration: "none", // Remove underline
                  fontFamily: "'Roboto', sans-serif", // Modern font
                  margin: "10px",
                  textAlign: "center"
                }}>Electronics</p>
              </div>
            </div>
            </div>

</div>

        <div
          className="container-fluid"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "green",
            padding: "20px",
          }}
        >
          <p
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#000FFF",
              fontFamily: "'Roboto', sans-serif",
              marginBottom: "20px",
            }}
          >
            Trending Items
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="card"
                style={{
                  width: "20rem",
                  height: "300px",
                  backgroundColor: "#CFC9C9",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "10px",
                }}
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    borderRadius: "8px",
                    objectFit: "cover",
                  }}
                />
                <p
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "#000FFF",
                    textAlign: "center",
                    marginTop: "10px",
                    fontFamily: "'Roboto', sans-serif",
                  }}
                >
                  {product.title}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div
          className="container-fluid"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "pink",
            padding: "20px",
          }}
        >
          <p
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#000FFF",
              fontFamily: "'Roboto', sans-serif",
              marginBottom: "20px",
            }}
          >
            Seasonal Offers
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          ><p
            style={{
              fontSize: "2.5rem", // Larger font size
              fontWeight: "bold", // Bold text
              color: "#000FFF", // Navy blue color
              textDecoration: "none", // Remove underline
              fontFamily: "'Roboto', sans-serif", // Modern font
              textAlign: "center", // Center text within its container
            }}
          >
              "Holiday Essentials At The Best Price"
            </p></div></div>
        <div
          className="container-fluid"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "green",
            padding: "20px",
          }}
        >
          <p
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#000FFF",
              fontFamily: "'Roboto', sans-serif",
              marginBottom: "20px",
            }}
          >
            Customer Reviews
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="card"
                style={{
                  width: "20rem",
                  height: "auto", // Adjust height dynamically
                  backgroundColor: "#CFC9C9",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "10px",
                }}
              >
                <p
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "#000FFF",
                    textAlign: "center",
                    marginTop: "10px",
                    fontFamily: "'Roboto', sans-serif",
                  }}
                >
                  {product.title}
                </p>
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((review, index) => (
                    <div className="reviews" key={`${product.id}-${index}`}>
                      <p
                        style={{
                          fontSize: "1rem",
                          color: "#000",
                          textAlign: "center",
                          marginTop: "5px",
                          fontFamily: "'Roboto', sans-serif",
                        }}
                      > <ReactStars
                          count={5}
                          size={40}
                          value={review.rating}
                          edit={false}
                          color2={'#ffd700'}
                        />
                        {review.comment}
                      </p>
                      <span
                        style={{
                          fontSize: "0.9rem",
                          fontStyle: "italic",
                          color: "#555",
                        }}
                      >
                        - {review.reviewerName}
                      </span>
                    </div>
                  ))
                ) : (
                  <p
                    style={{
                      fontSize: "1rem",
                      color: "#777",
                      textAlign: "center",
                      marginTop: "10px",
                      fontFamily: "'Roboto', sans-serif",
                    }}
                  >
                    No reviews available.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
        <div
          className="container-fluid"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "pink",
            padding: "20px",
          }}
        >
          <p
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#000FFF",
              fontFamily: "'Roboto', sans-serif",
              marginBottom: "20px",
            }}
          >
            Newsletter SignUp
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          ><p
            style={{
              fontSize: "1.5rem", // Larger font size
              fontWeight: "bold", // Bold text
              color: "#000FFF", // Navy blue color
              textDecoration: "none", // Remove underline
              fontFamily: "'Roboto', sans-serif", // Modern font
              textAlign: "center", // Center text within its container
            }}
          >
              "Stay Updated"
            </p></div>
          <form className="container"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: "20px",
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                padding: "10px",
                fontSize: "1rem",
                borderRadius: "5px",
                border: "1px solid #ccc",
                marginBottom: "10px",
                width: "250px",
              }}
              required
            />
            <button
              type="submit"
              style={{
                padding: "10px 20px",
                fontSize: "1rem",
                color: "#fff",
                backgroundColor: "#000FFF",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Sign Up
            </button>
          </form>

        </div>
        <footer
          style={{
            backgroundColor: "#000",
            color: "#fff",
            padding: "20px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              width: "100%",
              maxWidth: "1200px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            {/* About Us Section */}
            <div style={{ flex: "1", minWidth: "200px", margin: "10px" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>About Us</h3>
              <p style={{ fontSize: "0.9rem", lineHeight: "1.5" }}>
                We are a leading e-commerce platform offering a wide range of products
                at the best prices. Your satisfaction is our priority.
              </p>
            </div>

            {/* Quick Links Section */}
            <div style={{ flex: "1", minWidth: "200px", margin: "10px" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Quick Links</h3>
              <ul style={{ listStyleType: "none", padding: 0 }}>
                <li style={{ marginBottom: "10px" }}>
                  <a href="/shop" style={{ color: "#fff", textDecoration: "none" }}>
                    Shop
                  </a>
                </li>
                <li style={{ marginBottom: "10px" }}>
                  <a href="/about" style={{ color: "#fff", textDecoration: "none" }}>
                    About Us
                  </a>
                </li>
                <li style={{ marginBottom: "10px" }}>
                  <a href="/contact" style={{ color: "#fff", textDecoration: "none" }}>
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/faq" style={{ color: "#fff", textDecoration: "none" }}>
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div style={{ flex: "1", minWidth: "200px", margin: "10px" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Contact Us</h3>
              <p style={{ fontSize: "0.9rem", lineHeight: "1.5" }}>
                Email: support@ecommerce.com
                <br />
                Phone: +1 234 567 890
                <br />
                Address: 123 E-commerce St, Shopville, USA
              </p>
            </div>
          </div>

          <div
            style={{
              borderTop: "1px solid #444",
              paddingTop: "10px",
              textAlign: "center",
              fontSize: "0.8rem",
            }}
          >
            © {new Date().getFullYear()} E-Commerce App. All rights reserved.
          </div>
        </footer>
        </>
      );
  }
export default Home