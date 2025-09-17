export default function Card({ product }) {
  return (
    <div className="card ">
   

   
      {product.aksiya && (
        <span >
          {product.aksiya}
        </span>
      )}


      <img
        src={product.img}
        alt={product.name}

      />


      <h2 className="font-semibold">{product.name}</h2>


      <div >
        <span >${product.price}</span>
      </div>

      {/* Reyting */}
      <p>⭐ {product.reting}</p>

      {/* Tugma */}
      <button>
        Add to Cart
      </button>
    </div>
  );
}
