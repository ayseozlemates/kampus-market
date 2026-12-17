import { StyleSheet, Text, View } from 'react-native';

export default function SepetOzeti({ toplamAdet, toplamTutar }) {
  return (
    <View style={styles.box}>
      <Text style={styles.satir}>Toplam Ürün Adedi: {toplamAdet}</Text>
      <Text style={styles.tutar}>
        Toplam Tutar: {toplamTutar.toLocaleString('tr-TR')} TL
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginTop: 12,
  },
  satir: {
    fontSize: 15,
    marginBottom: 4,
  },
  tutar: {
    fontSize: 17,
    fontWeight: '700',
  },
});