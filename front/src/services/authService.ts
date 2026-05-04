import { ILoginProps, IRegisterProps } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL

export async function register(userData: IRegisterProps){
  try {
    const response = await fetch(`${APIURL}/users/register`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(userData)
    })
    const parsedResponse = await response.json()
    if(!response.ok) {
      throw new Error(parsedResponse.message) || "Error al registrar usuario"
    }
    return parsedResponse
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error))
  }
}

export async function login(userData: ILoginProps){
  try {
    const response = await fetch(`${APIURL}/users/login`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(userData)
    })
    const parsedResponse = await response.json()
    if (!response.ok) {
      throw new Error("Verifica tu mail y contraseña")
    }

    if(!parsedResponse.token) {
      throw new Error(parsedResponse.message)
    }
    return parsedResponse
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error))
  }
}

