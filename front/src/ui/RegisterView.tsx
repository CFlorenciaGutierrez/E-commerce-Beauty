'use client'
import { authSchemaRegister, registerInitialValues } from '@/schemas/authSchemaRegister';
import { register } from '@/services/authService';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';


const RegisterView = () => {
  const router = useRouter();

  const formik = useFormik({
    initialValues: registerInitialValues,
    validationSchema: authSchemaRegister,
    validateOnChange: true,
    validateOnBlur: true,  
    onSubmit: async (values, { resetForm }) => {
      try {
      await register(values);
      resetForm();

      toast.success('Usuario registrado con éxito');

      router.push("/login");
    } catch (error) {
        toast.error((error as Error).message || 'Error al registrarse sesión. Intenta nuevamente.');
    }
  },
});

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fff5f7] to-white py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-[#590D22] mb-2 font-poppins">
          Crear cuenta
        </h1>
        <p className="text-center text-gray-600 mb-8 text-sm">
          Únete a nosotras y descubre nuestros productos
        </p>


        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Nombre completo
            </label>
            <input
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              id="name"
              type="text"
              name="name"
              placeholder="Nombre Apellido"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Email
            </label>
            <input
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              id="email"
              type="text"
              name="email"
              placeholder="ejemplo@gmail.com"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Contraseña
            </label>
            <input
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              id="password"
              type="password"
              name="password"
              placeholder="Mínimo 8 caracteres"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Dirección
            </label>
            <input
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              id="address"
              type="text"
              name="address"
              placeholder="Calle número, ciudad"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
            />
            {formik.touched.address && formik.errors.address && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.address}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className='text-sm font-semibold text-[#590D22] mb-2'>
              Celular
            </label>
            <input
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              id="phone"
              type="text"
              name="phone"
              placeholder="1567865623"
              className="px-4 py-2 border border-[#FFD1DC] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF8FA3] focus:border-transparent transition"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-r from-[#FF8FA3] to-[#FFB5C5] hover:from-[#FF7A9A] hover:to-[#FFA3B8] text-white font-semibold py-3 rounded-md transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 mt-6"
          >
            Crear cuenta
          </button>

          <p className="text-center text-sm text-gray-600 mt-4">
            ¿Ya tienes cuenta?
            <a href="/login" className="text-[#FF8FA3] hover:text-[#FF7A9A] font-semibold ml-1 transition">
              Inicia sesión
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default RegisterView