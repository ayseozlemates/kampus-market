import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import AdetSecici from '../../components/AdetSecici';
import { useSepet } from '../../context/SepetContext';
import { URUNLER } from '../../data/urunler';

export default function UrunDetay() {
  const { id } = useLocalSearchParams();
  const { sepet, sepeteEkle } = useSepet();

  const urun = URUNLER.find((item) => item.id === String(id));
  const [secilenAdet, setSecilenAdet] = useState(1);
  const [durumMesaji, setDurumMesaji] = useState('');

  useEffect(() => {
    setSecilenAdet(1);
    setDurumMesaji('');
  }, [id]);

  if (!urun) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        <View style={styles.icerik}>
          <Text style={styles.hata}>Ürün bulunamadı.</Text>
          <Pressable onPress={() => router.back()} style={styles.ikincilBtn}>
            <Text style={styles.ikincilBtnText}>Geri Dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const sepettekiAdet = sepet.find((s) => s.id === urun.id)?.adet ?? 0;
  const stoktaVar = urun.stok > 0;

  function handleArtir() {
    setDurumMesaji('');
    setSecilenAdet((prev) => {
      if (prev >= urun.stok) {
        setDurumMesaji(`En fazla ${urun.stok} adet seçebilirsiniz.`);
        return prev;
      }
      return prev + 1;
    });
  }

  function handleAzalt() {
    setDurumMesaji('');
    setSecilenAdet((prev) => (prev > 1 ? prev - 1 : 1));
  }

  function handleSepeteEkle() {
    if (!stoktaVar) {
      setDurumMesaji('Bu ürün stokta bulunmuyor.');
      return;
    }
    if (sepettekiAdet >= urun.stok) {
      setDurumMesaji(`Sepetteki adet stok sınırına (${urun.stok}) ulaştı.`);
      return;
    }
    sepeteEkle(urun, secilenAdet);
    setDurumMesaji(`${secilenAdet} adet ${urun.ad} sepete eklendi.`);
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.icerik}>
        <Image source={urun.gorsel} style={styles.gorsel} resizeMode="cover" />
        <Text style={styles.ad}>{urun.ad}</Text>
        <Text style={styles.fiyat}>{urun.fiyat.toLocaleString('tr-TR')} TL</Text>
        <Text style={styles.stok}>
          Stok: {urun.stok} adet (Sepette: {sepettekiAdet})
        </Text>
        <Text style={styles.aciklama}>{urun.aciklama}</Text>

        {stoktaVar && (
          <View style={styles.seciciSatir}>
            <Text style={styles.etiket}>Adet:</Text>
            <AdetSecici adet={secilenAdet} onArtir={handleArtir} onAzalt={handleAzalt} />
          </View>
        )}

        <Pressable
          onPress={handleSepeteEkle}
          disabled={!stoktaVar}
          style={[styles.ekleBtn, !stoktaVar && styles.pasifBtn]}
          accessibilityRole="button"
        >
          <Text style={styles.ekleBtnText}>
            {stoktaVar ? 'Sepete Ekle' : 'Stokta Yok (Eklenemez)'}
          </Text>
        </Pressable>

        {durumMesaji ? <Text style={styles.durum}>{durumMesaji}</Text> : null}

        <Pressable onPress={() => router.push('/sepet')} style={styles.ikincilBtn}>
          <Text style={styles.ikincilBtnText}>Sepete Git</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  icerik: {
    padding: 16,
    paddingTop: 20,
    gap: 10,
  },
  gorsel: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    backgroundColor: '#f3f3f3',
  },
  ad: {
    fontSize: 22,
    fontWeight: '700',
  },
  fiyat: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e6091',
  },
  stok: {
    fontSize: 14,
    color: '#444',
  },
  aciklama: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
  seciciSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  etiket: {
    fontSize: 16,
    fontWeight: '600',
  },
  ekleBtn: {
    marginTop: 8,
    backgroundColor: '#1e6091',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  pasifBtn: {
    backgroundColor: '#b0b0b0',
  },
  ekleBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  durum: {
    fontSize: 14,
    color: '#0f5132',
    marginTop: 4,
  },
  hata: {
    fontSize: 16,
    color: '#c62828',
  },
  ikincilBtn: {
    marginTop: 6,
    paddingVertical: 11,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1e6091',
    alignItems: 'center',
  },
  ikincilBtnText: {
    color: '#1e6091',
    fontWeight: '600',
  },
});