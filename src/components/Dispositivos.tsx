"use client";

import { useEffect, useRef, useState } from "react";

/** Mostra uma página real (iframe) dentro de uma moldura, escalada para caber. */
function useEscala(larguraBase: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setEscala(e.contentRect.width / larguraBase));
    ro.observe(el);
    return () => ro.disconnect();
  }, [larguraBase]);
  return { ref, escala };
}

interface Props {
  src: string | null;
  titulo: string;
  className?: string;
  interativo?: boolean;
}

export function MolduraBrowser({ src, titulo, className = "", interativo = false }: Props) {
  const { ref, escala } = useEscala(1280);
  return (
    <div
      className={`overflow-hidden rounded-[14px] bg-branco shadow-[0_40px_80px_-30px_rgba(23,23,23,0.35),0_0_0_1px_rgba(23,23,23,0.06)] ${className}`}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-linha bg-nevoa px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-[#d9d7d1]" />
        <span className="size-2 rounded-full bg-[#d9d7d1]" />
        <span className="size-2 rounded-full bg-[#d9d7d1]" />
        <span className="mx-auto h-3.5 w-1/3 rounded-full bg-branco" />
      </div>
      <div ref={ref} data-tela className="relative aspect-[16/10] w-full overflow-hidden bg-branco">
        {src && (
          <iframe
            src={src}
            title={titulo}
            loading="lazy"
            tabIndex={interativo ? 0 : -1}
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{
              width: 1280,
              height: 800,
              transform: `scale(${escala})`,
              pointerEvents: interativo ? "auto" : "none",
            }}
          />
        )}
      </div>
    </div>
  );
}

export function MolduraTelemovel({ src, titulo, className = "", interativo = false }: Props) {
  const { ref, escala } = useEscala(390);
  return (
    <div
      className={`rounded-[34px] bg-grafite p-[7px] shadow-[0_40px_70px_-25px_rgba(23,23,23,0.45)] ${className}`}
    >
      <div ref={ref} className="relative aspect-[390/844] w-full overflow-hidden rounded-[28px] bg-branco">
        {src && (
          <iframe
            src={src}
            title={titulo}
            loading="lazy"
            tabIndex={interativo ? 0 : -1}
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{
              width: 390,
              height: 844,
              transform: `scale(${escala})`,
              pointerEvents: interativo ? "auto" : "none",
            }}
          />
        )}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-grafite"
        />
      </div>
    </div>
  );
}
