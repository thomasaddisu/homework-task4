function ProductCard({ name, price, image, inStock, isFeatured }) {
  return (
    <div className={`card ${!inStock ? "out-of-stock" : ""}`}>
    
      {image && <img className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8" width={"150px"} src={image} alt={name} />}

      <h3 className="mt-4 text-sm text-gray-700">{name}</h3>
      <p className="mt-1 text-lg font-medium text-gray-900">Price: ${price}</p>


      {!inStock && <span className="badge">Out of Stock</span>}
      {isFeatured && <span className="label">Featured</span>}

    
      {price > 1000 && <p className="premium">Premium Product</p>}
    </div>
  );
}

export default ProductCard;
