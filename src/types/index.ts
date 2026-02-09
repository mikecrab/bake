export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock_level: number;
    ingredients: string[];
    allergens: string[];
    image_url: string;
    stripe_product_id?: string;
}

export interface Campaign {
    id: string;
    name: string;
    status: 'draft' | 'open' | 'fulfilling' | 'closed';
    launch_date: string;
}

export interface CampaignProduct {
    id: string;
    campaign_id: string;
    product_id: string;
    stock_level: number;
    product: Product;
}
