# Versão 2: começo só com a voz dela sobre praia/treino/fotos; depois a parte do produto com ela aparecendo.
import subprocess, os, sys
R = sys.argv[1]
I = f"{R}/input/f12"; W = f"{R}/work/f12/monta19"; os.makedirs(W, exist_ok=True)
V = {"v2": "IMG_4755.MOV", "v3": "IMG_4756.MOV", "v4": "IMG_4757.MOV", "v5": "IMG_4758.MOV", "v6": "IMG_4761.MOV", "v7": "IMG_4762.MOV",
     "sup": "WhatsApp Video 2026-12-02 at 15.22.33.mp4", "treino": "WhatsApp Video 2026-12-02 at 15.22.17.mp4"}
P = "WhatsApp Image 2026-12-02 at "
F = {"run": P + "15.20.31 (1).jpeg", "azul": P + "15.20.31.jpeg", "drink": P + "15.20.32 (1).jpeg", "costas": P + "15.20.32 (2).jpeg",
     "praia": P + "15.20.32 (3).jpeg", "rosa": P + "15.20.32 (4).jpeg", "orla": P + "15.20.32.jpeg", "mar": P + "15.20.33.jpeg", "orla2": P + "15.20.56 (1).jpeg"}
VF = "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1"
# Vídeo horizontal/baixa resolução: centralizado sobre um fundo desfocado dele mesmo
VF_FUNDO = ("split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.05[f];"
            "[b]scale=1080:-2[c];[f][c]overlay=(W-w)/2:(H-h)/2,fps=30,setsar=1")
# Vídeo novo do glow (IMG_7766): HDR + selfie espelhada
NOVO = f"{R}/input/f16/IMG_7778.MOV"  # take novo (09/12): câmera apoiada, corpo inteiro
VF_NOVO = ("zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:param=0.3,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,"
           "eq=saturation=0.86:contrast=1.07:gamma=0.97,colorbalance=gm=0.025:gh=0.015,hflip," + VF)
ENCV = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p"]
A_EXTRA = {"gancho": f"{R}/input/f15/IMG_7771.MOV", "cuidados": f"{R}/input/f15/IMG_7772.MOV", "melhor": f"{R}/input/f15/IMG_7773.MOV"}
def src_path(k): return A_EXTRA.get(k) or f"{I}/{V[k]}"
def ff(*a): subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *a], check=True)
n = [0]
def nome(): n[0] += 1; return f"{W}/p{n[0]:02d}.mp4"
def vid(src, a, b, vf=VF):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", f"{I}/{V[src]}", "-an", "-filter_complex" if vf is VF_FUNDO else "-vf", vf, *ENCV, o); return o
CASA = f"{R}/input/f18/IMG_7792.MOV"  # take dentro de casa (10/12), conjunto verde
def casa(a, b):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", CASA, "-an", "-vf", VF_NOVO, *ENCV, o); return o
BIQ = f"{R}/input/f19/IMG_7819.MOV"  # take de biquíni no banheiro (11/12)
def biq(a, b):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", BIQ, "-an", "-vf", VF_NOVO, *ENCV, o); return o
CLOSE = f"{R}/input/f20/IMG_7850.MOV"  # closes na cobertura (14/12), câmera traseira: sem espelhar
def close(a, b):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", CLOSE, "-an", "-vf", VF_NOVO.replace("hflip,", ""), *ENCV, o); return o
CLOSE2 = f"{R}/input/f20/IMG_7849.MOV"
def close2(a, b):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", CLOSE2, "-an", "-vf", VF_NOVO.replace("hflip,", ""), *ENCV, o); return o
ANTES = f"{R}/input/f20/IMG_7848.MOV"  # ombro esquerdo ANTES do produto
def lado_a_lado(dur):
    # SEM (ombro esquerdo antes, IMG_7848) | COM (mesmo ombro com Glow, IMG_7850 em câmera lenta), divisória branca no meio
    o = nome(); base = VF_NOVO.replace("hflip,", "").replace(",fps=30,setsar=1", "")
    fc = (f"[0:v]{base},scale=1350:2400,crop=540:1920:620:230,setpts=PTS-STARTPTS[a];"
          f"[1:v]{base},crop=540:1920:60:0,setpts={dur/1.3:.4f}*(PTS-STARTPTS)[b];"
          "[a][b]hstack,drawbox=x=538:y=0:w=4:h=1920:color=white@0.9:t=fill,fps=30,setsar=1")
    ff("-ss", "3.4", "-t", str(dur), "-i", ANTES, "-ss", "32.85", "-t", "1.3", "-i", CLOSE, "-filter_complex", fc, "-t", str(dur), "-an", *ENCV, o); return o
