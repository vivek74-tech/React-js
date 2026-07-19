import { useState } from "react";
import { Product } from "./Product";
import { productList } from "../utils/constant";
const ProductCard = () => {
  const [listOfproduct, setListOfproduct] = useState(productList)


  return (
    <div>
      <button onClick={() => {
        const filterOfproduct = listOfproduct.filter((product) => product.rating.rate>=4)
        setListOfproduct(filterOfproduct)
      }} style={{ "marginTop": "15px" }}>Top rated product</button>
      <div className="product_card">
        {

          listOfproduct.map((product, index) => {
            return (
              <Product key={product.id} product={product} />
            )

          })

        }


      </div>
    </div>


  )

}

export { ProductCard }