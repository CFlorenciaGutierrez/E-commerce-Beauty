import Card from "./Card"
import { getAllProducts } from "@/services/productService";

async function CardList() {
  const productsToPreLoad = await getAllProducts();

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-[#fff5f7] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {
            productsToPreLoad.map((product) => (
              <Card  key={product.id} {...product} />
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default CardList