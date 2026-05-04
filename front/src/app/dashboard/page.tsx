'use client'

import { useAuth } from "@/context/AuthContext"
import { IOrder } from "@/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const DashboardPage = () => {
  const { userData, isAuthLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<IOrder[]>([])

  useEffect(() => {
    if (!isAuthLoading && !userData?.token) {
      toast.error('Debes iniciar sesión para ver tus productos')
      router.push("/login");
    }
  }, [userData, router, isAuthLoading]);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_API_URL) throw Error("Service not set")
    if (!userData?.token) return
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/orders`, {
      headers: {
        authorization: userData?.token
      }
    })
      .then((res) => {
        setOrders(res.data)
      })
  }, [userData?.token])

  if (!userData) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <p className="text-gray-500 text-lg">
          No hay datos de usuario disponibles
        </p>
      </div>
    );
  }

  const { user } = userData;

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-[#fff5f7] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#590D22] mb-2 font-poppins">
            Perfil
          </h1>
          <p className="text-gray-600">Bienvenida, {user.name || 'usuaria'}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#FFCCD5]">
              <h2 className="text-2xl font-bold text-[#590D22] mb-6 font-poppins">
                Mis Datos
              </h2>
              <div className="space-y-5">
                <div className="pb-4 border-b border-[#FFCCD5]">
                  <label className="text-sm font-semibold text-[#800F2F]">Nombre</label>
                  <p className="text-lg text-[#590D22] mt-1">{user?.name}</p>
                </div>

                <div className="pb-4 border-b border-[#FFCCD5]">
                  <label className="text-sm font-semibold text-[#800F2F]">Email</label>
                  <p className="text-lg text-[#590D22] mt-1">{user?.email}</p>
                </div>

                <div className="pb-4 border-b border-[#FFCCD5]">
                  <label className="text-sm font-semibold text-[#800F2F]">Teléfono</label>
                  <p className="text-lg text-[#590D22] mt-1">{user.phone || 'No registrado'}</p>
                </div>

                <div className="pb-4">
                  <label className="text-sm font-semibold text-[#800F2F]">Dirección</label>
                  <p className="text-lg text-[#590D22] mt-1">{user?.address || 'No registrada'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#FFCCD5]">
              <h2 className="text-2xl font-bold text-[#590D22] mb-6 font-poppins">
                Mis Órdenes
              </h2>

              {orders && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-linear-to-r from-[#FFF0F3] to-[#FFCCD5] rounded-xl p-6 border border-[#FFB3C1] hover:shadow-md transition"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <label className="text-sm font-semibold text-[#800F2F]">Número de Orden</label>
                          <p className="text-lg text-[#590D22] font-semibold mt-1">#{order.id || 'N/A'}</p>
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-[#800F2F]">Fecha</label>
                          <p className="text-lg text-[#590D22] mt-1">
                            {order.date ? new Date(order.date).toLocaleDateString('es-AR') : 'N/A'}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-[#800F2F]">Total</label>
                          <p className="text-lg text-[#590D22] font-semibold mt-1">
                            ${order.products.reduce((prev, current) => {
                              return prev + current.price
                            }, 0)}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-[#800F2F]">Estado</label>
                          <span className={`inline-block mt-1 px-3 py-1 text-white text-sm font-semibold rounded-full ${order.status === 'Entregado'
                            ? 'bg-green-500'
                            : order.status === 'En camino'
                              ? 'bg-[#FF8FA3]'
                              : 'bg-[#A4133C]'
                            }`}>
                            {order.status || 'Pendiente'}
                          </span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="text-xs font-semibold text-[#800F2F] block mb-2">Productos:</label>
                        <div className="flex flex-wrap gap-2">
                          {order.products.map((product) => (
                            <span key={product.id} className="bg-white text-[#590D22] text-xs font-medium px-3 py-1 rounded-md border border-[#FFB3C1]">
                              {product.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-[#FFF0F3] rounded-xl border-2 border-dashed border-[#FFCCD5]">
                  <svg
                    className="w-16 h-16 text-[#FFB3C1] mx-auto mb-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                  <p className="text-[#590D22] font-semibold mb-2">Sin órdenes realizadas</p>
                  <p className="text-gray-600 text-sm">Comienza a comprar y tus órdenes aparecerán aquí</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="bg-white rounded-xl shadow-md p-6 border border-[#FFCCD5] text-center">
            <div className="text-3xl font-bold text-[#FF8FA3] mb-2">
              {orders.length || 0}
            </div>
            <p className="text-sm font-medium text-gray-600">Órdenes Totales</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-[#FFCCD5] text-center">
            <div className="text-3xl font-bold text-[#A4133C] mb-2">
              ${orders.reduce((totalPurchased, order) => {
                const thisOrderTotal = order.products.reduce((prev, current) => {
                  return prev + current.price
                }, 0)
                return totalPurchased + thisOrderTotal
              }, 0).toFixed(2)}
            </div>
            <p className="text-sm font-medium text-gray-600">Gastado</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-[#FFCCD5] text-center">
            <div className="text-3xl font-bold text-[#C9184A] mb-2">
              {orders.filter((o: any) => o.status === 'Entregado').length || 0}
            </div>
            <p className="text-sm font-medium text-gray-600">Entregadas</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-[#FFCCD5] text-center">
            <div className="text-3xl font-bold text-[#FF758F] mb-2">
              {orders.filter((o: any) => o.status === 'En camino').length || 0}
            </div>
            <p className="text-sm font-medium text-gray-600">En Camino</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage