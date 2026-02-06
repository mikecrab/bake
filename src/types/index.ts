export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock_level: number;
    ingredients: string[];
    allergens: string[];
    image_url: string;
}
