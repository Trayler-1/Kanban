export type Oncelik = "dusuk" | "orta" | "yuksek";

export interface Gorev {
  id: number;
  baslik: string;
  aciklama?: string;
  oncelik: Oncelik;
  sutunId: number;
  createdAt?: string;
}

export interface Sutun {
  id: number;
  baslik: string;
  gorevler: Gorev[];
}
