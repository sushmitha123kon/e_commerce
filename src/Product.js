import React, { useEffect, useState } from 'react';
import Home from './Home';

export default function Product(props) {
    const [products, setProducts] = useState([]); // State to store products

    async function prod() {
        const url = 'https://dummyjson.com/products/?limit=4';
        try {
            let data = await fetch(url);
            let parsedData = await data.json();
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
            {products.map((product) => (
                <div key={product.id}>
                    <Home name={product.title} />
                </div>
            ))}
        </>
    );
}
