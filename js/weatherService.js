import { CONFIG } from './config.js';

function handleErrors(res){
  if(!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export async function fetchCurrentByCity(city, units='metric'){
  const url = `${CONFIG.BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${CONFIG.KEY}`;
  const res = await fetch(url);
  return handleErrors(res);
}

export async function fetchForecastByCity(city, units='metric'){
  const url = `${CONFIG.BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${units}&appid=${CONFIG.KEY}`;
  const res = await fetch(url);
  return handleErrors(res);
}

export async function fetchByCoords(lat, lon, units='metric'){
  const url = `${CONFIG.BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${CONFIG.KEY}`;
  const res = await fetch(url);
  return handleErrors(res);
}
