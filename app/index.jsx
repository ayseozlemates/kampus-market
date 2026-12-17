import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';
import { URUNLER } from '../data/urunler';

export default function Index() {
  const [arama, setArama] = useState('');
  const { sepet, sepeteEkle } = useSepet();

  const toplamAdet = sepet.reduce((toplam, s) => toplam + s.adet, 0);
  const toplamTutar = sepet.reduce((toplam, s) => toplam + s.fiyat * s.adet, 0);

  const filtrelenmisUrunler = useMemo(() => {
    const q = arama.trim().toLowerCase();
    if (!q) return URUNLER;
    return URUNLER.filter((u) => u.ad.toLowerCase().includes(q));
  }, [arama]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <View style={styles.aramaBolumu}>
        <TextInput
          value={arama}
          onChangeText={setArama}
          placeholder="Ürün adına göre ara..."
          style={styles.input}
        />
      </View>

      <FlatList
        data={filtrelenmisUrunler}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <UrunKarti
            urun={item}
            onDetay={() => router.push({ pathname: '/urun/[id]', params: { id: item.id } })}
            onSepeteEkle={() => sepeteEkle(item, 1)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.bosMesaj}>Aramanıza uygun ürün bulunamadı</Text>
        }
      />

      <Pressable
        onPress={() => router.push('/sepet')}
        style={styles.altSepetBar}
        accessibilityRole="button"
        accessibilityLabel={`Sepete git, ${toplamAdet} ürün, toplam ${toplamTutar} TL`}
      >
        <View>
          <Text style={styles.sepetBaslik}>Sepetim ({toplamAdet} ürün)</Text>
          <Text style={styles.sepetTutar}>Toplam: {toplamTutar.toLocaleString('tr-TR')} TL</Text>
        </View>
        <Text style={styles.sepetGit}>Sepete Git →</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  aramaBolumu: {
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fafafa',
  },
  liste: {
    padding: 12,
    paddingBottom: 20,
  },
  bosMesaj: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 15,
    color: '#666',
  },
  altSepetBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e6091',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  sepetBaslik: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  sepetTutar: {
    color: '#e0f2fe',
    fontSize: 13,
    marginTop: 2,
  },
  sepetGit: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});