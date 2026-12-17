import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AdetSecici from '../components/AdetSecici';
import SepetOzeti from '../components/SepetOzeti';
import { useSepet } from '../context/SepetContext';

export default function Sepet() {
  const { sepet, adetArtir, adetAzalt, urunKaldir, sepetiBosalt } = useSepet();

  const toplamAdet = sepet.reduce((toplam, s) => toplam + s.adet, 0);
  const toplamTutar = sepet.reduce((toplam, s) => toplam + s.fiyat * s.adet, 0);

  if (sepet.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        <View style={styles.bosAlani}>
          <Text style={styles.bosMetin}>Sepetiniz şu anda boş.</Text>
          <Pressable onPress={() => router.push('/')} style={styles.anaBtn}>
            <Text style={styles.anaBtnText}>Ürünlere Dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <FlatList
        data={sepet}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <View style={styles.satirKart}>
            <Text style={styles.ad}>{item.ad}</Text>
            <Text style={styles.detay}>
              Birim Fiyat: {item.fiyat.toLocaleString('tr-TR')} TL | Satır Toplamı:{' '}
              {(item.fiyat * item.adet).toLocaleString('tr-TR')} TL
            </Text>

            <View style={styles.altSatir}>
              <AdetSecici
                adet={item.adet}
                onArtir={() => adetArtir(item.id)}
                onAzalt={() => adetAzalt(item.id)}
              />
              <Pressable
                onPress={() => urunKaldir(item.id)}
                style={styles.kaldirBtn}
                accessibilityRole="button"
                accessibilityLabel={`${item.ad} ürününü sepetten kaldır`}
              >
                <Text style={styles.kaldirText}>Kaldır</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View>
            <SepetOzeti toplamAdet={toplamAdet} toplamTutar={toplamTutar} />
            <Pressable onPress={sepetiBosalt} style={styles.bosaltBtn}>
              <Text style={styles.bosaltText}>Sepeti Boşalt</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  liste: {
    padding: 12,
    paddingTop: 16,
  },
  satirKart: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  ad: {
    fontSize: 16,
    fontWeight: '700',
  },
  detay: {
    fontSize: 14,
    color: '#475569',
  },
  altSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  kaldirBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
    backgroundColor: '#fee2e2',
  },
  kaldirText: {
    color: '#b91c1c',
    fontWeight: '600',
  },
  bosaltBtn: {
    marginTop: 10,
    paddingVertical: 11,
    borderRadius: 8,
    backgroundColor: '#dc2626',
    alignItems: 'center',
  },
  bosaltText: {
    color: '#fff',
    fontWeight: '700',
  },
  bosAlani: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 14,
  },
  bosMetin: {
    fontSize: 16,
    color: '#475569',
  },
  anaBtn: {
    backgroundColor: '#1e6091',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 8,
  },
  anaBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});