import React from 'react';
import './ProductCard.css';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({item}) => {
  const navigate = useNavigate();

  const showDetail = () => {
    navigate(`/product/${item.id}`);
  };
  
  return (
    <div className='product-list' onClick={showDetail}>
      <img src={item?.img} alt="" />
      <div className='choice'>{item?.choice == true ? 'Conscious' : ''}</div>
      <div>{item?.title}</div>
      <div className='won'>{item?.price}</div>
      <div className={item?.new ? 'new' : ''}>{item?.new == true ? '신제품' : ''}</div>
    </div>
  )
};

export default ProductCard;
