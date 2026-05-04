import { IProduct } from "@/types"
import Image from "next/image";
import AddToCartFromHome from "./AddToCartFromHome";
import Link from "next/link";

const Card: React.FC<IProduct> = ({ name, price, image, description, stock, categoryId, id }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="relative w-full h-64 bg-linear-to-b from-[#fff5f7] to-[#ffe8f0] overflow-hidden">
        <Image
          src={image}
          alt={`Imagen del producto ${name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          width={144}
          height={144}
          quality={100}
        />
      </div>

      <div className="p-6">
        <h2 className="text-lg font-bold text-[#590D22] mb-2 line-clamp-2">
          {name}
        </h2>

        <p className="text-sm text-gray-600 mb-4 line-clamp-3 min-h-15">
          {description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-[#590D22]">
            ${price.toFixed(2)}
          </span>
        </div>


        <div className="flex gap-2 mt-4">
          <Link
            href={`/product/${id}`}
            className="flex-1 bg-[#F48FB1] hover:bg-[#f0719b] text-white font-semibold py-2 rounded-md transition duration-300 ease-in-out transform hover:scale-105 text-center"
          >
            <button className="flex-1  bg-[#F48FB1]  hover:bg-[#f0719b]  text-white font-semibold py-2 rounded-md transition duration-300 ease-in-out transform hover:scale-105">
              Ver producto
            </button>
          </Link>

          <AddToCartFromHome
            product={{ name, price, image, description, stock, categoryId, id }}
          />

        </div>
      </div>
    </div>
  )
}

export default Card