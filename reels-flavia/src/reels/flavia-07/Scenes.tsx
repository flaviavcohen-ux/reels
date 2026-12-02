import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Scene } from "../../kit";

// POV do Khan. Tela cheia, só os textos de POV nas caixas dela. Tempos = segundos da fala já cortada.

const Caixa: React.FC<{ from: number; to: number; amarela: string; branca?: string }> = ({ from, to, amarela, branca }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.02} to={to} amarela={amarela} branca={branca} y={1220} />
  </Scene>
);

export const Flavia07Scenes: React.FC = () => (
  <>
    <Caixa from={0} to={2.5} amarela="POV: eu não queria um cachorro" />
    <Caixa from={2.5} to={4.8} amarela="Ninguém tem paciência pro Khan…" branca="só eu 😂" />
    <Caixa from={4.8} to={8.0} amarela="POV: ele virou meu amuleto 🍀" branca="só a gente se entende 🫶" />
    <Caixa from={8.0} to={13.4} amarela="Ele é bem agitado…" branca="então quietinho assim é uma bênção 🥹" />
    <Caixa from={13.4} to={18.5} amarela="Olha esse dengo 🥰" branca="parece um anjinho" />
    <Caixa from={18.5} to={21.31} amarela="Ninguém viu ele acordado…" branca="😅😂" />
  </>
);
