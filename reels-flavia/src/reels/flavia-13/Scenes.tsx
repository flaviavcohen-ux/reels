import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Scene } from "../../kit";

// Khan na hora da comida: prato → treino de paciência (senta, fica, espera o sinal) → "pode comer" → parabéns.
// Sem encurtar pausas: o silêncio dele esperando é o melhor momento. Tempos = segundos da fala.

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 1390 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const Flavia13Scenes: React.FC = () => (
  <>
    <C from={0} to={6.9} amarela="O cardápio do Khan hoje 🐶" branca="atum · ovo · iogurte · ração" y={440} />
    <C from={6.96} to={15.0} amarela="Hoje tem aula de adestramento 🎓" />
    <C from={15.1} to={25.4} amarela="Treino de paciência 🐾" branca="senta… fica… espera o sinal…" y={1520} />
    <C from={25.42} to={28.2} amarela="PODE COMER! 😋" y={440} />
    <C from={28.2} to={32.5} amarela="Cachorro esperto é outra coisa 🐶✨" y={440} />
    <C from={40.2} to={44.9} amarela="Parabéns, Khan! 👏" branca="tá aprendendo bem 🐾" y={440} />
  </>
);
