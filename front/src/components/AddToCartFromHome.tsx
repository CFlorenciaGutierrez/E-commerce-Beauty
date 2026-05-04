'use client'

import React from 'react'
import toast from "react-hot-toast"
import { IProduct } from "@/types"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

interface AddToCartFromHomeProps {
  product: IProduct;
}

const AddToCartFromHome: React.FC<AddToCartFromHomeProps> = ({ product }) => {
  const { id, name, image, description, stock, price, categoryId } = product;
  const router = useRouter();
  const { userData, addProductToCart, checkProduct, deleteProductFromCart } = useAuth();


  const handleAddToCart = () => {
    if (userData?.token) {
      if (checkProduct(id)) {
        toast.error('Ya tienes este producto en el carrito');
      } else {
        addProductToCart({ id, name, image, description, stock, price, categoryId });
        toast.success('Producto añadido');
      }
    } else {
      toast.error("Inicia sesión para comprar")
      router.push("/login")
    }
  }
  const handleRemoveFromCart = () => {
    deleteProductFromCart(id)
    toast.error('Producto eliminado del carrito')
  }

  return (
    <>
      <button onClick={checkProduct(id) ? handleRemoveFromCart : handleAddToCart}
        disabled={stock === 0}
        className={`flex items-center justify-center gap-2 px-4 py-2
      ${checkProduct(id)
            ? ' bg-red-500 hover:bg-red-600'
            : ' bg-[#CE93D8] hover:bg-[#c35dd4]'
          }   text-white rounded-md shadow-md transition-all duration-300`}
      >
        {checkProduct(id) ? 'Eliminar' : 'Agregar'}
      </button>
    </>

  )
}

export default AddToCartFromHome