"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useEffect } from 'react'


export default function CartPage() {
  const { cart, deleteProductFromCart, emptyCart, userData, isAuthLoading } = useAuth()

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  

  const total = subtotal;
  const router = useRouter()

  useEffect(() => {
    if (!isAuthLoading && !userData?.token) {
      toast.error("Debes iniciar sesión para ver tu carrito")
      router.push("/login")
    }
  }, [isAuthLoading, userData, router])


  const requestOrder = async () => {
    if (!process.env.NEXT_PUBLIC_API_URL) throw Error("Service not set")
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
      products: cart.map((prod) => prod.id)
    }, {
      headers: {
        authorization: userData?.token
      }
    })
  }

  const handleCheckout = async () => {
    try {
      if (cart.length === 0) {
        toast.error('Debes agregar productos a tu compra');
        return;
      } 
      await requestOrder()
      emptyCart()
      toast.success("Compra realizada con exito")
      router.push("/dashboard")
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  }


  return (
    <div className="min-h-screen flex flex-col">

      <main className="max-w-7xl mx-auto px-4 py-10 w-full">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold">Tu carrito</h1>
          <p className="text-sm text-gray-500 mt-2">Revisa tus productos antes de finalizar la compra</p>
        </div>

        <button className=" w-58 bg-[#FF8FA3] hover:bg-[#ff7f99] text-white py-3 rounded-xl font-semibold mb-3"
          onClick={emptyCart}
        >
          Limpiar carrito</button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <section className="md:col-span-2 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg mb-4">Tu carrito está vacío</p>
                <Link href="/" className="text-[#FF8FA3] font-semibold hover:underline">
                  Descubre nuestros productos
                </Link>
              </div>
            ) : (
              cart.map(item => (
                <article key={item.id} className="flex gap-6 p-5 bg-white rounded-2xl shadow-md border border-gray-100">
                  <div className="w-36 h-36 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      className="w-full h-full object-cover"
                      width={144}
                      height={144}
                      quality={100}
                      alt={item.name}
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <div className="text-2xl font-bold text-[#590D22]">${item.price}</div>
                        <div className="text-sm text-gray-500">En stock</div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center bg-[#fff0f2] border border-[#ffd6dd] rounded-full px-3 py-1 text-sm"
                          title="Máximo 1 unidad por producto"
                          aria-label="Cantidad: 1"
                          role="status"
                        >
                          Cant: <span className="font-semibold ml-2">1</span>
                        </div>

                        <button className="text-sm text-[#590D22] hover:underline"
                          onClick={() => {
                            deleteProductFromCart(item.id)
                          }}
                        >Eliminar</button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          <aside className="md:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 sticky top-24">
              <h4 className="text-lg font-semibold mb-4">Resumen del pedido</h4>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>

              <div className="flex justify-between items-center py-4 border-t border-gray-100 mb-4">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-[#590D22]">${total}</span>
              </div>

              <button className="w-full bg-[#FF8FA3] hover:bg-[#ff7f99] text-white py-3 rounded-xl font-semibold mb-3"
                onClick={handleCheckout}
              >
                Proceder al pago</button>

              <Link href="/" className="block text-center text-sm text-[#590D22] hover:underline">Seguir comprando</Link>
            </div>
          </aside>
        </div>
      </main>

    </div>
  )
}

