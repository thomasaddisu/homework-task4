import ProductCard from "./ProductCard";

function ProductList({ products }) {
  if (products.length === 0) {
    return <p>No products available at the moment.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8 ">
      {products.map((product,id) => (
        <ProductCard 
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.img}
          inStock={product.inStock}
          isFeatured={product.isFeatured}
        />
      ))}
    </div>
  );
}

export default ProductList;
