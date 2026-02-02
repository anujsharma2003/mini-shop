import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../../features/products/productsSlice";
import { addToCart } from "../../features/cart/cartSlice";
import Header from "../../componets/Header/Header";
import Navbar from "../../componets/Navbar/Navbar";
import Footer from "../../componets/Footer/Footer";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useSelector((state) => state.products.singleProduct);
  const status = useSelector((state) => state.products.productStatus);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (status === "loading") {
    return <h2>Loading...</h2>;
  }

  if (!product) {
    return <h2>No product found</h2>;
  }

  const handleCart = () => {
    dispatch(addToCart(product));

    alert(`${product.title} added to cart!`);
  };

  const goToCart = () => {
    navigate("/cart");
  };

  return (
    <div>
      <div>
        <Header/>
        <Navbar/>
        <img src={product.image} alt="img" />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>Price : ₹{product.price}</h3>

        <button onClick={handleCart}>Add to Cart</button>
        <button onClick={goToCart}>Go to Cart ({cartItems.length})</button>
        <Footer/>
      </div>
    </div>
  );
};

export default ProductDetails;
