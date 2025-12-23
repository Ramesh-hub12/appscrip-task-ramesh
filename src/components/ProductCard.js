

function ProductCard({title,img,isLike,product }) {

  const heartIcon = isLike ? <i className="fa-regular fa-heart"></i>:<i className="fa-regular fa-heart"></i>

  return (
<main className="product-card-wrapper">
  <article className="product-card">
    <div class="image-card">
      <span class="badge">NEW PRODUCT</span>
      <img src={product.img} alt="product" />
    </div>
    
      <h3 class="product-name">{title}</h3>
      <div className="description-card">
      <p class="pricing-notice">
        <a href="#Sigin">Sign in</a> or Create an account to see pricing
      </p>
      <button class="wishlist-btn">
       {heartIcon}
      </button>
    </div>
    </article>
  </main>
  );
}

export default ProductCard;
