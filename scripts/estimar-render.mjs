#!/usr/bin/env node
// Estima quanto tempo o render de um episódio leva neste computador e na nuvem.
// Não instala nada, não envia dados e não altera arquivos. Precisa só do Node 18+.
//
//   node scripts/estimar-render.mjs --segundos 110
//   node scripts/estimar-render.mjs --segundos 110 --amostra-pc 0.12 --amostra-nuvem 0.34
//
// --amostra-pc e --amostra-nuvem: segundos por quadro medidos em uma amostra real (veja references/render.md).

import { execFileSync } from 'node:child_process';
import os from 'node:os';

// Segundos por quadro em UMA janela do navegador, 1080x1920. Só um ponto de partida:
// a cena manda mais que a máquina, então uma amostra medida sempre vale mais que isto.
const FAIXAS = {
  dedicada: { nome: 'placa de vídeo dedicada', min: 0.08, max: 0.3 },
  integrada: { nome: 'vídeo integrado', min: 0.15, max: 0.6 },
  semPlaca: { nome: 'só processador', min: 0.3, max: 1.2 },
};
const NUCLEOS_NUVEM = 4;
const MEMORIA_POR_JANELA_GB = 2;

function lerOpcoes(argumentos) {
  const opcoes = { segundos: 110, fps: 30 };
  for (let i = 0; i < argumentos.length; i += 2) {
    const nome = argumentos[i].replace(/^--/, '');
    const valor = Number(String(argumentos[i + 1]).replace(',', '.'));
    if (!['segundos', 'fps', 'janelas', 'amostra-pc', 'amostra-nuvem'].includes(nome) || !(valor > 0)) {
      console.error(`Opção inválida: ${argumentos[i]} ${argumentos[i + 1] ?? ''}`);
      process.exit(1);
    }
    opcoes[nome] = valor;
  }
  return opcoes;
}

function executar(comando, argumentos) {
  try {
    return execFileSync(comando, argumentos, { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

function listarPlacas() {
  if (process.platform === 'win32') {
    return executar('powershell', ['-NoProfile', '-Command', '(Get-CimInstance Win32_VideoController).Name']).split(/\r?\n/);
  }
  if (process.platform === 'darwin') {
    return [...executar('system_profiler', ['SPDisplaysDataType']).matchAll(/Chipset Model: (.+)/g)].map((m) => m[1]);
  }
  const nvidia = executar('nvidia-smi', ['--query-gpu=name', '--format=csv,noheader']).split('\n').filter(Boolean);
  if (nvidia.length) return nvidia;
  return [...executar('lspci', []).matchAll(/(?:VGA|3D|Display)[^:]*: (.+)/g)].map((m) => m[1]);
}

function classificar(placas) {
  const texto = placas.join(' | ');
  if (/nvidia|geforce|quadro|\brtx\b|\bgtx\b|radeon (rx|pro)|\barc\b.*\b[ab]\d{3}|apple m\d/i.test(texto)) return 'dedicada';
  if (/intel|iris|uhd|radeon|vega/i.test(texto)) return 'integrada';
  return 'semPlaca';
}

function calcularJanelas(nucleos, memoriaGb) {
  return Math.max(1, Math.min(4, Math.floor(nucleos / 2), Math.floor(memoriaGb / MEMORIA_POR_JANELA_GB)));
}

function formatar(segundos) {
  const minutos = Math.max(1, Math.round(segundos / 60));
  return minutos < 60 ? `${minutos} min` : `${Math.floor(minutos / 60)} h ${String(minutos % 60).padStart(2, '0')} min`;
}

function estimar(quadros, janelas, faixa, amostra) {
  if (amostra) return `${formatar((quadros * amostra) / janelas)} (medido na sua cena)`;
  return `de ${formatar((quadros * faixa.min) / janelas)} a ${formatar((quadros * faixa.max) / janelas)} (chute inicial)`;
}

const opcoes = lerOpcoes(process.argv.slice(2));
const quadros = Math.round(opcoes.segundos * opcoes.fps);
const nucleos = os.cpus().length;
const memoriaGb = Math.round(os.totalmem() / 1024 ** 3);
const placas = listarPlacas().map((placa) => placa.trim()).filter(Boolean);
const faixaPc = FAIXAS[classificar(placas)];
const janelasPc = opcoes.janelas ?? calcularJanelas(nucleos, memoriaGb);
const janelasNuvem = NUCLEOS_NUVEM / 2;

console.log(`Vídeo: ${opcoes.segundos} s a ${opcoes.fps} fps = ${quadros} quadros

Computador onde este script rodou
  Processador: ${os.cpus()[0]?.model.trim() ?? 'não identificado'} (${nucleos} threads)
  Memória: ${memoriaGb} GB
  Placa de vídeo: ${placas.join(', ') || 'não encontrada'} (${faixaPc.nome})

Estimativa de render
  a) Neste computador, ${janelasPc} janela(s): ${estimar(quadros, janelasPc, faixaPc, opcoes['amostra-pc'])}
  b) Na nuvem comum, sem placa, ${janelasNuvem} janelas: ${estimar(quadros, janelasNuvem, FAIXAS.semPlaca, opcoes['amostra-nuvem'])}`);

if (!opcoes['amostra-pc'] || !opcoes['amostra-nuvem']) {
  console.log('\nPara trocar o chute por um número real, renderize 60 quadros da sua cena e use --amostra-pc ou --amostra-nuvem.');
}
