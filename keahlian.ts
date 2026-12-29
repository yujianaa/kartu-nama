export interface Keahlian {
  nama: string;
  level: "Dasar" | "Menengah" | "Lanjut";
}

export function formatKeahlian(item: Keahlian): string {
  return `${item.nama} (${item.level})`;
}
