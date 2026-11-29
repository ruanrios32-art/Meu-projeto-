#!/usr/bin/env python3
"""
Gera legendas no estilo "mão desenhando" (texto que vai sendo escrito
da esquerda pra direita, fonte condensada grossa em vermelho/preto).

Uso:
  python3 gerar_legenda.py roteiro.txt saida.mp4                   # fundo branco
  python3 gerar_legenda.py roteiro.txt saida.mp4 --audio voz.mp3   # com áudio
  python3 gerar_legenda.py roteiro.txt saida.mov --transparente    # fundo transparente (pra pôr por cima no CapCut/Premiere)
  python3 gerar_legenda.py roteiro.txt saida.mp4 --video base.mp4  # por cima de um vídeo

Formato do roteiro (veja exemplo_roteiro.txt):
  - cada linha:  tempo_em_segundos | cor | TEXTO
  - cores: vermelho, preto, verde, azul   (acrescente ",fina" pra letra de mão fina)
  - uma linha em branco começa uma TELA NOVA (a tela anterior some)
"""
import argparse, os, subprocess, sys
from PIL import ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
FONTES = os.path.join(AQUI, "fontes")
LARG, ALT = 720, 1280
MARGEM = 40
CORES = {  # &HBBGGRR (ASS)
    "vermelho": "&H002A23D9&", "preto": "&H00222222&",
    "verde": "&H0017C46C&", "azul": "&H00C0702A&",
}
FONTE_GROSSA = ("Anton", os.path.join(FONTES, "Anton.ttf"))
FONTE_FINA = ("Patrick Hand", os.path.join(FONTES, "PatrickHand.ttf"))
SEG_POR_LETRA = 0.055   # velocidade da "escrita"


_CALIB = {}


def _calibrar(nome, arq):
    """Mede uma vez quanto o libass desenha de largura pra essa fonte."""
    if nome in _CALIB:
        return _CALIB[nome]
    import tempfile
    txt = "MUITAS VISUALIZACOES"
    d = tempfile.mkdtemp()
    ass, png = os.path.join(d, "c.ass"), os.path.join(d, "c.png")
    open(ass, "w", encoding="utf-8").write(
        "[Script Info]\nPlayResX: 2000\nPlayResY: 400\n[V4+ Styles]\n"
        "Format: Name, Fontname, Fontsize, PrimaryColour, Alignment\n"
        f"Style: B,{nome},100,&H00000000,7\n[Events]\n"
        "Format: Layer, Start, End, Style, Text\n"
        f"Dialogue: 0,0:00:00.00,0:00:01.00,B,{{\\pos(10,100)}}{txt}\n")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=white:2000x400",
                    "-frames:v", "1", "-vf", f"ass={ass}:fontsdir={FONTES}", png], check=True)
    from PIL import Image, ImageOps
    bb = ImageOps.invert(Image.open(png).convert("L")).getbbox()
    real = bb[2] - bb[0]
    _CALIB[nome] = real / ImageFont.truetype(arq, 100).getlength(txt)
    return _CALIB[nome]


def largura(texto, nome, arq, fs):
    """Largura em px de um texto no tamanho de fonte do ASS (fs)."""
    return ImageFont.truetype(arq, 100).getlength(texto) * _calibrar(nome, arq) * fs / 100


def ler_roteiro(caminho):
    telas, atual = [], []
    for bruta in open(caminho, encoding="utf-8"):
        linha = bruta.strip()
        if linha.startswith("#"):
            continue
        if not linha:
            if atual:
                telas.append(atual); atual = []
            continue
        t, cor, texto = [p.strip() for p in linha.split("|", 2)]
        atual.append((float(t.replace(",", ".")), cor.lower(), texto))
    if atual:
        telas.append(atual)
    return telas


def ts(s):
    s = max(0, s)
    return f"{int(s//3600)}:{int(s%3600//60):02d}:{s%60:05.2f}"


def montar_ass(telas, fim_total):
    ev = []
    for i, tela in enumerate(telas):
        fim_tela = telas[i + 1][0][0] if i + 1 < len(telas) else fim_total
        y = 70
        for t, cor, texto in tela:
            fina = cor.endswith(",fina")
            nome, arq = FONTE_FINA if fina else FONTE_GROSSA
            c = CORES.get(cor.split(",")[0], CORES["preto"])
            fs = 70 if fina else 120
            while largura(texto, nome, arq, fs) > LARG - 2 * MARGEM and fs > 20:
                fs -= 2
            w = largura(texto, nome, arq, fs)
            x0, x1 = (LARG - w) / 2 - 8, (LARG + w) / 2 + 8
            y0, y1 = y - 10, y + fs * 1.2
            dur = int(min(2.0, max(0.5, len(texto) * SEG_POR_LETRA)) * 1000)
            tag = (f"{{\\an8\\pos({LARG//2},{y})\\fn{nome}\\fs{fs}\\1c{c}"
                   f"\\clip({x0:.0f},{y0:.0f},{x0:.0f},{y1:.0f})"
                   f"\\t(0,{dur},\\clip({x0:.0f},{y0:.0f},{x1:.0f},{y1:.0f}))}}")
            ev.append(f"Dialogue: 0,{ts(t)},{ts(fim_tela)},Base,,0,0,0,,{tag}{texto}")
            y += int(fs * (1.05 if fina else 0.95))
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {LARG}
PlayResY: {ALT}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Base,Anton,78,&H00222222,&H00222222,&H00FFFFFF,&H00000000,0,0,0,0,100,100,0,0,1,0,0,8,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    return cab + "\n".join(ev) + "\n"


def duracao(arq):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", arq], capture_output=True, text=True)
    return float(r.stdout.strip())


def main():
    p = argparse.ArgumentParser()
    p.add_argument("roteiro"); p.add_argument("saida")
    p.add_argument("--audio"); p.add_argument("--video")
    p.add_argument("--transparente", action="store_true")
    p.add_argument("--fim", type=float, help="duração total (s)")
    a = p.parse_args()

    telas = ler_roteiro(a.roteiro)
    fim = a.fim or (duracao(a.audio) if a.audio else duracao(a.video) if a.video
                    else telas[-1][-1][0] + 3)
    ass = os.path.splitext(a.saida)[0] + ".ass"
    open(ass, "w", encoding="utf-8").write(montar_ass(telas, fim))
    filtro = f"ass='{ass}':fontsdir='{FONTES}'"

    cmd = ["ffmpeg", "-v", "error", "-y"]
    if a.video:
        cmd += ["-i", a.video]
        filtro = f"scale={LARG}:{ALT}:force_original_aspect_ratio=decrease,pad={LARG}:{ALT}:(ow-iw)/2:(oh-ih)/2:white," + filtro
    elif a.transparente:
        cmd += ["-f", "lavfi", "-i", f"color=black@0.0:{LARG}x{ALT}:r=30,format=rgba"]
    else:
        cmd += ["-f", "lavfi", "-i", f"color=white:{LARG}x{ALT}:r=30"]
    if a.audio:
        cmd += ["-i", a.audio]
    cmd += ["-t", f"{fim:.2f}", "-vf", filtro]
    if a.transparente:
        cmd += ["-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le"]
    else:
        cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18"]
    if a.audio:
        cmd += ["-map", "0:v", "-map", "1:a", "-c:a", "aac", "-shortest"]
    elif a.video:
        cmd += ["-map", "0:v", "-map", "0:a?", "-c:a", "copy"]
    cmd.append(a.saida)
    subprocess.run(cmd, check=True)
    print("ok:", a.saida, "| legenda:", ass)


if __name__ == "__main__":
    sys.exit(main())
