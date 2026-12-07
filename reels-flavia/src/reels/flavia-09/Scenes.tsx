import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Brilho Glow · Always Fit (publi). Tela cheia, com a voz dela + legenda. Tempos = segundos da fala já cortada.
// 33,9–38,2: TRECHO RESERVADO para o take novo do produto no corpo (hoje: aplicação no braço e nas pernas).

const C: React.FC<{ from: number; to: number; amarela: string; branca?: string }> = ({ from, to, amarela, branca }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={1390} />
  </Scene>
);

export const Flavia09Scenes: React.FC = () => (
  <>
    <Publicidade y={230} />
    <C from={0} to={2.6} amarela="O que eu mais amo no verão?" branca="um brilho no corpo ✨" />
    <C from={2.6} to={7.3} amarela="Na pele sardentinha fica lindo" branca="parece que acabou de sair do mar 🌊" />
    <C from={7.3} to={10.5} amarela="A melhor estação do ano chegou ☀️" />
    <C from={30.38} to={33.9} amarela="Brilho Glow ✨" branca="Always Fit" />
    <C from={33.9} to={38.2} amarela="Partículas iluminadoras" branca="+ óleo de amêndoas doces e vitamina E" />
    <C from={39.83} to={45.58} amarela="Comenta GLOW 👇" branca="que eu te mando o link" />
  </>
);
