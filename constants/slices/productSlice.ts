import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductState } from '../types';

const initialState: ProductState = {
    products: [],
    searchQuery: '',
};

export const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            console.log('🛒 REDUX - Ürün ekleniyor:', action.payload.name);
            state.products.push(action.payload);
            console.log('📊 Yeni ürün sayısı:', state.products.length);
        },
        updateProduct: (state, action: PayloadAction<Product>) => {
            const index = state.products.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.products[index] = action.payload;
            }
        },
        deleteProduct: (state, action: PayloadAction<string>) => {
            state.products = state.products.filter(p => p.id !== action.payload);
        },
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },
        setProducts: (state, action: PayloadAction<Product[]>) => {
            console.log('🔄 REDUX - Products set ediliyor:', action.payload.length, 'ürün');
            state.products = action.payload;
        },
    },
});

export const {
    addProduct,
    updateProduct,
    deleteProduct,
    setSearchQuery,
    setProducts
} = productSlice.actions;
export default productSlice.reducer;

// Ürün listesini merkezi olarak yönetmek

//Ürün arama işlevselliği sağlamak

//CRUD (Create, Read, Update, Delete) operasyonlarını yönetmek