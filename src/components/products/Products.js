import { fetchProducts } from "./ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import ProductCard from "./ProductCard";

function Products() {
  const dispatch = useDispatch();

  
  const { newProduct: products, inProgress: loading } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]); 

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container">
      <div className="row">
        {products.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}

export default Products;
