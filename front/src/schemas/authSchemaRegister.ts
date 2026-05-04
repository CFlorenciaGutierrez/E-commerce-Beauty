import { IRegisterProps } from '@/types'
import * as Yup from 'yup'

export const registerInitialValues: IRegisterProps = {
  email: "",
  password: "",
  name: "",
  address: "",
  phone: "",
}

export const authSchemaRegister = Yup.object({
  email: Yup.string().email("Correo electronico invalido.")
    .required("El campo email es obligatorio."),
  password: Yup.string().min(8, "La contraseña debe tener al menos 8 caracteres.")
    .required("La contaseña es obligatoria."),
  name: Yup.string().min(2, "El nombre debe tener al menos dos letras")
    .max(50, "El nombre no puede tenr mas de 50 caracteres").required("Este campo es obligatorio").matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo puede contener letras'),
  address: Yup.string().required("Este campo es obligatorio"),
  phone: Yup.string().matches(
    /^\d{10}$/,
    'El teléfono debe contener exactamente 10 números'
  ).required('Este campo es obligatorio'),
});