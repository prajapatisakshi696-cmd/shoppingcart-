function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded shadow-md">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover mb-4"
      />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600">{product.category}</p>
      <p className="text-xl font-bold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;