import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetail, clearSelectedProduct } from "../../components/products/ProductSlice";
import { addToCart } from "../../screens/CartSlice";

function ProductDetail() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  const { selectedProduct: product, inProgress: loading } = useSelector(
    (state) => state.product
  );

  
  useEffect(() => {
    dispatch(fetchProductDetail(productId));

    
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, productId]);

  function onAddToCartClick() {
    dispatch(addToCart(product));
    navigate("/cartpage");
  }

  function onBackToClick() {
    navigate(-1);
  }

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!product) return <p className="text-center mt-5">Product not found</p>;

  return (
    <div className="container mt-4 shadow rounded">
      <div className="row">
        <div className="col-md-5 pt-4">
          <img
            src={product.image}
            height={600}
            width={500}
            style={{ objectFit: "contain" }}
            alt={product.title}
          />
        </div>
        <div className="col-md-4 pt-4">
          <h2>{product.title}</h2>
          <p className="text-secondary fs-4">Category: {product.category}</p>
          <p>{product.description}</p>
          <p className="btn btn-success">⭐⭐⭐⭐⭐ {product?.rating?.rate}</p>
          <p>AED <span className="fs-1">{product.price}</span></p>
          <button
            className="btn btn-warning ps-5 pe-5 rounded-pill"
            onClick={onAddToCartClick}
          >
            Add To Cart
          </button>
          <button
            className="btn btn-primary text-white ms-1 ps-5 pe-5 rounded-pill"
            onClick={onBackToClick}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
