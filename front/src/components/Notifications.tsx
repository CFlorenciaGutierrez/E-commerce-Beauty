'use client'
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

const Notifications = () => {
const { userData, isAuthLoading } = useAuth();
const router = useRouter();

useEffect(() => {
    if (!isAuthLoading && !userData?.token) {
      toast.error('Debes iniciar sesión para ver tus productos')
      router.push("/login");
    }
  }, [userData, router, isAuthLoading]);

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
<>
  Hola {user.name}
</>
)
}

export default Notifications;