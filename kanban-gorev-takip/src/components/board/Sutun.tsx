"use client";

import { Sutun as SutunTipi } from "@/types";
import GorevKarti from "./GorevKarti";

interface Props {
  sutun: SutunTipi;
}

export default function Sutun({ sutun }: Props) {
  return (
    <div className="bg-gray-200 rounded-xl p-3 w-72 flex-shrink-0">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-700 text-sm">{sutun.baslik}</h2>
        <span className="bg-gray-400 text-white text-xs rounded-full px-2 py-0.5">
          {sutun.gorevler.length}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {sutun.gorevler.map((gorev) => (
          <GorevKarti key={gorev.id} gorev={gorev} />
        ))}
      </div>
    </div>
  );
}
