import { createContext, useContext, useState } from 'react';

const SepetContext = createContext(null);

export function SepetProvider({ children }) {
  const [sepet, setSepet] = useState([]);

  function sepeteEkle(urun, adet = 1) {
    const eklenecekAdet = Number(adet);
    if (!urun || urun.stok <= 0 || !Number.isInteger(eklenecekAdet) || eklenecekAdet <= 0) {
      return;
    }

    setSepet((onceki) => {
      const mevcutIndex = onceki.findIndex((satir) => satir.id === urun.id);

      if (mevcutIndex > -1) {
        return onceki.map((satir, idx) => {
          if (idx !== mevcutIndex) return satir;
          const yeniAdet = Math.min(urun.stok, satir.adet + eklenecekAdet);
          return { ...satir, adet: yeniAdet };
        });
      }

      const baslangicAdet = Math.min(urun.stok, eklenecekAdet);
      return [
        ...onceki,
        {
          id: urun.id,
          ad: urun.ad,
          fiyat: urun.fiyat,
          stok: urun.stok,
          adet: baslangicAdet,
        },
      ];
    });
  }

  function adetArtir(id) {
    setSepet((onceki) =>
      onceki.map((satir) => {
        if (satir.id !== id) return satir;
        if (satir.adet >= satir.stok) return satir;
        return { ...satir, adet: satir.adet + 1 };
      })
    );
  }

  function adetAzalt(id) {
    setSepet((onceki) =>
      onceki.map((satir) => {
        if (satir.id !== id) return satir;
        if (satir.adet <= 1) return satir;
        return { ...satir, adet: satir.adet - 1 };
      })
    );
  }

  function urunKaldir(id) {
    setSepet((onceki) => onceki.filter((satir) => satir.id !== id));
  }

  function sepetiBosalt() {
    setSepet([]);
  }

  return (
    <SepetContext.Provider
      value={{
        sepet,
        sepeteEkle,
        adetArtir,
        adetAzalt,
        urunKaldir,
        sepetiBosalt,
      }}
    >
      {children}
    </SepetContext.Provider>
  );
}

export function useSepet() {
  const context = useContext(SepetContext);
  if (!context) {
    throw new Error('useSepet yalnızca SepetProvider içinde kullanılabilir.');
  }
  return context;
}