import { useState , useEffect } from "react";
import { Product } from "./Product";
import {Link} from "react-router-dom"
// import { productList } from "../utils/constant";
import {Sceleton} from "./Sceleton";
export const ProductCard = () => {
  // const [listOfproduct, setListOfproduct] = useState(productList)
  const [listOfproduct, setListOfproduct] = useState([])
  const [filterProduct,setFilterProduct] = useState([])
  const [searchInput,setSearchInput] = useState("")
  useEffect(()=>{
    fetchData()
   
  },[])

  const fetchData = async()=>{
    const allData = await fetch("https://fakestoreapi.com/products")
    // console.log("all data", allData)
    const resData = await allData.json()
    // console.log("res Data",resData);
    
    setListOfproduct(resData)
    setFilterProduct(resData)
  }

  // condition rendering
  return listOfproduct.length==0?<Sceleton/>: (
    <div>
      <div className="search-input">
      <input onChange={(e)=>{
       setSearchInput(e.target.value)
      }} type="text" value={searchInput}/>

      <button onClick={()=>{
        const filterData = listOfproduct.filter((product)=>{
          // console.log("Data")
          return(product.title.toLowerCase().includes(searchInput.toLowerCase()))
          })
          setFilterProduct(filterData)
           
        
      }}>search</button>
      </div>
     
      <button onClick={() => {
        const filterOfproduct = listOfproduct.filter((product) => product.rating.rate>=4)
        setListOfproduct(filterOfproduct)
      }} style={{ "marginTop": "15px" }}>Top rated product</button>
      <div className="product_card">
        {

          filterProduct.map((product, index) => {
            return (
             <Link key={product.id} to={`/product/${product.id}`}> <Product  product={product} /></Link>
            )

          })

        }


      </div>
    </div>


  )

}

