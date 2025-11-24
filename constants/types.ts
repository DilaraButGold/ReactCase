export interface User {           // bu kısım kullanıcı modeli için
    email: string;
    password: string;
}

export interface Product {
    id: string;              // bu kısım ürün modeli için 
    name: string;
    category: string;
    price: number;
    stock: number;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;  // kullanıcının giriş yapıp yapmadığını belirtir
}

export interface ProductState {
    products: Product[];
    searchQuery: string;     // ürün arama sorgusu için
}