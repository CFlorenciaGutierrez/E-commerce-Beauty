import { IProduct } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL

export async function getAllProducts(): Promise<IProduct[]> {
  try {
    const response = await fetch(`${APIURL}/products`, {
      cache:"no-cache"
    })
    const products: IProduct[] = await response.json();
    return products
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error))
  }
}

export async function getProductByID(id: string): Promise<IProduct> {
  try {
    const response = await getAllProducts()
    const productFiltered = response.find((product) => product.id.toString() === id)
    if(!productFiltered) throw new Error("Producto no encontrado")
    return productFiltered
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error))
  }
}