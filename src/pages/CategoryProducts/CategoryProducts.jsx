import React, { useEffect } from "react";
import { useDispatch ,useSelector} from "react-redux";
import { useParams } from "react-router-dom";
import { fetchByCategory  } from '../../features/products/productsSlice';
import ProductCard from "../../componets/ProductCard/ProductCard"
import Header from "../../componets/Header/Header";
import Navbar from "../../componets/Navbar/Navbar";
import Footer from "../../componets/Footer/Footer";
const CategoryProduct = () => {
  const { name } = useParams();
  const dispatch = useDispatch();
  const products = useSelector((state)=>state.products.products)
  const status = useSelector((state)=>state.products.status)
  
  useEffect(() => {
    dispatch(fetchByCategory(name));
  }, [dispatch, name]);
   if (status === "loading") {
    return <h2>Loading...</h2>;
  }

  if (products.length===0) {
    return <h2>No Products found in this Category</h2>;
  }
  return <div>
     <div>
      <Header/>
      <Navbar/>
      {products.map((product)=>{
     return <ProductCard key={product.id} {...product}/>
    })}
    <Footer/>
    </div>
  </div>;
};

export default CategoryProduct;
