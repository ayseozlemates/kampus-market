import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AdetSecici({ adet, onArtir, onAzalt }) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onAzalt}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Adedi azalt"
      >
        <Text style={styles.btnText}>-</Text>
      </Pressable>

      <Text style={styles.adetText}>{adet}</Text>

      <Pressable
        onPress={onArtir}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Adedi artır"
      >
        <Text style={styles.btnText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  btn: {
    width: 34,
    height: 34,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 18,
    fontWeight: '700',
  },
  adetText: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
});