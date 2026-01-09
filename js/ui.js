import { CONFIG } from './config.js';
import { addFavorite, removeFavorite, getFavorites, saveCache } from './storage.js';

const el = id=>document.getElementById(id);


export function showLoading(){
  el('spinner').classList.remove('hidden');
  el('loading').classList.add('hidden');
  el('error').classList.add('hidden');
}
export function hideLoading(){
  el('spinner').classList.add('hidden');
}

export function showError(msg){
  const e = el('error');
  e.textContent = msg;
  e.classList.remove('hidden');
  el('spinner').classList.add('hidden');
}

export function renderCurrent(data, units='metric'){
  const root = el('current');
  const tempUnit = units==='metric'?'°C':'°F';
  const html = `
    <div class="current-card-inner">
      <div class="current-header">
        <div>
          <h2>${data.name}, ${data.sys?.country || ''}</h2>
          <p class="muted">Last Updated: ${new Date(data.dt*1000).toLocaleString()}</p>
        </div>
        <div class="fav-actions">
          <button id="fav-btn" class="fav">☆ Save</button>
        </div>
      </div>
      <div class="current-main">
        <div class="icon"><span class="icon-${mapIcon(data.weather[0].main)}"></span></div>
        <div class="temp">
          <h3>${Math.round(data.main.temp)}${tempUnit}</h3>
          <p class="muted">Feels like ${Math.round(data.main.feels_like)}${tempUnit}</p>
        </div>
      </div>
      <div class="details">
        <p>${capitalize(data.weather[0].description)}</p>
        <p>Humidity: ${data.main.humidity}% • Wind: ${formatWind(data.wind)} • Pressure: ${data.main.pressure} hPa</p>
      </div>
    </div>
  `;
  root.innerHTML = html;
  const favBtn = document.getElementById('fav-btn');
  favBtn.addEventListener('click', ()=>{
    addFavorite(data.name);
    renderFavorites();
    favBtn.textContent = '✓ Saved';
    favBtn.disabled = true;
  });
  saveCache(data.name, data);
}

export function renderForecast(list, units='metric'){
  const container = document.getElementById('forecast');
  container.innerHTML = '';
  // group by day
  const days = {};
  list.forEach(item=>{
    const day = new Date(item.dt*1000).toLocaleDateString(undefined,{weekday:'short',day:'numeric'});
    if(!days[day]) days[day]=[];
    days[day].push(item);
  });
  Object.keys(days).slice(0,5).forEach(day=>{
    const samples = days[day];
    const temps = samples.map(s=>s.main.temp);
    const min = Math.round(Math.min(...temps));
    const max = Math.round(Math.max(...temps));
    const icon = samples[Math.floor(samples.length/2)].weather[0].main;
    const card = document.createElement('div');
    card.className='forecast-card';
    card.innerHTML = `<strong>${day}</strong><div class="icon icon-${mapIcon(icon)}"></div><div>${max} / ${min}</div>`;
    container.appendChild(card);
  });
}

export function renderFavorites(){
  const list = getFavorites();
  const root = document.getElementById('favorites-list');
  root.innerHTML = '';
  list.forEach(c=>{
    const li = document.createElement('li');
    li.textContent = c;
    li.addEventListener('click', ()=>{
      const ev = new CustomEvent('favorite-click',{detail:c});
      window.dispatchEvent(ev);
    });
    root.appendChild(li);
  });
}

function mapIcon(main){
  const key = (main||'').toLowerCase();
  if(key.includes('cloud')) return 'clouds';
  if(key.includes('rain')) return 'rain';
  if(key.includes('snow')) return 'snow';
  if(key.includes('mist')||key.includes('fog')) return 'mist';
  return 'sunny';
}

function formatWind(w){
  const dir = windDir(w.deg);
  return `${Math.round(w.speed)} m/s from ${dir}`;
}

function windDir(deg){
  const dirs=['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg/45)%8];
}

function capitalize(s){
  if(!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}
