import fetch from 'node-fetch';
import { ephoto360Buffer } from './ephoto360.js';
import { nyx, nyxChat } from './nyxApi.js';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const NB_UA = 'AMON-XMD/1.2 (WhatsApp Bot)';

function _cleanErr(e) {
  return new Error(e.type || e.code || e.name || 'request failed');
}

async function makeEffect(endpoint, text) {
  return ephoto360Buffer(endpoint, text);
}

const _NEKOS_BEST = new Set(['neko', 'waifu', 'husbando', 'kitsune', 'blush', 'smug', 'pat', 'hug', 'kiss', 'bite', 'happy', 'cry', 'dance', 'wave', 'poke', 'slap', 'cuddle', 'nom', 'punch', 'tickle', 'yeet', 'facepalm', 'bonk']);
const _ANIME_REMAP = { maid: 'waifu', miko: 'waifu', uniform: 'waifu', shinobu: 'neko', megumin: 'waifu', oppai: 'waifu' };

async function getAnime(endpoint) {
  const ep = _ANIME_REMAP[endpoint] || endpoint;
  const nbEp = _NEKOS_BEST.has(ep) ? ep : 'waifu';
  const res = await fetch(`https://nekos.best/api/v2/${nbEp}`, {
    headers: { 'User-Agent': NB_UA },
    timeout: 15000
  });
  if (!res.ok) throw new Error(`Anime fetch HTTP ${res.status}`);
  const d = await res.json();
  const url = d.results?.[0]?.url;
  if (!url) throw new Error('Anime fetch failed');
  return url;
}

async function getAI(endpoint, query) {
  try {
    return await nyxChat(String(query || ''));
  } catch (e) {
    throw _cleanErr(e);
  }
}

async function _faaNanoBanana(imageUrl, prompt) {
  const d = await nyx('/api/ai/nanobanana', { url: imageUrl, prompt }, { timeout: 120000 });
  const imgUrl = d?.output_url || d?.image_url || d?.result_url || d?.url || d?.image;
  if (!imgUrl) throw new Error('Nano-banana returned no image');
  return imgUrl;
}

async function makePhotoEdit(imageUrl, prompt) {
  return _faaNanoBanana(imageUrl, prompt);
}

async function makeRC(imageUrl, prompt) {
  return _faaNanoBanana(imageUrl, prompt);
}

async function enhanceImage(imageUrl) {
  return _faaNanoBanana(imageUrl, 'enhance to HD quality, upscale and sharpen details, keep the same image');
}

async function makeCanvas(imgUrl, title, type, text, watermark) {
  const res = await fetch(`https://apiii-xrina.my.id/canvas/fakedev?name=${encodeURIComponent(title || 'AMON-XMD')}&avatar=${encodeURIComponent(imgUrl)}`, {
    headers: { 'User-Agent': UA },
    timeout: 60000
  });
  if (!res.ok) throw new Error(`Canvas HTTP ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('image')) return await res.buffer();
  const d = await res.json().catch(() => null);
  const imgRes = d?.data?.url || d?.result?.url || d?.url;
  if (imgRes) {
    const ir = await fetch(imgRes, { headers: { 'User-Agent': UA }, timeout: 30000 });
    if (ir.ok) return await ir.buffer();
  }
  throw new Error(d?.message || 'Canvas generation failed');
}

async function makePDF(query) {
  throw new Error('PDF service unavailable');
}

async function makeSong(query) {
  throw new Error('AI song service unavailable');
}

export { makeEffect, getAnime, getAI, makePhotoEdit, enhanceImage, makeCanvas, makeRC, makePDF, makeSong };
