import React, { useState, useEffect, useContext } from 'react';
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import ReactStars from "react-stars";
import { CartContext } from './ CartContext';

export default function Description() {
    const { number } = useParams();
    const [info, setInfo] = useState(null); 
    const[image,setImage]=useState([])
    const[review,setReview]=useState([])
    const [activeTab, setActiveTab] = useState('details'); 
    const {addToCart}=useContext(CartContext);

    async function descrip() {
        const url = `https://dummyjson.com/products/${number}`;
        try {
            let response = await fetch(url);
            let parsedData = await response.json();
            console.log(parsedData);
            setInfo(parsedData); 
            setImage(parsedData.images)
            setReview(parsedData.reviews)
        } catch (error) {
            console.error("Error fetching product data:", error);
        }
    }

    useEffect(() => {
        descrip();
    }, []);

    if (!info) {
        return <p>Loading...</p>;
    }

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
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "20px", border: "1px solid #ddd" }}>
    {/* Image Section */}
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
    {/* Thumbnails Container */}
    <div style={{
        display: "flex", 
        flexDirection: "column", 
        gap: "20px", 
        alignItems: "center", 
        paddingRight: "20px",
        maxHeight: "1200px",
        marginRight:'1px'
    }}>
        {image.length > 0 && image.map((pic, index) => (
            <img 
                key={index} 
                src={pic} 
                alt={`Product ${index}`} 
                style={{ 
                    width: "100px", 
                    height: "80px", 
                    borderRadius: "5px", 
                    cursor: "pointer",
                    margin:'1px',
                    background:"#f3f2f2",
                }} 
                onClick={() => document.getElementById("mainImage").src = pic} 
            />
        ))}
    </div>

    {/* Main Image Container */}
    <div style={{
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center",
        justifyContent: "center",
        background:"#f3f2f2"
    }}>
        {image.length > 0 && (
            <img 
                id="mainImage" 
                src={image[0]} 
                alt="Main Product" 
                style={{
                    width: "500px", 
                    marginBottom: "10px", 
                    borderRadius: "5px", 
                     // Optional: adds a shadow to the main image for emphasis
                }} 
            />
        )}
    </div>
</div>


    {/* Details Section */}
    <div style={{ flex: 1, paddingLeft: "20px" }}>
    <h2>{info.title}</h2>
            {info.description && <p>{info.description}</p>}
            <ReactStars
                                            count={5}
                                            size={15}
                                            value={info.rating}
                                            edit={false}
                                            color2={"#ffd700"}
                                        />

            <div style={{ display: "flex", gap: "15px", marginTop: "10px", alignItems: "center" }}>
                        <p style={{ fontSize: "1rem", color: "#333", fontWeight: "600" }}>
                            ${ (info.price * (1 - info.discountPercentage / 100)).toFixed(2) }
                        </p>

                        <p style={{ fontSize: "1rem", color: "#888", fontWeight: "500", textDecoration: "line-through" }}>
                            ${info.price}
                        </p>
                    </div>

                        <button
    style={{
        backgroundColor: '#28a745', 
        color: '#fff', 
        border: 'none', 
        padding: '10px 20px', 
        fontSize: '1rem', 
        fontWeight: '600', 
        borderRadius: '5px', 
        cursor: 'pointer', 
        transition: 'background-color 0.3s ease', 
    }}
    onMouseEnter={(e) => (e.target.style.backgroundColor = '#218838')} 
    onMouseLeave={(e) => (e.target.style.backgroundColor = '#28a745')} 
    onClick={() => {
        addToCart(info.id);
        alert("Added to the cart!");
    }}
    
>
    Add to Cart
</button>

    </div>
</div>
<div className="container-fluid" style={{border:"1px solid",marginTop:'10px',borderRadius:'10px',boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"}}>
            <div style={{ display: 'flex' ,gap: "15px", marginBottom: '20px'}}>
                {/* Tab Links */}
                <div
                    onClick={() => setActiveTab('details')}
                    style={{
                        cursor: 'pointer',
                        fontWeight: activeTab === 'details' ? 'bold' : 'normal',
                    }}
                >
                    Product Details
                </div>
                <div
                    onClick={() => setActiveTab('reviews')}
                    style={{
                        cursor: 'pointer',
                        fontWeight: activeTab === 'reviews' ? 'bold' : 'normal',
                    }}
                >
                    Reviews ({review.length})
                </div>
            </div>

            {/* Content */}
            <div style={{ display: 'flex', gap: '20px' }}>
                {/* Product Details Section */}
                {activeTab === 'details' && (
                    <div className="prod_des" style={{ flex: 1 }}>
                        {info.brand && <p><strong>Brand:</strong> {info.brand}</p>}
                        {info.sku && <p><strong>SKU:</strong> {info.sku}</p>}
                        {info.weight && <p><strong>Weight:</strong> {info.weight}</p>}
                        {info.dimensions && (
                            <p><strong>Dimensions:</strong> {info.dimensions.width}W x {info.dimensions.height}H x {info.dimensions.depth}L</p>
                        )}
                        {info.warrantyInformation && <p><strong>Warranty Information:</strong> {info.warrantyInformation}</p>}
                        {info.returnPolicy && <p><strong>Return Policy:</strong> {info.returnPolicy}</p>}

                        {info.tags && <p><strong>Tags:</strong> {info.tags}</p>}
                    </div>
                )}

                {/* Customer Reviews Section */}
                {activeTab === 'reviews' && (
                    <div style={{ flex: 1 }}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                gap: "20px",
                                flexWrap: "wrap",
                            }}
                        >
                            {review.length > 0 ? (
                                review.map((rev, index) => (
                                    <div key={index} style={{ textAlign: "center", marginBottom: "20px" }}>
                                        <ReactStars
                                            count={5}
                                            size={18}
                                            value={rev.rating}
                                            edit={false}
                                            color2={"#ffd700"}
                                        />
                                        <p>{rev.reviewerName}</p>
                                        <p>{rev.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <p>No reviews available.</p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
        </>
    );
}
