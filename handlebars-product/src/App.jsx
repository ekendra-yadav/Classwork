import React, { useEffect, useState } from "react";
import productTemplate from "./ProductTemplate";
import "./App.css";

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Custom anime wallpaper product data
    const animeProduct = {
      title: "Anime Aesthetic Wallpaper",
      price: 549,
      discountPercentage: 15,
      description:
        "Beautiful anime-inspired digital wallpaper featuring a peaceful scenery and aesthetic atmosphere.",
      thumbnail:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800",
      tags: ["Anime", "Wallpaper", "Digital Art", "Aesthetic"]
    };

    // Simulate loading before displaying the product
    const timer = setTimeout(() => {
      setProduct(animeProduct);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="status">
        <h2>Loading Anime Wallpaper...</h2>
      </div>
    );
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  const productHTML = productTemplate(product);

  return (
    <div className="container">
      <h1>Anime Wallpaper Collection</h1>

      <div
        dangerouslySetInnerHTML={{
          __html: productHTML
        }}
      />
    </div>
  );
}

export default App;