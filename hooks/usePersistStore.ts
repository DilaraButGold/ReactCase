import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect } from 'react';
import { login } from '../constants/slices/authSlice';
import { setProducts } from '../constants/slices/productSlice';
import { useAppDispatch, useAppSelector } from './useStore';

const AUTH_KEY = 'authState';
const PRODUCTS_KEY = 'productsState';

export const usePersistStore = () => {
    const dispatch = useAppDispatch();
    const { user, isAuthenticated } = useAppSelector(state => state.auth);
    const { products } = useAppSelector(state => state.products);

    // ✅ 1. UYGULAMA AÇILINCA: TÜM VERİLERİ YÜKLE
    useEffect(() => {
        const loadAllData = async () => {
            try {
                console.log('🚀 Uygulama başlıyor - Veriler yükleniyor...');

                const [authData, productsData] = await Promise.all([
                    AsyncStorage.getItem(AUTH_KEY),
                    AsyncStorage.getItem(PRODUCTS_KEY)
                ]);

                console.log('📥 Yükleme sonuçları:', {
                    auth: !!authData,
                    products: !!productsData,
                    productsLength: productsData ? JSON.parse(productsData).products?.length : 0
                });

                // Auth yükle
                if (authData) {
                    const authState = JSON.parse(authData);
                    if (authState.isAuthenticated && authState.user) {
                        dispatch(login(authState.user));
                        console.log('✅ Auth yüklendi:', authState.user.email);
                    }
                }

                // Products yükle
                if (productsData) {
                    const productsState = JSON.parse(productsData);
                    if (productsState.products && productsState.products.length > 0) {
                        dispatch(setProducts(productsState.products));
                        console.log('✅ Products yüklendi:', productsState.products.length, 'ürün');
                    } else {
                        console.log('ℹ️ Products boş array');
                    }
                } else {
                    console.log('❌ Products data bulunamadı!');
                }

            } catch (error) {
                console.log('❌ Veri yükleme hatası:', error);
            }
        };

        loadAllData();
    }, [dispatch]);

    // ✅ 2. PRODUCTS DEĞİŞİNCE: HEMEN KAYDET
    const saveProducts = useCallback(async () => {
        try {
            console.log('💾 Products kaydediliyor...', products.length, 'ürün');

            const productsState = { products };
            await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(productsState));

            // Hemen kontrol et
            const check = await AsyncStorage.getItem(PRODUCTS_KEY);
            const parsed = check ? JSON.parse(check) : null;
            console.log('🔍 Kayıt kontrolü - Ürün sayısı:', parsed?.products?.length || 0);

        } catch (error) {
            console.log('❌ Products kaydetme hatası:', error);
        }
    }, [products]);

    // ✅ 3. AUTH DEĞİŞİNCE: HEMEN KAYDET
    const saveAuth = useCallback(async () => {
        try {
            const authState = { user, isAuthenticated };
            await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authState));
            console.log('🔐 Auth kaydedildi');
        } catch (error) {
            console.log('❌ Auth kaydetme hatası:', error);
        }
    }, [user, isAuthenticated]);

    // ✅ PRODUCTS DEĞİŞİNCE OTOMATİK KAYDET
    useEffect(() => {
        if (products.length > 0) {
            saveProducts();
        }
    }, [products, saveProducts]);

    // ✅ AUTH DEĞİŞİNCE OTOMATİK KAYDET
    useEffect(() => {
        if (user || isAuthenticated !== undefined) {
            saveAuth();
        }
    }, [user, isAuthenticated, saveAuth]);

    const clearPersistedData = async () => {
        try {
            await AsyncStorage.multiRemove([AUTH_KEY, PRODUCTS_KEY]);
            console.log('🧹 Tüm veriler temizlendi');
        } catch (error) {
            console.log('❌ Temizleme hatası:', error);
        }
    };

    return { clearPersistedData };
};


//Redux state'ini AsyncStorage'da kalıcı olarak saklamak

//Uygulama kapandığında bile verileri korumak

//Otomatik senkronizasyon sağlamak

//Kullanıcı çıkış yaptığında verileri temizlemek