import { Stack, useRouter, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '../constants/store';
import { usePersistStore } from '../hooks/usePersistStore';
import { useAppSelector } from '../hooks/useStore';

function LayoutContent() {
  console.log('🏗️ LayoutContent başlatılıyor...');

  usePersistStore();

  const { isAuthenticated } = useAppSelector(state => state.auth);
  const { products } = useAppSelector(state => state.products);
  const router = useRouter();
  const segments = useSegments();

  console.log('📊 Layout durumu:', {
    isAuthenticated,                         // kullanıcı giriş durumu
    productsCount: products.length,
    currentRoute: segments.join('/')
  });

  // Auto-login
  useEffect(() => {
    if (isAuthenticated) {
      const currentRoute = segments.join('/');
      if (currentRoute === '' || currentRoute === 'index') {
        console.log('🔄 Auto-login: Home\'a yönlendiriliyor...');
        router.replace('/home' as any);
      }
    }
  }, [isAuthenticated, segments]);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Login', headerShown: false }} />
      <Stack.Screen name="home" options={{ title: 'Ürün Listesi', headerBackTitle: 'Çıkış' }} />
      <Stack.Screen name="product-detail" options={{ title: 'Ürün Detayı' }} />
      <Stack.Screen name="product-new" options={{ title: 'Yeni Ürün' }} />
      <Stack.Screen name="product-edit" options={{ title: 'Ürün Düzenle' }} />
    </Stack>
  );
}

export default function RootLayout() {
  console.log('🚀 RootLayout başlatıldı');
  return (
    <Provider store={store}>
      <LayoutContent />
    </Provider>
  );
} 


//RootLayout çalışır
   
//  LayoutContent çalışır
     
//  usePersistStore çalışır → AsyncStorage'dan veriler yüklenir
   
//  Redux store dolar (auth + products state)
   
//  Auto-login kontrol edilir
   
// Gerekirse home'a yönlendirilir
   