import type React from "react";

export type Word = { word: string; start: number; end: number };

export type Transcript = {
  duration: number;
  words: Word[];
};

export type ReelDef = {
  id: string;
  /** Camada de animação (metade de cima). Os tempos dentro dela são os segundos da fala. */
  Scenes: React.FC;
  /** Etiqueta pequena no topo, ex: "@flaviavcohen". */
  tag?: string;
  /** Enquadramento do rosto na metade de baixo (CSS object-position). */
  facePosition?: string;
  /** Enquadramentos diferentes ao longo do vídeo (ex: em pé e depois sentada). */
  faceSegments?: { from: number; position: string }[];
  /** Aceleração do vídeo (ex: 1.1). Os tempos das cenas continuam em segundos da fala. */
  velocidade?: number;
  /** Pasta da gravação em public/reels, quando difere do id. */
  media?: string;
  /** Layout: "dividida" (padrão), "cheia" (vídeo na tela toda) ou "moldura" (vídeo numa janela). */
  layout?: "dividida" | "cheia" | "moldura";
  /** Paleta do fundo das animações: "rose" (padrão) ou "nude". */
  paleta?: "rose" | "nude";
  /** Posição vertical da legenda palavra por palavra (px do topo), quando a padrão cobre algo importante. */
  legendaTop?: number;
  /** Trechos (segundos da fala) com a legenda em outra altura, ex.: no alto quando a mão/braço aparece embaixo. */
  legendaAltura?: { from: number; to: number; top: number }[];
  /** Trechos (segundos da fala) em que a legenda some, ex.: enquanto uma foto do produto ocupa a tela. */
  legendaOculta?: [number, number][];
  /** Legenda limpa: texto branco com sombra, sem caixinhas e sem a palavra acesa em amarelo. */
  legendaDiscreta?: boolean;
  /** Sem a legenda palavra por palavra (ex.: versão para pôr música no Instagram). */
  semLegenda?: boolean;
  /** Sem o áudio da gravação (a música entra no Instagram). */
  semAudio?: boolean;
  /** Só para teste: transcrição embutida e sem gravação. */
  demo?: { transcript: Transcript };
};
