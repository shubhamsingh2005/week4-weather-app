const KEY_CACHE = 'weather_cache_v1';
const KEY_FAV = 'weather_favorites';

export function saveCache(city, data){
  const all = JSON.parse(localStorage.getItem(KEY_CACHE) || '{}');
  all[city.toLowerCase()] = {ts:Date.now(), data};
  localStorage.setItem(KEY_CACHE, JSON.stringify(all));
}

export function loadCache(city, maxAge=1000*60*10){
  const all = JSON.parse(localStorage.getItem(KEY_CACHE) || '{}');
  const entry = all[city.toLowerCase()];
  if(!entry) return null;
  if(Date.now() - entry.ts > maxAge) return null;
  return entry.data;
}

export function getFavorites(){
  return JSON.parse(localStorage.getItem(KEY_FAV) || '[]');
}

export function addFavorite(city){
  const fav = getFavorites();
  if(!fav.includes(city)) fav.push(city);
  localStorage.setItem(KEY_FAV, JSON.stringify(fav));
}

export function removeFavorite(city){
  const fav = getFavorites().filter(c=>c!==city);
  localStorage.setItem(KEY_FAV, JSON.stringify(fav));
}
