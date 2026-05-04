import { getProductByID } from '@/services/productService'
import { IProductDetail } from '@/types/propTypes'
import ProductsDetailView from '@/ui/ProductsDetailView'
import React from 'react'

const DetailPage: React.FC<IProductDetail>  = async ({ params }) => {
  const {productID} = await params
  const productDetail = await getProductByID(productID)
  return (
    <div>
      <ProductsDetailView {...productDetail}/>
    </div>
  )
}

export default DetailPage