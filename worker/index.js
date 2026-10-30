// Cloudflare Worker for the Gangneung Jungang Market guide.
//
// Two jobs:
//   1. Serve the static Astro build from the ASSETS binding for every
//      ordinary request (pages, images, manifest, service worker, …).
//   2. Answer GET /api/weather by fetching the forecast on the server and
//      caching it at the edge. Visitors therefore never call the upstream
//      weather service directly, and repeated page views stay fast and
//      gentle on the upstream without repeating the network call.
//
// The client uses the same-origin endpoint; Open-Meteo attribution is visible.

const MARKET = { lat: 37.7539884, lng: 128.8986105 };

function buildWeatherUrl() {
  const u = new URL('https://api.open-meteo.com/v1/forecast');
  u.searchParams.set('latitude', String(MARKET.lat));
  u.searchParams.set('longitude', String(MARKET.lng));
  u.searchParams.set(
    'current',
    'weather_code,temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_gusts_10m'
  );
  u.searchParams.set(
    'daily',
    'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max'
  );
  u.searchParams.set('timezone', 'Asia/Seoul');
  u.searchParams.set('forecast_days', '7');
  u.searchParams.set('wind_speed_unit', 'kmh');
  return u.toString();
}

async function handleWeather(request, ctx) {
  const apiUrl = buildWeatherUrl();
  const cache = caches.default;
  const cacheKey = new Request(apiUrl + '&guide_format=2');

  let response = await cache.match(cacheKey);
  if (response) {
    const headers = new Headers(response.headers);
    headers.set('X-Weather-Cache', 'HIT');
    return new Response(response.body, { status: response.status, headers });
  }

  let upstream;
  try {
    upstream = await fetch(apiUrl, {
      // Let Cloudflare's edge also cache the upstream response for ~30 min.
      cf: { cacheTtl: 1800, cacheEverything: true },
      headers: { 'User-Agent': 'gjm-market-guide/1.0' },
      signal: AbortSignal.timeout(10000),
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'weather_unavailable' }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  if (!upstream.ok) {
    return new Response(JSON.stringify({ error: 'weather_upstream_error' }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  let payload;
  try { payload = normalizeForecast(await upstream.json()); }
  catch { return new Response(JSON.stringify({error:'weather_invalid_payload'}), {status:502,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}}); }
  const headers = new Headers();
  headers.set('content-type', 'application/json; charset=utf-8');
  // Edge: serve cached for 15 min, allow revalidation up to 30 min.
  headers.set('cache-control', 'public, max-age=900, s-maxage=1800');
  headers.set('X-Weather-Cache', 'MISS');

  const out = new Response(JSON.stringify(payload), { status: upstream.status, headers });
  // Store a copy without blocking the response.
  ctx.waitUntil(cache.put(cacheKey, out.clone()));
  return out;
}

export function normalizeForecast(raw) {
  const currentKeys = ['weather_code','temperature_2m','apparent_temperature','relative_humidity_2m','precipitation','wind_speed_10m','wind_gusts_10m'];
  const dayKeys = ['weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','uv_index_max','wind_speed_10m_max'];
  if (!raw?.current || !raw?.daily || !Array.isArray(raw.daily.time) || raw.daily.time.length < 1) throw new Error('Missing forecast');
  if (!currentKeys.every(k=>typeof raw.current[k]==='number' && Number.isFinite(raw.current[k]))) throw new Error('Invalid current');
  const current = Object.fromEntries(currentKeys.map(k=>[k,raw.current[k]]));
  const daily = raw.daily.time.slice(0,7).map((date,i)=>{
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Invalid date');
    const day={date};
    for(const k of dayKeys){const value=raw.daily[k]?.[i];if(typeof value!=='number'||!Number.isFinite(value))throw new Error('Invalid day');day[k]=value;}
    return day;
  });
  return {current,daily};
}

export default {
 async fetch(request, env, ctx) {
   const url=new URL(request.url), head=request.method==='HEAD';
   if(url.hostname==='www.gnjungangmarket.com'||(url.hostname==='gnjungangmarket.com'&&url.protocol==='http:')){
     url.hostname='gnjungangmarket.com';url.protocol='https:';return new Response(null,{status:308,headers:{Location:url.href}});
   }
   if(url.pathname==='/api/weather'){
     if(request.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET'}});
     return handleWeather(request,ctx);
   }
   if(['GET','HEAD'].includes(request.method) && /^(?:\/(?:en|zh|ja))?\/index(?:\.html)?$/.test(url.pathname)){
     url.pathname=url.pathname.replace(/index(?:\.html)?$/,'');return new Response(null,{status:308,headers:{Location:url.href}});
   }
   const locale=['en','zh','ja'].includes(url.pathname.split('/')[1])?url.pathname.split('/')[1]:'';
   const errorAsset=(locale?'/'+locale:'')+'/404.html';
   const errorAlias=/^(?:\/(?:en|zh|ja))?\/404(?:\.html|\/)?$/.test(url.pathname);
   const response=await env.ASSETS.fetch(errorAlias ? new Request(new URL(errorAsset,url),{method:'GET'}):request);
   if(errorAlias||response.status===404){
     const errorResponse=errorAlias?response:await env.ASSETS.fetch(new Request(new URL(errorAsset,url),{method:'GET'}));
     const h=new Headers(errorResponse.headers);h.set('X-Robots-Tag','noindex');h.set('Cache-Control','no-store');
     return new Response(head?null:errorResponse.body,{status:404,headers:h});
   }
   return head?new Response(null,{status:response.status,headers:response.headers}):response;
 }
};
