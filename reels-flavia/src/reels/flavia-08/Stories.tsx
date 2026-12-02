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

// Vídeo completo (spoiler para postar com música): textos do cartão do produto, sem promessa além da embalagem.
const T: React.FC<{ from: number; to: number; amarela: string; branca?: string; y?: number }> = ({ from, to, amarela, branca, y = 1390 }) => (
  <Scene from={from} to={to} bare>
    <CaixasGancho from={from + 0.05} to={to} amarela={amarela} branca={branca} y={y} />
  </Scene>
);

export const GlowCompleto: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0} to={5.5} amarela="SPOILER 👀" branca="chegou uma coisa pro verão…" />
    <T from={5.5} to={11.5} amarela="O verão está chamando ☀️" />
    <T from={11.5} to={17.5} amarela="Lançamento Always Fit" branca="Brilho Glow ✨" />
    <T from={17.5} to={22} amarela="Iluminador corporal" branca="com efeito bronzeado" />
    <T from={22} to={28} amarela="Textura leve e hidratante" branca="fácil de espalhar" />
    <T from={28} to={34} amarela="Óleo de amêndoas doces + vitamina E" branca="e partículas minerais iluminadoras" />
    <T from={34} to={40.1} amarela="Não substitui o protetor solar 🧴" branca="vídeo completo em breve 👀" />
  </>
);

// Story único: caixa → cartão → brilho no braço → 2 fotos dela com o produto (desespelhadas).
export const GlowStory: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0} to={4} amarela="SPOILER 👀" branca="chegou uma coisa pro verão…" />
    <T from={4} to={7.5} amarela="Lançamento Always Fit" branca="Brilho Glow ✨" />
    <T from={7.5} to={12.5} amarela="olha esse brilho ✨" branca="iluminador corporal com efeito bronzeado" />
    <T from={12.5} to={15.1} amarela="glow de verão ☀️" y={440} />
    <T from={15.1} to={17.7} amarela="Não substitui o protetor solar 🧴" branca="vídeo completo em breve 👀" y={440} />
  </>
);
