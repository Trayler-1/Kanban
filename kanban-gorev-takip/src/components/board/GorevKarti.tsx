"use client";

import { Gorev } from "@/types";

interface Props {
  gorev: Gorev;
}

const oncelikRenk = {
  dusuk: "bg-green-100 text-green-800",
  orta: "bg-yellow-100 text-yellow-800",
  yuksek: "bg-red-100 text-red-800",
};

export default function GorevKarti({ gorev }: Props) {
  return (
    <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow">
      <p className="font-medium text-gray-800 text-sm">{gorev.baslik}</p>
      {gorev.aciklama && (
        <p className="text-gray-500 text-xs mt-1">{gorev.aciklama}</p>
      )}
      <span
        className={`inline-block text-xs px-2 py-0.5 rounded-full mt-2 font-medium ${oncelikRenk[gorev.oncelik]}`}
      >
        {gorev.oncelik}
      </span>
    </div>
  );
}
