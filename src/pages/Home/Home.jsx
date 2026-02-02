import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchCategories,
} from "../../features/products/productsSlice";
import ProductCard from "../../componets/ProductCard/ProductCard";
import Header from "../../componets/Header/Header";
import Navbar from "../../componets/Navbar/Navbar";
import Footer from "../../componets/Footer/Footer";
const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const categories = useSelector((state) => state.products.categories);
  const status = useSelector((state) => state.products.productsStatus);
  const navigate = useNavigate();
  console.log(products);
  const categoryName = (category) => {
    navigate(`/category/${category}`);
  };
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [dispatch,status]);
  return (
    <div>
        <Header/>
        <Navbar/>
      
      <div>
        {categories.map((category) => (
          <button key={category} onClick={() => categoryName(category)}>
            {category}
          </button>
        ))}
      </div>
      <div>
        {products.map((product) => {
          return <ProductCard key={product.id} {...product} />;
        })}
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
