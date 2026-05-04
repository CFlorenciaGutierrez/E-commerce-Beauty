import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    name: "Base Líquida GlowFit",
    price: 45,
    description:
      "Lográ una piel radiante y uniforme con la Base Líquida GlowFit. Su fórmula liviana ofrece cobertura media, acabado natural e hidratación durante todo el día.",
    image: "https://i.pinimg.com/736x/4f/5c/9c/4f5c9c7aeb10f44d72de1f8510db3056.jpg",
    categoryId: 1,
    stock: 25,
  },
  {
    name: "Paleta de Sombras Sunset Mix",
    price: 60,
    description:
      "Inspirada en los tonos cálidos del atardecer, la Paleta Sunset Mix incluye 12 sombras altamente pigmentadas con acabados mate y shimmer para looks versátiles.",
    image: "https://i.pinimg.com/1200x/ad/29/22/ad29220d38c57c2dc66fa691762e0af8.jpg",
    categoryId: 2,
    stock: 15,
  },
  {
    name: "Labial Mate Velvet Kiss",
    price: 25,
    description:
      "El labial mate Velvet Kiss ofrece un color intenso de larga duración con una textura suave que no reseca los labios.",
    image: "https://i.pinimg.com/736x/97/ee/82/97ee821fd0dfe8468a760154fc5b4084.jpg",
    categoryId: 3,
    stock: 40,
  },
  {
    name: "Rímel Volumen Extreme Lash",
    price: 30,
    description:
      "Obtené pestañas más largas, definidas y con volumen extremo gracias a su cepillo de precisión y fórmula de larga duración.",
    image: "https://i.pinimg.com/736x/96/24/dd/9624dd5ef425edb06e38f920e87f4f7c.jpg",
    categoryId: 4,
    stock: 35,
  },
  {
    name: "Rubor Rosy Glow",
    price: 28,
    description:
      "Dale vida a tu rostro con el Rubor Rosy Glow. Su textura sedosa aporta un toque de color natural y luminoso.",
    image: "https://i.pinimg.com/736x/76/74/cd/7674cd04bcb4b9ea110b8b85e115c0e6.jpg",
    categoryId: 5,
    stock: 20,
  },
  {
    name: "Corrector UltraCover",
    price: 17,
    description:
      "El corrector UltraCover cubre imperfecciones y ojeras con una fórmula ligera que se difumina fácilmente sin marcar líneas.",
    image: "https://i.pinimg.com/736x/a5/38/ab/a538ab9281a310ac0a4fbfc397fa3455.jpg",
    categoryId: 6,
    stock: 50,
  },
    {
    name: "Esmalte Sunset Mix",
    price: 24,
    description:
      "El esmalte Sunset Mix combina tonos vibrantes inspirados en atardeceres cálidos, ofreciendo una cobertura pareja, secado rápido y un acabado brillante que dura por días.",
    image: "https://i.pinimg.com/736x/19/f1/1f/19f11f85eb777a848312501ec8d9c575.jpg",
    categoryId: 6,
    stock: 50,
  },
    {
    name: "Lentes Sunset Mix",
    price: 14,
    description:
      "Lentes de sol Sunset Mix con protección UV400, diseño liviano y moderno para un estilo cómodo y versátil todos los días.",
    image: "https://i.pinimg.com/1200x/e3/20/55/e3205506a960e1211ce35ca38255da79.jpg",
    categoryId: 6,
    stock: 50,
  },
  {
    name: "Esmalte  Rosy Glow",
    price: 20,
    description:
    "Esmaltes Rosy Glow con glitter: tonos rosa y salmón para un acabado luminoso, delicado y de larga duración.",
    image: "https://i.pinimg.com/736x/a2/ec/1e/a2ec1e616a8189537734a5c7c6e18d35.jpg",
    categoryId: 6,
    stock: 50,
  },
  {
    name: "My Serum Brings",
    price: 30,
    description:
    "Sérum Brings: fórmula ligera que hidrata, ilumina y mejora la textura de la piel desde la primera aplicación.",
    image: "https://i.pinimg.com/1200x/d3/2b/46/d32b46b053bab5ede76153cefd912d8b.jpg",
    categoryId: 6,
    stock: 50,
  },
 {
    name: "Jabon Liquido Rostro",
    price: 45,
    description:
    "Jabón líquido facial: limpia suavemente, elimina impurezas y deja la piel fresca y equilibrada para el cuidado diario.",
    image: "https://i.pinimg.com/736x/bb/fa/c8/bbfac814b5808c8f1f08510ef1bfa784.jpg",
    categoryId: 4,
    stock: 50,
  },
  {
    name: "Pure Honey",
    price: 30,
    description:
    "Crema Pure Honey: hidrata intensamente con extracto de miel pura, dejando la piel suave, nutrida y radiante durante todo el día.",
    image: "https://i.pinimg.com/1200x/d9/39/4a/d9394a71ed5c4f5d0c5e5eb302970c6c.jpg",
    categoryId: 4,
    stock: 50,
  },
  {
    name: "Crema Arboleza",
    price: 21,
    description:
    "Crema corporal de 500ml Hidratante y Reparatoria, aroma rosa Mosqueta, Libre de parabenos, vegana .",
    image: "https://i.pinimg.com/736x/d5/51/45/d55145b304ce1233d4aeb460d5b474c4.jpg",
    categoryId: 2,
    stock: 50,
  },
  {
    name: "Kit Beauty",
    price: 109,
    description:
    "Kit Beauty: una selección de esenciales de maquillaje y cuidado personal en tonos rosas, ideal para regalar o renovar tu rutina diaria con productos prácticos y súper femeninos.",
    image: "https://i.pinimg.com/1200x/f1/ea/de/f1eade479dafad0878e226f8f1611ca0.jpg",
    categoryId: 4,
    stock: 50,
  },
  {
    name: "Set Riri Skin",
    price: 250,
    description:
    "Set Riri Skin: combo completo de serums y cuidados faciales que hidratan, iluminan y revitalizan la piel, perfecto para una rutina diaria más suave, fresca y luminosa.",
    image: "https://i.pinimg.com/736x/d1/9a/ee/d19aee0ba8377424508fc7f55ea65fe9.jpg",
    categoryId: 2,
    stock: 50,
  },
  {
    name: "Set Florence",
    price: 180,
    description:
    "Set Florence: rutina completa de cuidado facial con fórmulas suaves y efectivas que hidratan, limpian y ayudan a mejorar la textura de la piel. Ideal para mantener el rostro fresco, equilibrado y luminoso todos los días.",
    image: "https://i.pinimg.com/736x/dc/b6/e5/dcb6e5b3895143c5b16bee5287a96664.jpg",
    categoryId: 2,
    stock: 50,
  }
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
