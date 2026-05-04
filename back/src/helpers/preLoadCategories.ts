import { AppDataSource } from "../config/dataSource";
import { Category } from "../entities/Category";
import { CategoryRepository } from "../repositories/category.respository";

interface ICategory {
    name: string;
}

const categoriesToPreLoad: ICategory[] = [
{ name: 'Bases y Correctores' },
{ name: 'Labiales y Gloss' },
{ name: 'Sombras y Paletas' },
{ name: 'Máscaras y Delineadores' },
{ name: 'Rostro y Contornos' },
{ name: 'Cejas y Pestañas' },
{ name: 'Brochas y Aplicadores' },
{ name: 'Cuidado de la Piel' },
{ name: 'Sets y Accesorios' }

];

export const preLoadCategories = async () => {
    const categories = await CategoryRepository.find();
    if (!categories.length) await AppDataSource.createQueryBuilder().insert().into(Category).values(categoriesToPreLoad).execute();
    console.log('Categories preloaded');
}