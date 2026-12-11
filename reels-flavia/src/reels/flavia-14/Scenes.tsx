import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Story do Brilho Glow (publi Always Fit) só com o take de biquíni no banheiro (IMG_7819), sem áudio, para ela pôr música.
// Cortes: frasco 0–1,4 · produto caindo na mão 1,4–3,8 · palma 3,8–5,2 · braço na câmera 5,2–7,2 · braço 7,2–9,2
// · pescoço/colo 9,2–11,7 · cabelo 11,7–13,7 · risada, beijo no frasco e sorriso com o rótulo 13,7–18,1.
const T: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 1640 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const Flavia14Scenes: React.FC = () => (
  <>
    <T from={0.05} to={3.8} amarela="meu glow de verão ☀️" />
    <T from={5.2} to={9.2} amarela="efeito bronzeado ✨" branca="sem ficar horas no sol" />
    <T from={13.7} to={18.1} amarela="Brilho Glow ✨" branca="@alwaysfitoficial" />
    <Publicidade y={230} />
  </>
);
