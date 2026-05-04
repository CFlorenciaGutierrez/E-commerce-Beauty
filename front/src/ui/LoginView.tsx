'use client'

import { useAuth } from '@/context/AuthContext';
import { authSchemaLogin, loginInitialValues } from '@/schemas/authSchemaLogin';
import { login } from '@/services/authService';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

const LoginView = () => {
  const router = useRouter()
  const { setUserData } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: loginInitialValues,
    validationSchema: authSchemaLogin,
    validateOnChange: false,
    validateOnBlur: true,  
    onSubmit: async (values, { resetForm }) => {
      try {
        setIsLoading(true);
        const responseLogin = await login(values);
        setUserData(responseLogin);

        toast.success('¡Inicio de sesión exitoso!');

        resetForm();

        setTimeout(() => {
          router.push("/");
        }, 1000);

      } catch (error) {
        toast.error((error as Error).message || 'Error al iniciar sesión. Verifica tus credenciales.');

      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fff5f7] to-white py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-[#590D22] mb-2 font-poppins">
          Inicia sesión
        </h1>
        <p className="text-center text-gray-600 mb-8 text-sm">
          Accede a tu cuenta y disfruta de nuestros productos
        </p>

        <form onSubmit={formik.handleSubmit} className="space-y-5" noValidate>
          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="ejemplo@gmail.com"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
              value={formik.values.email}
              onChange={formik.handleChange}
              disabled={isLoading}
            />
            {formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Tu contraseña"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
              value={formik.values.password}
              onChange={formik.handleChange}
              disabled={isLoading}
            />
            {formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-linear-to-r from-[#FF8FA3] to-[#FFB5C5] hover:from-[#FF7A9A] hover:to-[#FFA3B8] text-white font-semibold py-3 rounded-md transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 mt-6"
          >
            {isLoading
              ? "Iniciando sesión..."
              : "Inicia sesión"}
          </button>

          <p className="text-center text-sm text-gray-600 mt-4">
            ¿No tienes cuenta?
            <a href="/register" className="text-[#FF8FA3] hover:text-[#FF7A9A] font-semibold ml-1 transition">
              Regístrate
            </a>
          </p>
        </form>
      </div>
    </div>
  )
};

export default LoginView;