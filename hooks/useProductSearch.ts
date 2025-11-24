import { useMemo } from 'react';
import { setSearchQuery } from '../constants/slices/productSlice';
import { useAppDispatch, useAppSelector } from './useStore';

export const useProductSearch = () => {
    const { products, searchQuery } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();

    const filteredProducts = useMemo(() =>
        products.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase())
        ), [products, searchQuery]
    );

    const handleSearch = (text: string) => {
        dispatch(setSearchQuery(text));
    };

    const clearSearch = () => {
        dispatch(setSearchQuery(''));
    };

    return {
        products: filteredProducts,
        searchQuery,
        handleSearch,
        clearSearch,
        totalProducts: products.length,
        filteredCount: filteredProducts.length
    };
};