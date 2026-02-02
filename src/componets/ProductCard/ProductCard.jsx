import React from 'react'
import {useNavigate} from "react-router-dom"
const ProductCard = ({image,id,price}) => {
  const navigate = useNavigate();
  const handleClick = ()=>{
    navigate(`/product/${id}`)
  }
  return (
    <div>
      <div onClick={handleClick}>
      <img src={image} alt="img" />
      <h4>ID:{id} PRICE:{price}</h4>
      </div>
    </div>
  )
}

export default ProductCard