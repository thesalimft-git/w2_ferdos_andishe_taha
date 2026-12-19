export interface ProfileType {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    mobile: string;
}

export interface RestaurantType {
    id: number;
    name: string;
    label: string;
    phone: string;
    address: string;
    logo: string;
    rank: number;
    is_active: boolean;
    created_date: string;
    updated_date: string;
}

export interface CategoryType {
    id: number;
    name: string;
    label: string;
    image: string|null;
    is_active: boolean;
    product: ProductType[]; 
}

export interface ProductType {
    id: number;
    name: string;
    label: string;          
    image: string|null;
    price: number;
    rank: number;
    is_active: boolean;        
}

export interface RestaurantMenuType {
    restaurant:  RestaurantType;
    categories: CategoryType[];  
}



export interface ProfileType {
    first_name: string;
    last_name: string;
}