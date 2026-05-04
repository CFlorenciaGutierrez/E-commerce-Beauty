'use client'
import { IProduct, IUserSession } from "@/types";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export interface IAuthContextProps {
  userData: IUserSession | null;
  setUserData: (values: IUserSession | null) => void;
  handleLogout: () => void;
  cart: IProduct[]
  checkProduct: (productId: number) => boolean;
  addProductToCart: (product: IProduct) => void;
  deleteProductFromCart: (productId: number) => void;
  emptyCart: () => void;
  isAuthLoading: boolean;
}

export const AuthContext = createContext<IAuthContextProps>({
  userData: null,
  setUserData: () => { },
  handleLogout: () => { },
  cart: [],
  checkProduct: () => false,
  addProductToCart: () => { },
  deleteProductFromCart: () => { },
  emptyCart: () => { },
  isAuthLoading: true
});

export interface IAuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [userData, setUserData] = useState<IUserSession | null>(null)
  const [cart, setCart] = useState<IProduct[]>([])
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true)
  const router = useRouter()

  useEffect(() => {
    setIsAuthLoading(true)
    try {
      const storedUserData = localStorage.getItem("userSession")
      
      if (storedUserData) {
        const parsedUser = JSON.parse(storedUserData)
        setUserData(parsedUser)

        if (parsedUser?.user?.id) {
          const userCartKey = `cart_${parsedUser.user.id}`
          const storedCart = localStorage.getItem(userCartKey)
          
          if (storedCart) {
            try {
              setCart(JSON.parse(storedCart))
            } catch {
              setCart([])
            }
          }
        }
      }
    } catch (error) {
      console.error("Error al cargar datos:", error)
      localStorage.removeItem("userSession")
    } finally {
      setIsAuthLoading(false)
    }
  }, [])

  useEffect(() => {
    if (userData?.user?.id) {
      const userCartKey = `cart_${userData.user.id}`
      const storedCart = localStorage.getItem(userCartKey)
      
      if (storedCart) {
        try {
          setCart(JSON.parse(storedCart))
        } catch {
          setCart([])
        }
      }
    } else {
      setCart([])
    }
  }, [userData?.user?.id])

  useEffect(() => {
    if (userData) {
      localStorage.setItem("userSession", JSON.stringify({
        token: userData.token,
        user: userData.user
      }))
    }
  }, [userData])

  const checkProduct = (productId: number) => {
    return cart.some((prod) => prod.id == productId)
  }

    const addProductToCart = (product: IProduct) => {
    if (!userData?.user?.id) {
      toast.error('Debes iniciar sesión para agregar productos al carrito')
      router.push("/login")
      return
    }
    if (!checkProduct(product.id)) {
      const newCart = [...cart, product]
      setCart(newCart)

      const userCartKey = `cart_${userData.user.id}`
      localStorage.setItem(userCartKey, JSON.stringify(newCart))  
      
  }
}

  const deleteProductFromCart = (productId: number) => {
    if (!userData?.user?.id) return

    const newCart = cart.filter((prod) => prod.id !== productId)
    setCart(newCart)

    const userCartKey = `cart_${userData.user.id}`
    localStorage.setItem(userCartKey, JSON.stringify(newCart))
  }

  const emptyCart = () => {
if (!userData?.user?.id) return

    setCart([]);

    const userCartKey = `cart_${userData.user.id}`
    localStorage.removeItem(userCartKey)
  }

  const handleLogout = () => {
    localStorage.removeItem("userSession")
    setUserData(null)
    setCart([])
    toast.success('Te has deslogueado')
    router.push("/")
  }

  return (
    <AuthContext.Provider value={{
      userData,
      setUserData,
      handleLogout,
      checkProduct,
      emptyCart,
      addProductToCart,
      deleteProductFromCart,
      cart,
      isAuthLoading
    }}>{children}</AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);

