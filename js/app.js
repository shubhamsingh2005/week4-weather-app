import { CONFIG } from './config.js';
import * as svc from './weatherService.js';
import * as ui from './ui.js';
import { loadCache } from './storage.js';

const el = id=>document.getElementById(id);
let units = 'metric';
let lastCity = null;

async function init(){
  ui.renderFavorites();
  bindEvents();
  const city = CONFIG.DEFAULT_CITY;
  await loadCity(city);
}

function bindEvents(){
  el('search-btn').addEventListener('click', onSearch);
  el('unit-c').addEventListener('click', ()=>setUnits('metric'));
  el('unit-f').addEventListener('click', ()=>setUnits('imperial'));
  el('theme-toggle').addEventListener('click', toggleTheme);
  el('use-location').addEventListener('click', useLocation);
  window.addEventListener('favorite-click', e=>{
    loadCity(e.detail);
  });
}

async function onSearch(){
  const q = el('search-input').value.trim();
  if(!q) return;
  await loadCity(q);
}

async function setUnits(u){
  units = u;
  document.getElementById('unit-c').classList.toggle('active', u==='metric');
  document.getElementById('unit-f').classList.toggle('active', u==='imperial');
  document.getElementById('unit-c').setAttribute('aria-pressed', u==='metric');
  document.getElementById('unit-f').setAttribute('aria-pressed', u==='imperial');
  // If there's a last loaded city, reload data in new units
  if(lastCity) await loadCity(lastCity);
}

async function useLocation(){
  if(!navigator.geolocation){
    ui.showError('Geolocation not supported');
    return;
  }
  navigator.geolocation.getCurrentPosition(async pos=>{
    try{
      ui.showLoading();
      const data = await svc.fetchByCoords(pos.coords.latitude,pos.coords.longitude, units);
      lastCity = data.name;
      ui.renderCurrent(data, units);
    }catch(err){
      ui.showError(err.message);
    }finally{ui.hideLoading();}
  },err=>{ui.showError(err.message)})
}

async function loadCity(city){
  ui.showLoading();
  lastCity = city;
  try{
    const cached = loadCache(city);
    if(cached){
      ui.renderCurrent(cached, units);
    }else{
      const current = await svc.fetchCurrentByCity(city, units);
      ui.renderCurrent(current, units);
    }
    const forecast = await svc.fetchForecastByCity(city, units);
    ui.renderForecast(forecast.list, units);
  }catch(err){
    ui.showError(err.message);
  }finally{
    ui.hideLoading();
  }
}

function applyThemeFromTime(){
  try{
    const hour = new Date().getHours();
    if(hour >= 18 || hour < 6) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }catch(e){}
}

function toggleTheme(){
  document.body.classList.toggle('dark');
}

async function start(){
  applyThemeFromTime();
  if(!CONFIG.KEY){
    ui.showError('API key not set. Copy .env.example → .env, add OPENWEATHER_KEY, then run the dev server.');
    console.error('Missing OPENWEATHER_KEY. Check http://localhost:3000/env.js to see injected values.');
    return;
  }
  await init();
}

start();
