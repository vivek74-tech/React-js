const Product = ({product})=>{
  // console.log(product)
  const {price,image,title,rating,id} = product;
  return (
    <div className = "product">
      <img  className = "product_img" src={image}  />
      <h1>{title}</h1>
      <p>{rating.rate} rating</p>
      <p>{price} price</p>
      
    </div>
  )
}

export{Product}