import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


// Redux store'unu oluşturmak ve yapılandırmak

// Tüm reducer'ları birleştirmek (combine)

// TypeScript için tipleri export etmek