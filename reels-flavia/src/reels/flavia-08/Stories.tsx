import React from "react";
import { CaixasGancho } from "../../flavia/CaixasGancho";
import { Publicidade } from "../../flavia/Publicidade";
import { Scene } from "../../kit";

// Spoiler do Brilho Glow (Always Fit) para os Stories: 3 vídeos curtos, sem áudio, com espaço livre
// embaixo para o adesivo de enquete / caixinha que ela põe no Instagram. Publi: selo abaixo da barra do perfil.

const Caixa: React.FC<{ to: number; y: number; amarela: string; branca?: string }> = ({ to, y, amarela, branca }) => (
  <Scene from={0} to={to} bare>
    <CaixasGancho from={0.15} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const Story1: React.FC = () => (
  <>
    <Publicidade y={230} />
    <Caixa to={7} y={1490} amarela="SPOILER 👀" branca="chegou uma coisa pro verão…" />
  </>
);

export const Story2: React.FC = () => (
  <>
    <Publicidade y={230} />
    <Caixa to={8} y={1330} amarela="olha esse brilho ✨" />
  </>
);

export const Story3: React.FC = () => (
  <>
    <Publicidade y={230} />
    <Caixa to={5} y={1290} amarela="amanhã eu conto tudo ☀️" />
  </>
);
