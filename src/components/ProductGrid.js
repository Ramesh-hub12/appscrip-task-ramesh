import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ product }) {
  const [liked, setLiked] = useState(false);

  return (
    <div>
        <ProductCard/>
     
    </div>
  );
}

export default ProductGrid;
