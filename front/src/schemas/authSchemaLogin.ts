import { ILoginProps } from '@/types'
import * as Yup from 'yup'

export const loginInitialValues:  ILoginProps = {
  email: "",
  password: "",
};

export const authSchemaLogin = Yup.object({
    email: Yup.string().email("Correo electrónico invalido.").required("El campo email es obligatorio."),
    password: Yup.string().min(8, "La contraseña es invalida")
    .required("La contraseña es obligatoria.")

});