import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function UrunKarti({ urun, onDetay, onSepeteEkle }) {
  const stoktaVar = urun.stok > 0;

  return (
    <View style={styles.card}>
      <Pressable onPress={onDetay} style={styles.detayAlan} accessibilityRole="button">
        <Image source={urun.gorsel} style={styles.gorsel} resizeMode="cover" />
        <View style={styles.bilgiAlan}>
          <Text style={styles.ad}>{urun.ad}</Text>
          <Text style={styles.fiyat}>{urun.fiyat.toLocaleString('tr-TR')} TL</Text>
          <Text style={[styles.stok, !stoktaVar && styles.stokTukendi]}>
            {stoktaVar ? `Stokta: ${urun.stok} adet` : 'Stokta yok'}
          </Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onSepeteEkle}
        disabled={!stoktaVar}
        style={[styles.buton, !stoktaVar && styles.butonPasif]}
        accessibilityRole="button"
        accessibilityLabel={`${urun.ad} ürününü sepete ekle`}
      >
        <Text style={styles.butonMetin}>{stoktaVar ? 'Sepete Ekle' : 'Tükendi'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  detayAlan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  gorsel: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#f3f3f3',
  },
  bilgiAlan: {
    flex: 1,
  },
  ad: {
    fontSize: 16,
    fontWeight: '600',
  },
  fiyat: {
    fontSize: 15,
    marginTop: 4,
  },
  stok: {
    fontSize: 13,
    color: '#2e7d32',
    marginTop: 4,
  },
  stokTukendi: {
    color: '#c62828',
  },
  buton: {
    marginTop: 10,
    backgroundColor: '#1e6091',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  butonPasif: {
    backgroundColor: '#b0b0b0',
  },
  butonMetin: {
    color: '#fff',
    fontWeight: '600',
  },
});