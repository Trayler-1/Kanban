"use client";

import { Sutun as SutunTipi } from "@/types";
import Sutun from "./Sutun";

const baslangicVerisi: SutunTipi[] = [
  {
    id: 1,
    baslik: "Yapılacak",
    gorevler: [
      {
        id: 1,
        baslik: "Veritabanı şeması tasarla",
        aciklama: "PostgreSQL tablolarını oluştur",
        oncelik: "yuksek",
        sutunId: 1,
      },
      {
        id: 2,
        baslik: "API endpoint listesi çıkar",
        oncelik: "orta",
        sutunId: 1,
      },
    ],
  },
  {
    id: 2,
    baslik: "Devam Ediyor",
    gorevler: [
      {
        id: 3,
        baslik: "Next.js kurulumu",
        aciklama: "Proje iskeletini oluştur",
        oncelik: "yuksek",
        sutunId: 2,
      },
    ],
  },
  {
    id: 3,
    baslik: "Tamamlandı",
    gorevler: [
      { id: 4, baslik: "Proje planı hazırla", oncelik: "dusuk", sutunId: 3 },
    ],
  },
];

export default function KanbanBoard() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {baslangicVerisi.map((sutun) => (
        <Sutun key={sutun.id} sutun={sutun} />
      ))}
    </div>
  );
}