def novo(a, b):
    o = nome(); ff("-ss", str(a), "-to", str(b), "-i", NOVO, "-an", "-vf", VF_NOVO, *ENCV, o); return o
def foto(k, d):
    o = nome(); fr = round(d * 30)
    ff("-loop", "1", "-i", f"{I}/{F[k]}", "-vf", f"{VF},scale=1188:2112,zoompan=z='1+0.06*on/{fr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30", "-frames:v", str(fr), "-an", *ENCV, o); return o
def bloco(audio_src, a, b, partes):
    lst = f"{W}/l{n[0]}.txt"; open(lst, "w").write("".join(f"file '{p}'\n" for p in partes))
    v = nome(); ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", v)
    o = nome(); ff("-i", v, "-ss", str(a), "-to", str(b), "-i", src_path(audio_src), "-map", "0:v", "-map", "1:a:0", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", *ENCV, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-shortest", o); return o
def falado(src, a, b): return bloco(src, a, b, [vid(src, a, b)])
seq = []
# 2 · "olha só esse dia… Rio, Copacabana, sol, mar, água geladinha, meu momento do ano"
# 1 · só a voz ("Gente, olha só esse dia aqui…") com ela na beira do mar, depois mar/drink/orla/treino
seq.append(bloco("v2", 0.6, 10.75, [foto("praia", 3.15), foto("mar", 2.05), foto("drink", 0.9), foto("costas", 1.7), vid("treino", 2.0, 4.35, VF_FUNDO)]))
# 3 · "branquinha, sardentinha… amo pegar sol, SUP, corridinha na orla, melhor estação"
seq.append(bloco("v3", 0.0, 14.6, [foto("azul", 3.6), foto("rosa", 3.8), foto("orla2", 2.05), vid("sup", 2.0, 3.25, VF_FUNDO), foto("orla", 1.8), vid("sup", 5.0, 7.1, VF_FUNDO)]))
# 4 · CUIDADOS (áudio novo)
seq.append(bloco("cuidados", 0.0, 6.75, [foto("run", 2.4), vid("treino", 6.0, 8.0, VF_FUNDO), foto("drink", 2.35)]))
# 5 · "na pele sardentinha fica lindo, parece que você acabou de sair do mar" (ela no deck)
seq.append(bloco("v4", 54.15, 58.98, [vid("v4", 54.15, 56.6), close(19.0, 21.38)]))  # fala no deck → passando no ombro no banheiro
# 6 · "esse daqui é o Brilho Glow da Always Fit"
seq.append(bloco("v5", 5.0, 8.75, [close(4.6, 8.35)]))  # mostrando o frasco no banheiro
# 7 · narração do produto sobre a aplicação no sol
seq.append(bloco("v7", 4.55, 10.95, [close(9.0, 10.6), close(14.6, 17.0), lado_a_lado(2.4)]))  # close do frasco (casa) → braço esquerdo (sol) → comparação COM/SEM (sol)
# 8 · "e o melhor, eu tenho esse glow sem precisar ficar horas no sol" (áudio novo)
seq.append(bloco("melhor", 0.0, 4.3, [close(44.6, 46.7), close2(8.8, 11.0)]))  # braço direito (sol) → close do brilho dentro de casa ("sem precisar ficar horas no sol")
# 9 · CTA
seq.append(bloco("v6", 2.85, 9.05, [vid("v6", 13.9, 16.9), biq(62.4, 65.6)]))  # passando na perna no sofá → sorrindo com o frasco
lst = f"{W}/final.txt"; open(lst, "w").write("".join(f"file '{p}'\n" for p in seq))
ff("-f", "concat", "-safe", "0", "-i", lst, *ENCV, "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{R}/input/flavia-12-junto-v15.mp4")
print("ok")
