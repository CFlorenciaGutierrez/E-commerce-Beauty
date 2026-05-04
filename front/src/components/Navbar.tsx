'use client'

import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const { userData, handleLogout, cart } = useAuth();
  const cartItems = cart?.length || 0;

  return (
    <header className="w-full">
      <div className="w-full bg-[#FF8FA3] text-black text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-4">
          <span>¡BIENVENIDA!</span>

          <div className="flex gap-4 items-center">
            {userData?.token ? (
              <>
                <button onClick={handleLogout} className='hover:underline cursor-pointer'>
                  Cerrar sesión
                </button>

                <Link href="/dashboard"
                  className="hover:underline cursor-pointer"
                >
                  <div className=" flex ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25c0-3.728 3.022-6.75 6.75-6.75s6.75 3.022 6.75 6.75"
                      />
                    </svg>
                    <span>Mi perfil</span>
                  </div>
                </Link>
                <Link href="/notifications"> 
                <span>Notificaciónes</span>
                </Link>
              </>
            ) : (
              <>
                <Link href="/register" className="hover:underline cursor-pointer">
                  REGISTRATE
                </Link>
                <Link href="/login" className="hover:underline cursor-pointer">
                  INGRESA
                </Link>
              </>
            )}

          </div>
        </div>
      </div>

      <div className="w-full bg-white border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/favicon.ico"
              alt="Logo"
              width={44}
              height={44}
              className="rounded cursor-pointer transition-transform group-hover:scale-105"
            />
            <span
              className="text-2xl font-poppins font-semibold text-[#FF8FA3] group-hover:text-[#590D22] transition-colors select-none tracking-wide"
              style={{letterSpacing: '0.03em'}}
            >
              Flower
            </span>
          </Link>

          <nav>
            <ul className="flex gap-6">
              <li>
                <Link href="/" className="text-black hover:text-[#ffa7a7] font-semibold text-xl transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-black hover:text-[#ffa7a7] font-semibold text-xl transition-colors">
                  Tus compras
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="/cart" className="relative">
            <svg
              className="w-8 h-8 text-[#590D22] hover:text-[#800F2F] cursor-pointer transition-colors"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 7H6.2M9 20a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"
              />
            </svg>

            {cartItems > 0 && (
              <div className="absolute -top-3 -right-3 bg-[#FF8FA3] text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs border-2 border-white shadow-md">
                {cartItems}
              </div>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar