'use client'

import { useAuth } from "@/context/AuthContext"
import { IProduct } from "@/types"
import Image from "next/image";
import { useRouter } from "next/navigation"
import toast from "react-hot-toast";


const ProductsDetailView: React.FC<IProduct> = ({ id, name, image, description, stock, price, categoryId }) => {
  const router = useRouter();
  const { userData, addProductToCart, checkProduct, deleteProductFromCart } = useAuth();
  const handleAddToCart = () => {
    if (userData?.token) {
      addProductToCart({ id, name, image, description, stock, price, categoryId })

        toast.success('Producto añadido') 
        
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
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="bg-linear-to-b from-[#fff5f7] to-white rounded-2xl p-8 flex items-center justify-center shadow-lg border border-[#FFE8F0]">
          <Image
            src={image}
            alt={`Imagen del producto ${name}`}
            className="w-full h-full object-cover rounded-lg"
            width={600}
            height={600}
            quality={100}
            priority
          />
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-[#590D22] mb-4">{name}</h1>
            <p className="text-base text-gray-700 leading-relaxed">{description}</p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-4xl font-bold text-[#590D22]">${price.toFixed(2)}</div>
              <div className="text-sm text-gray-500 mt-2">En stock: <span className="font-semibold text-[#590D22]">{stock}</span> unidades</div>
            </div>
          </div>

          <div>
            <button
              onClick={checkProduct(id) ? handleRemoveFromCart : handleAddToCart}
              disabled={stock === 0}
              className={`w-full ${checkProduct(id)
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-[#CE93D8]  hover:bg-[#c35dd4]'
                } text-white py-4 px-8 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 text-lg`}
            >
              <span className="inline-flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                  <circle cx="10" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                {checkProduct(id) ? "Remover del carrito" : "Agregar al carrito"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsDetailView