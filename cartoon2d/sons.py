#!/usr/bin/env python3
"""Efeitos sonoros sintetizados (sem arquivos de terceiros) + mixagem com a narração.

Uso: python3 sons.py <episodio> <narracao.mp3|wav> [video.mp4]
  - lê episodios/<episodio>.sons.json: {"narracao": [[t_video, a0, a1], ...], "eventos": [[t, "som", vol], ...]}
  - gera out/<episodio>/audio.wav e, se receber o vídeo, ../renders/<episodio>-com-voz.mp4
"""
import json, subprocess, sys, os
import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def env(n, a=0.005, d=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if d: e *= np.exp(-t / d)
    return e


def tone(f0, f1, dur, wave='sin', d=None, a=0.004):
    n = int(SR * dur); t = np.arange(n) / SR
    f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) if wave == 'sin' else np.sign(np.sin(ph)) * .5 if wave == 'sq' else 2 * (ph / (2 * np.pi) % 1) - 1
    return x * env(n, a, d or dur / 3)


def noise(dur):
    return rng.standard_normal(int(SR * dur))


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s = (1 - a) * v + a * s; y[i] = s
    return y


def band(x, lo, hi):
    return lowpass(x, hi) - lowpass(x, lo)


def fade(x, ms=8):
    n = min(len(x), int(SR * ms / 1000)); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x


def cat(*xs):
    return np.concatenate(xs)


def mix(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o


def sil(d):
    return np.zeros(int(SR * d))


# ------------------------------------------------------------------ biblioteca
def S_pop():       # algo aparece (etiqueta, cartão)
    return fade(tone(380, 1100, .09, d=.035) * .8)


def S_pop2():      # pop mais grave (objetos grandes)
    return fade(tone(220, 620, .12, d=.05) * .9)


def S_bolha():     # balão de fala
    return fade(mix(tone(600, 1500, .07, d=.03), cat(sil(.04), tone(900, 1800, .06, d=.02) * .6)) * .6)


def S_whoosh():    # passagem / objeto voando
    n = noise(.45); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2
    return band(n, 300, 2500) * e * .5


def S_swish():     # whoosh curto
    n = noise(.2); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2
    return band(n, 800, 4000) * e * .35


def S_ding():      # missão concluída / check
    return fade(mix(tone(1320, 1320, .7, d=.25) * .5, tone(1760, 1760, .7, d=.2) * .35, tone(2640, 2640, .4, d=.1) * .15), 30)


def S_check():     # check pequeno
    return fade(cat(tone(990, 990, .07, d=.05) * .5, tone(1480, 1480, .25, d=.09) * .5), 20)


def S_moeda():     # pontos ganhos
    return fade(cat(tone(988, 988, .07, 'sq', d=.2) * .35, tone(1319, 1319, .35, 'sq', d=.12) * .35), 20)


def S_carimbo():   # ATRASADO, X
    th = tone(120, 50, .25, d=.06) * 1.0; cl = band(noise(.08), 500, 3000) * env(int(SR * .08), .001, .02) * .8
    return fade(mix(th, cl))


def S_tique():     # relógio
    return band(noise(.03), 2000, 6000) * env(int(SR * .03), .001, .006) * .7


def S_tiques(n=10, gap=.16):
    return cat(*[cat(S_tique(), sil(gap - .03)) for _ in range(n)])


def S_boing():     # ponto de interrogação / móvel pulando
    n = int(SR * .35); t = np.arange(n) / SR
    f = 260 + 140 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 6) + 200 * t
    return fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .003, .12) * .7)


def S_erro():      # queda / algo ruim (suave)
    return fade(cat(tone(392, 370, .22, 'saw', d=.3) * .25, tone(330, 300, .22, 'saw', d=.3) * .25, tone(262, 220, .5, 'saw', d=.3) * .25), 30)


def S_bateria():   # bateria fraca
    return fade(cat(tone(660, 660, .12, d=.1) * .4, sil(.05), tone(440, 440, .2, d=.12) * .4), 20)


def S_serrote(d=3.0):  # serrote ao fundo
    n = noise(d); t = np.arange(len(n)) / SR
    am = (.55 + .45 * np.sin(2 * np.pi * 2.4 * t)) ** 2
    return band(n, 900, 3500) * am * .22 * env(len(n), .2)


def S_clique():    # dedo na tela
    return band(noise(.025), 1500, 7000) * env(int(SR * .025), .0005, .004) * .9


def S_notif():     # notificação no celular
    return fade(cat(tone(1568, 1568, .09, d=.06) * .35, tone(2093, 2093, .22, d=.08) * .35), 20)


def S_sobe(d=4.0):  # barra enchendo
    n = int(SR * d); t = np.arange(n) / SR
    f = 300 * (2 ** (t / d * 1.6)); x = np.sin(2 * np.pi * np.cumsum(f) / SR)
    am = .5 + .5 * np.sign(np.sin(2 * np.pi * 8 * t))
    return fade(x * am * .12 * np.minimum(1, t / .3))


def S_tada():      # comemoração
    notes = [523, 659, 784, 1047]
    a = cat(*[tone(f, f, .09, 'sq', d=.15) * .22 for f in notes[:3]])
    ch = mix(*[tone(f, f, .9, 'sq', d=.35) * .14 for f in notes])
    return fade(cat(a, ch), 40)


def S_confete():   # papelzinho estourando
    return mix(S_pop2() * .6, cat(sil(.03), band(noise(.25), 1500, 6000) * env(int(SR * .25), .002, .05) * .4))


def S_whir(d=2.5):  # engrenagens
    n = int(SR * d); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 110 * t) * .5 + np.sin(2 * np.pi * 220 * t) * .25
    am = .6 + .4 * np.sin(2 * np.pi * 12 * t)
    return fade(x * am * .12 * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .4))


SONS = {k[2:]: v for k, v in globals().items() if k.startswith('S_')}


def gera(ep, narr, video=None):
    cfg = json.load(open(f'episodios/{ep}.sons.json'))
    dur = cfg['dur']
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', narr, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    nar = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    pk = np.percentile(np.abs(nar), 99.9); nar = nar / max(pk, 1e-6) * .85
    voz = np.zeros(int(SR * dur) + SR); fx = np.zeros_like(voz)
    for tv, a0, a1 in cfg['narracao']:
        seg = nar[int(a0 * SR):int(a1 * SR)]; i = int(tv * SR); voz[i:i + len(seg)] += seg[:len(voz) - i]
    for ev in cfg['eventos']:
        t, nome = ev[0], ev[1]; vol = ev[2] if len(ev) > 2 else 1.0; args = ev[3] if len(ev) > 3 else []
        x = SONS[nome](*args) * vol; i = int(t * SR)
        if i >= len(fx): continue
        fx[i:i + len(x)] += x[:len(fx) - i]
    fx *= cfg.get('fx_gain', .5)
    # abaixa os efeitos enquanto tem voz (ducking leve)
    e = np.abs(voz); k = int(SR * .15); e = np.convolve(e, np.ones(k) / k, 'same')
    duck = 1 - .35 * np.clip(e / .08, 0, 1)
    out = voz + fx * duck
    out = np.tanh(out * 1.1) * .95
    os.makedirs(f'out/{ep}', exist_ok=True); wav = f'out/{ep}/audio.wav'
    pcm = (np.clip(out[:int(SR * dur)], -1, 1) * 32767).astype('<i2')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', wav], input=pcm.tobytes(), check=True)
    print('OK', wav)
    if video:
        o = f'../renders/{ep}-com-voz.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', o], check=True)
        print('OK', o)


if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    gera(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
