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
    <T from={34} to={40.1} amarela="vídeo completo em breve 👀" />
  </>
);

// Story único: caixa → cartão → brilho no braço → 2 fotos dela com o produto (desespelhadas).
export const GlowStory: React.FC = () => (
  <>
    {/* Varanda (clima de verão) → estúdio (luz melhor no brilho da pele) → fotos */}
    <Publicidade y={230} />
    <T from={0} to={4} amarela="SPOILER 👀" branca="chegou uma coisa pro verão…" />
    <T from={4} to={7.5} amarela="Lançamento Always Fit" branca="Brilho Glow ✨" />
    <T from={7.5} to={9.8} amarela="Brilho Glow ✨" branca="iluminador corporal" y={440} />
    <T from={9.8} to={13.8} amarela="olha esse brilho ✨" branca="com efeito bronzeado" />
    <T from={13.8} to={16.8} amarela="Textura leve e hidratante" />
    <T from={16.8} to={19.4} amarela="glow de verão ☀️" y={440} />
    <T from={19.4} to={22.0} amarela="vídeo completo em breve 👀" y={440} />
  </>
);

// Vídeo só com o material do estúdio (IMG_7621 desespelhado + 2 fotos). Sem áudio, para música.
// Cortes: caixa 0–7 · frasco 7–12,7 · braços 12,7–16,7 · colo 16,7–19,7 · pescoço 19,7–22,7 · final 22,7–26,9 · fotos 26,9–32,1
export const GlowEstudio: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0} to={3.5} amarela="Recebidos de verão ☀️" />
    <T from={3.5} to={7} amarela="Lançamento Always Fit" branca="Brilho Glow ✨" />
    <T from={7} to={12.7} amarela="Iluminador corporal" branca="com efeito bronzeado" y={440} />
    <T from={12.7} to={16.7} amarela="Textura leve e hidratante" branca="fácil de espalhar" />
    <T from={16.7} to={19.7} amarela="Óleo de amêndoas doces" branca="+ vitamina E" />
    <T from={19.7} to={22.7} amarela="+ partículas minerais iluminadoras ✨" />
    <T from={22.7} to={26.9} amarela="Sua pele no clima do glow 🌞" />
    <T from={26.9} to={29.5} amarela="glow de verão ☀️" y={440} />
    <T from={29.5} to={32.1} amarela="vídeo completo em breve 👀" y={440} />
  </>
);

// Versão enxuta (estúdio): cortes rápidos, uma frase só. Frasco · braço · colo · cabelo/sorriso · foto.
export const GlowEnxuto: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0} to={4.6} amarela="spoiler do meu glow de verão ☀️" y={440} />
  </>
);

// Spoiler com fotos de verão (corrida na orla, praia) + estúdio (frasco, braço, colo, sorriso) + foto com o produto.
export const GlowVerao: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0.05} to={5.2} amarela="meu verão ☀️" />
    <T from={5.2} to={9.5} amarela="spoiler do meu glow de verão ✨" y={440} />
    <T from={16.9} to={19.1} amarela="em breve 👀" y={440} />
  </>
);

// Mesma estrutura do GlowVerao, mas com o unboxing da varanda no lugar do estúdio.
export const GlowVerao2: React.FC = () => (
  <>
    <Publicidade y={230} />
    <T from={0.05} to={5.2} amarela="meu verão ☀️" />
    <T from={5.2} to={12.7} amarela="spoiler do meu glow de verão ✨" />
    <T from={17.7} to={19.9} amarela="em breve 👀" y={440} />
  </>
);
