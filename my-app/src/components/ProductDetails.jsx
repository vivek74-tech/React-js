import { useState ,useEffect} from "react"
import { useParams } from "react-router-dom"
 export const ProductDetails =  ()=>{
  
// useParams used for accessing productId

    const {productId} = useParams()
  const[singleDetail,setSingleDetail] = useState(null)
 
   useEffect(()=>{
      fetchData()
    //  console.log(productId)
    },[])
  
    const fetchData = async()=>{
      const allData = await fetch(`https://fakestoreapi.com/products/${productId}`)
     
      const resData = await allData.json();

      //  console.log("all data", allData)
      // console.log("res Data",resData);
      
      setSingleDetail(resData)
    }

    if(singleDetail==null){
    return
    }
    const {image,title,rating,price,description,category} = singleDetail
    
  return(
   <div className = "product">
      <img  className = "product_img" src={image}  />
      <h1>{title}</h1>
      <p> rating {rating.rate} </p>
      <p>count {rating.count} </p>
      <p>price {price} </p>
      <p>{description}</p>
      <p>{category}</p>
      
    </div>
  )
}

