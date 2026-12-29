import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Gem, RotateCcw, MapPin, Globe2, Clock3, ChevronRight, Search, X } from "lucide-react";
import bundledWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import ScrollFloat from "./reactBits/ScrollFloat";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const defaultCities = [
    { name: "Mumbai", region: "India", lat: 19.076, lng: 72.878 },
    { name: "Dubai", region: "UAE", lat: 25.205, lng: 55.271 },
    { name: "Bangkok", region: "Thailand", lat: 13.756, lng: 100.502 },
    { name: "Hong Kong", region: "Asia", lat: 22.319, lng: 114.169 },
    { name: "Shenzhen", region: "China", lat: 22.543, lng: 114.058 },
    { name: "Shanghai", region: "China", lat: 31.23, lng: 121.474 },
    { name: "Los Angeles", region: "USA", lat: 34.052, lng: -118.244 },
    { name: "New York", region: "USA", lat: 40.713, lng: -74.006 },
];
const zones = ["Asia/Kolkata","Asia/Dubai","Asia/Bangkok","Asia/Hong_Kong","Asia/Shanghai","Asia/Shanghai","America/Los_Angeles","America/New_York"];

const logoAssets = import.meta.glob(
    ["/resources/image/logo2.webp", "/resources/image/logo2.png"],
    { eager: true, query: "?url", import: "default" }
);
const defaultLogoSrc = logoAssets["/resources/image/logo2.webp"] ||
    logoAssets["/resources/image/logo2.png"] || "";

const PIN_WIDTH = 58;
const PIN_HEIGHT = 48;

function spread(points, width, height) {
    const placed = [];
    for (const [x, y] of points) {
        if (x < 0 || x > width || y < 0 || y > height) {
            placed.push([x, y]);
            continue;
        }

        const edge = Math.min(PIN_WIDTH / 2 + 4, width / 2);
        const top = Math.min(PIN_HEIGHT + 5, height / 2);
        const bottom = Math.max(top, height - 5);
        const clampX = value => Math.min(width - edge, Math.max(edge, value));
        const clampY = value => Math.min(bottom, Math.max(top, value));
        const fits = (a, b) => placed.every(([u, v]) =>
            Math.abs(u - a) >= PIN_WIDTH + 6 || Math.abs(v - b) >= PIN_HEIGHT + 5
        );

        let result = null;
        // Retain the geographical anchor whenever the logo has enough room.
        for (let n = 0; n < 1200; n++) {
            const distance = 15 * Math.sqrt(n);
            const a = clampX(x + distance * Math.cos(n * 2.4));
            const b = clampY(y + distance * Math.sin(n * 2.4));
            if (fits(a, b)) {
                result = [a, b];
                break;
            }
        }
        // Compact viewports with unusually many custom locations still retain every marker.
        placed.push(result || [clampX(x), clampY(y)]);
    }
    return placed;
}

function mixColors(a, b, amount) {
    const values = color => [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
    const left = values(a), right = values(b);
    return "#" + left.map((channel, i) =>
        Math.round(channel + (right[i] - channel) * amount).toString(16).padStart(2, "0")
    ).join("");
}

function getMapPalette(node) {
    const css = getComputedStyle(node);
    const ctx = document.createElement("canvas").getContext("2d");
    const get = (key, fallback) => {
        if (!ctx) return fallback;
        const raw = css.getPropertyValue("--color-" + key).trim();
        if (!raw) return fallback;
        const candidate = /^\d+(?:\.\d+)?(?:[\s,]+\d+(?:\.\d+)?){2}$/.test(raw)
            ? "rgb(" + raw + ")" : raw;
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = fallback;
        ctx.fillStyle = candidate;
        ctx.fillRect(0, 0, 1, 1);
        const rgba = ctx.getImageData(0, 0, 1, 1).data;
        return rgba[3] === 255
            ? "#" + Array.from(rgba.slice(0, 3)).map(v => v.toString(16).padStart(2, "0")).join("")
            : fallback;
    };

    const primary = get("primary", "#dabe63");
    const accent = get("accent", "#ae863c");
    const secondary = get("secondary", "#ded9cf");
    const heading = get("heading", "#1c1a16");
    const background = get("background", "#fcfbf8");
    const text = get("text", "#45413a");
    const land = mixColors("#f8f6ef", primary, 0.065);
    const water = mixColors("#d6e8ec", secondary, 0.12);
    const parks = mixColors("#dce7d0", primary, 0.13);
    const buildings = mixColors("#eee7dc", accent, 0.18);
    const gold = mixColors(accent, "#6f5428", 0.17);

    return { primary, accent, secondary, heading, background, text, land, water, parks, buildings, gold };
}

function applyMapPalette(map, palette) {
    for (const layer of map.getStyle()?.layers || []) {
        const source = layer["source-layer"];
        const id = layer.id.toLowerCase();
        try {
            if (layer.type === "background") {
                map.setPaintProperty(layer.id, "background-color", palette.land);
            } else if (layer.type === "fill") {
                if (source === "water") {
                    map.setPaintProperty(layer.id, "fill-color", palette.water);
                } else if (source === "building") {
                    map.setPaintProperty(layer.id, "fill-color", palette.buildings);
                } else if (source === "park" || (/park|grass|wood|forest|garden/.test(id) && ["landcover", "landuse"].includes(source))) {
                    map.setPaintProperty(layer.id, "fill-color", palette.parks);
                } else if (["landcover", "landuse"].includes(source) && /residential|urban|builtup/.test(id)) {
                    map.setPaintProperty(layer.id, "fill-color", mixColors(palette.land, palette.buildings, 0.35));
                }
            } else if (layer.type === "line" && source === "waterway") {
                map.setPaintProperty(layer.id, "line-color", palette.water);
            } else if (layer.type === "fill-extrusion") {
                map.setLayoutProperty(layer.id, "visibility", "none");
            }
        } catch (cause) {
            console.warn("[JK Sons MapLibre] Could not apply the brand color to", layer.id, cause);
        }
    }
}

function createLogoPin(city, source, onSelect) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "jk-logo-pin";
    button.title = "JK Sons · " + city.name;
    button.setAttribute("aria-label", "Show JK Sons in " + city.name);
    button.setAttribute("aria-pressed", "false");

    const card = document.createElement("span");
    card.className = "jk-logo-card";

    const fallback = document.createElement("span");
    fallback.className = "jk-logo-fallback";
    fallback.textContent = "JK SONS";
    card.appendChild(fallback);

    if (source) {
        const img = document.createElement("img");
        img.className = "jk-branch-logo";
        img.alt = "";
        img.draggable = false;
        img.hidden = true;
        img.onload = () => {
            img.hidden = false;
            fallback.hidden = true;
        };
        img.onerror = () => {
            img.hidden = true;
            fallback.hidden = false;
        };
        card.appendChild(img);
        img.src = source;
    }

    button.appendChild(card);
    button.onclick = onSelect;
    return button;
}

function CityList({cities,active,choose,reduce}) {
    const list=useRef(null);
    const [now,setNow]=useState(null);
    const [query,setQuery]=useState("");
    const filtered=cities.map((city,index)=>({city,index})).filter(({city})=>
        `${city.name} ${city.region}`.toLowerCase().includes(query.trim().toLowerCase()));
    useEffect(()=>{
        setNow(new Date());
        const timer=setInterval(()=>setNow(new Date()),10000);
        return ()=>clearInterval(timer);
    },[]);
    useEffect(()=>{
        const el=list.current;
        const item=el?.querySelector(`[data-city-index="${active}"]`);
        if(!item)return;
        el.scrollTo({left:item.offsetLeft-(el.clientWidth-item.offsetWidth)/2,
            top:item.offsetTop-(el.clientHeight-item.offsetHeight)/2,behavior:reduce?"auto":"smooth"});
    },[active,reduce,cities,query]);
    return <>
        <div className="px-4 pb-3">
            <label className="flex items-center gap-2 rounded-lg border border-secondary bg-background px-3 py-2.5 focus-within:border-accent">
                <Search size={15} className="shrink-0 text-accent"/>
                <input aria-label="Search cities" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a city..." className="min-w-0 w-full bg-transparent text-xs text-heading outline-none placeholder:text-text/60"/>
            </label>
        </div>
        <div ref={list} role="group" aria-label="Select a city" className="relative flex min-h-0 snap-x gap-2 overflow-x-auto px-4 pb-4 lg:flex-1 lg:snap-none lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto">
            {filtered.map(({city:c,index:i})=><button key={c.name+i} data-city-index={i} type="button" aria-pressed={active===i} onClick={()=>choose(i)}
                className={focus+" group relative flex min-h-[72px] min-w-[210px] shrink-0 snap-start items-center gap-3 overflow-hidden rounded-xl border p-3 text-left transition-colors lg:w-full lg:min-w-0 "+(active===i?"border-accent bg-primary/15":"border-secondary/60 bg-background hover:border-primary hover:bg-primary/5")}>
                {active===i && <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-accent"/>}
                <span className={"grid h-9 w-9 shrink-0 place-items-center rounded-full border "+(active===i?"border-accent bg-primary/20 text-accent":"border-secondary bg-secondary/15 text-accent")}><MapPin size={16} aria-hidden="true"/></span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-lg leading-tight text-heading">{c.name}</span>
                    <span className="mt-1 block truncate text-[11px] text-text">{c.region}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1"><span className="flex items-center gap-1"><Clock3 size={11} className="text-accent"/><Clock city={c} now={now}/></span><ChevronRight size={14} className="text-accent"/></span>
            </button>)}
            {!filtered.length && <p className="px-2 py-5 text-sm text-text">No matching cities.</p>}
        </div>
    </>;
}

function Clock({city,now}) {
    const zone=city.timeZone || zones[defaultCities.findIndex(c=>c.name===city.name)];
    if (!zone || !now) return null;
    try {
        return <span title="Local time" className="text-xs tabular-nums text-text">{now.toLocaleTimeString("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit"})}</span>;
    } catch { return null; }
}

function CityInfo({city, close, reduce}) {
    const [now,setNow] = useState(() => new Date());
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 10000);
        const dismiss = event => {
            if (event.key === "Escape" && !event.defaultPrevented) close();
        };
        document.addEventListener("keydown", dismiss);
        return () => {
            clearInterval(timer);
            document.removeEventListener("keydown", dismiss);
        };
    }, [close]);
    const coordinate = (value,positive,negative) =>
        Math.abs(value).toFixed(3) + "° " + (value < 0 ? negative : positive);
    const zone = city.timeZone || zones[defaultCities.findIndex(c => c.name === city.name)];
    return (
        <motion.section aria-label={city.name + " information"}
            initial={reduce ? false : {opacity:0,y:12}}
            animate={{opacity:1,y:0}} transition={{duration:reduce ? 0 : .26}}
            className="absolute bottom-8 left-3 z-10 max-h-[48%] w-[calc(100%-1.5rem)] max-w-[320px] overflow-y-auto overscroll-contain rounded-2xl border border-primary/60 bg-background px-4 py-3 text-heading shadow-xl sm:bottom-10 sm:left-5">
            <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/50 bg-primary/10 text-accent">
                    <Gem size={17} aria-hidden="true"/>
                </span>
                <div className="min-w-0 flex-1 break-words">
                    <h3 className="font-serif text-xl leading-tight">{city.name}</h3>
                    {city.region && <p className="text-xs text-text">{city.region}</p>}
                </div>
                <button type="button" aria-label="Close city information" onClick={close}
                    className={focus+" grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-primary/15"}>
                    <X size={18}/>
                </button>
            </div>
            <p className="mt-2 flex items-center gap-2 text-xs tabular-nums text-text">
                <MapPin size={14} className="shrink-0 text-accent" aria-hidden="true"/>
                {coordinate(city.lat,"N","S")} · {coordinate(city.lng,"E","W")}
            </p>
            {city.address && <p className="mt-2 break-words text-xs text-text">{city.address}</p>}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-secondary pt-2 text-xs">
                {zone && <span className="flex items-center gap-1.5"><Clock3 size={13} className="text-accent"/> Local time <Clock city={city} now={now}/></span>}
                <a href={`https://www.openstreetmap.org/?mlat=${city.lat}&mlon=${city.lng}#map=16/${city.lat}/${city.lng}`}
                    target="_blank" rel="noopener noreferrer"
                    className={focus+" inline-flex items-center gap-1 py-1 font-semibold hover:underline"}>
                    Open map <ArrowUpRight size={14}/>
                </a>
            </div>
        </motion.section>
    );
}

function watchMapHealth(map, update) {
    let disposed = false;
    let initialTimer;
    let errorTimer;
    let lastError = null;
    let ready = false;
    let contextLost = false;

    function hasMapContent() {
        try {
            const style = map.getStyle();
            if (!style?.layers || !style?.sources) return false;
            const visible = style.layers.filter(layer =>
                layer.source &&
                style.sources[layer.source]?.type === "vector" &&
                layer.type !== "fill-extrusion" &&
                layer.layout?.visibility !== "none"
            ).map(layer => layer.id);
            return visible.length > 0 &&
                map.queryRenderedFeatures({ layers: visible }).length > 0;
        } catch {
            return false;
        }
    }

    function clearTimers() {
        clearTimeout(initialTimer);
        clearTimeout(errorTimer);
        initialTimer = errorTimer = undefined;
    }

    function recover() {
        if (disposed || contextLost) return;
        clearTimers();
        lastError = null;
        ready = true;
        update({ loading: false, error: "" });
    }

    function assessFailure() {
        errorTimer = undefined;
        if (disposed) return;
        if (contextLost) {
            update({ loading: false, error: "The graphics context was lost. Retry the map." });
            return;
        }
        if (hasMapContent()) {
            recover();
            return;
        }
        // A fully loaded, intentionally empty ocean viewport is valid.
        if (ready && !lastError && map.isStyleLoaded() && map.areTilesLoaded()) {
            recover();
            return;
        }
        clearTimers();
        const status = lastError?.status;
        const providerUnavailable = status === 429 || (status >= 500 && status <= 599);
        const styleUnavailable = !map.getStyle()?.layers?.length;
        const workerUnavailable = /worker.*(?:failed|load|blocked|url)|(?:failed|blocked).*worker/i.test(String(lastError?.message ?? lastError ?? ""));
        const message = workerUnavailable
            ? "The MapLibre worker could not load. Check the worker URL in the browser console."
            : navigator.onLine === false
            ? "You appear to be offline. Reconnect and retry the map."
            : providerUnavailable
                ? "The map service is temporarily unavailable. Please retry shortly."
                : styleUnavailable
                    ? "The street-map style could not load. Check your connection and retry."
                    : "The map tiles have not loaded. Check your connection and retry.";
        update({ loading: false, error: message });
    }

    function onError(event) {
        console.warn("[JK Sons MapLibre]", event.error ?? event);
        lastError = event.error ?? event;
        if (disposed || contextLost) return;
        // Allow transient tile, sprite and glyph requests time to recover.
        if (errorTimer === undefined) errorTimer = setTimeout(assessFailure, 7000);
    }

    function onLoad() {
        if (!lastError || hasMapContent()) recover();
    }

    function onIdle() {
        if (contextLost || disposed || (ready && !lastError)) return;
        if (hasMapContent()) {
            recover();
        } else if (lastError && errorTimer === undefined) {
            errorTimer = setTimeout(assessFailure, 7000);
        }
    }

    function onContextLost() {
        contextLost = true;
        clearTimers();
        update({ loading: false, error: "The graphics context was lost. Retry the map." });
    }

    function onContextRestored() {
        contextLost = false;
        lastError = null;
        ready = false;
        update({ loading: true, error: "" });
        initialTimer = setTimeout(assessFailure, 20000);
    }

    map.on("error", onError);
    map.on("load", onLoad);
    map.on("idle", onIdle);
    map.on("webglcontextlost", onContextLost);
    map.on("webglcontextrestored", onContextRestored);
    initialTimer = setTimeout(assessFailure, 20000);

    return () => {
        disposed = true;
        clearTimers();
        map.off("error", onError);
        map.off("load", onLoad);
        map.off("idle", onIdle);
        map.off("webglcontextlost", onContextLost);
        map.off("webglcontextrestored", onContextRestored);
    };
}

export default function GlobalPresence({locations, logoSrc = defaultLogoSrc}) {
    const reduce=useReducedMotion();
    const [lines,setLines]=useState(true);
    const pending=useRef(null);
    const host=useRef(null);
    const mapInView = useInView(host, { once: true, margin: "200px" });
    const controls=useRef(null);
    const [active,setActive]=useState(null);
    const [{loading,error},setStatus]=useState({loading:true,error:""});
    const [retry,setRetry]=useState(0);
    const cities=useMemo(()=>{
        const valid=Array.isArray(locations) ? locations.filter(c=>c?.name && c.lat!=null && c.lng!=null &&
            String(c.lat).trim() && String(c.lng).trim() && Math.abs(+c.lat)<=85 && Math.abs(+c.lng)<=180) : [];
        return valid.length ? valid.map(c=>({...c,lat:+c.lat,lng:+c.lng})) : defaultCities;
    },[locations]);
    const city=cities[active];
    const [infoOpen,setInfoOpen]=useState(false);
    const closeInfo=React.useCallback(()=>setInfoOpen(false),[]);
    const choose=i=>{
        setInfoOpen(i!==null);
        pending.current=i;
        setActive(i);
        controls.current?.show(i);
    };

    useEffect(()=>{
        if (!mapInView) return;

        let stopped=false, map, observer, stopHealth;
        if(!cities[pending.current]) {pending.current=null;setActive(null);}
        setStatus({loading:true,error:""});
        Promise.all([
            import("maplibre-gl"),
            import("maplibre-gl/dist/maplibre-gl.css"),
        ]).then(([module])=>{
            if(stopped) return;
            const ml=module.default || module;
            const configureWorker=module.setWorkerUrl || ml.setWorkerUrl;
            if(typeof configureWorker!=="function"){
                throw new Error("MapLibre setWorkerUrl API is unavailable.");
            }

            const publicWorker=import.meta.env.VITE_MAPLIBRE_WORKER_URL?.trim();
            const workerUrl=publicWorker
                ? new URL(publicWorker,window.location.origin)
                : new URL(bundledWorkerUrl,import.meta.url);
            const version=(module.getVersion || ml.getVersion)?.();
            if(publicWorker && version) workerUrl.searchParams.set("v",version);
            configureWorker(workerUrl.href);
            console.info("[JK Sons MapLibre] Worker URL:",workerUrl.href);

            const node=host.current;
            const palette=getMapPalette(node);
            for (const [key, color] of Object.entries(palette)) {
                node.style.setProperty("--jk-" + key, color);
            }
            map=new ml.Map({
                container:node,center:[0,20],zoom:0,minZoom:-2,maxZoom:19,
                renderWorldCopies:false,dragRotate:false,pitchWithRotate:false,maxPitch:0,touchPitch:false,doubleClickZoom:false,
                style:"https://tiles.openfreemap.org/styles/liberty"
            });
            stopHealth=watchMapHealth(map,status=>{
                if(!stopped) setStatus(previous=>
                    previous.loading===status.loading && previous.error===status.error ? previous : status
                );
            });
            map.scrollZoom.enable();
            map.once("load", () => {
                if (!stopped) applyMapPalette(map, palette);
            });
            map.addControl(new ml.FullscreenControl({container:node.parentElement}),"top-right");
            map.touchZoomRotate.disableRotation();
            map.addControl(new ml.NavigationControl({showCompass:false}),"top-right");
            const coords=cities.map(c=>[c.lng,c.lat]);
            const hub=Math.max(0,cities.findIndex(c=>c.name==="Mumbai"));

            let selected=null;
            const fit=()=>{
                const w=node.clientWidth;
                if(!w || !node.clientHeight)return;
                const zoom=Math.log2(w/512);
                map.jumpTo({center:[0,15],zoom:Math.max(-2,zoom),pitch:0,bearing:0});
            };
            const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
            svg.setAttribute("aria-hidden","true");
            svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
            map.getCanvasContainer().appendChild(svg);
            const path=(cls)=>{
                const el=document.createElementNS(svg.namespaceURI,"path");
                el.setAttribute("class",cls);
                el.setAttribute("fill","none");
                el.setAttribute("stroke",cls==="jk-route"?palette.gold:palette.accent);
                el.setAttribute("stroke-width",cls==="jk-route"?"2":"1");
                el.setAttribute("stroke-dasharray",cls==="jk-route"?"7 7":"none");
                svg.appendChild(el);
                return el;
            };
            const pins=cities.map((c,i)=>{
                const button=createLogoPin(c,logoSrc,()=>choose(i));
                const marker=new ml.Marker({element:button,anchor:"bottom"}).setLngLat(coords[i]).addTo(map);
                return {marker,button,route:path("jk-route"),leader:path("jk-leader")};
            });
            // A short gold streak follows the same curve as each dashed route.
            for (const pin of pins) {
                pin.trace = path("jk-trace");
                pin.trace.setAttribute("pathLength", "100");
                pin.trace.setAttribute("stroke-dasharray", "16 100");
                pin.trace.setAttribute("stroke-width", "3.5");
                pin.trace.setAttribute("stroke-linecap", "round");
            }
            function arrange(){
                const overview=map.getZoom()<11;
                svg.style.display=overview?"":"none";
                const points=coords.map(c=>map.project(c));
                const positions=overview
                    ? spread(points.map(p=>[p.x,p.y]),node.clientWidth,node.clientHeight)
                    : points.map(p=>[p.x,p.y]);
                const start=points[hub];
                pins.forEach(({marker,button,route,leader},i)=>{
                    const {x,y}=points[i];
                    const [a,b]=positions[i] || [x,y];
                    marker.setOffset(overview?[a-x,b-y]:[0,0]);
                    button.classList.toggle("is-selected",selected===i);
                    button.setAttribute("aria-pressed",String(selected===i));
                    button.style.zIndex=selected===i?"2":"";
                    if(!overview)return;
                    leader.setAttribute("d","M"+x+" "+y+"L"+a+" "+b);
                    const bend=Math.min(110,Math.abs(start.x-x)*.33);
                    route.setAttribute("d","M"+start.x+" "+start.y+"Q"+(start.x+x)/2+" "+((start.y+y)/2-bend)+" "+x+" "+y);
                    pins[i].trace.setAttribute("d",route.getAttribute("d"));
                    route.style.opacity=selected===null || selected===i || selected===hub ? ".95":".25";
                });
            }
            map.on("move",arrange);
            fit();
            arrange();
            controls.current={show(i){
                selected=i;
                if(i===null) {
                    map.stop();
                    fit();
                }
                arrange();
                // Reset even on a repeated click, without changing the camera.
                for (const {button,trace} of pins) {
                    button.classList.remove("jk-pulse");
                    trace.classList.remove("jk-draw");
                }
                if(i===null || reduce || !pins[i]) return;
                void node.offsetWidth;
                pins[i].button.classList.add("jk-pulse");
                pins.forEach(({trace},index)=>{
                    if(index!==hub && (i===hub || i===index)) trace.classList.add("jk-draw");
                });
            }};
            if(pending.current!==null) controls.current.show(pending.current);
            observer=new ResizeObserver(()=>{
                map.resize();
                if(map.getZoom()<2) fit();
                arrange();
            });
            observer.observe(node);
        }).catch(cause=>{
            console.error("[JK Sons MapLibre] Initialization failed:",cause);
            if(stopped) return;
            stopHealth?.();
            observer?.disconnect();
            map?.remove();
            map=undefined;
            controls.current=null;
            setStatus({loading:false,error:"The map could not start. Retry or open a city map directly."});
        });
        return ()=>{stopped=true;observer?.disconnect();stopHealth?.();controls.current=null;map?.remove()};
    },[cities,reduce,retry,logoSrc,mapInView]);

    return <MotionConfig reducedMotion="user">
        <section id="sustainability" aria-label="JK Sons global presence" className="jk-network bg-background py-12 text-text lg:py-20" data-routes={lines}>
            <style>{`
                .jk-map-frame:fullscreen .maplibregl-map{height:100%}
                .jk-network .maplibregl-map{background:var(--jk-water,#d6e8ec);font-family:inherit}
                .jk-network .jk-logo-pin{display:flex;align-items:center;justify-content:center;width:44px;height:44px;cursor:pointer;padding:0;border:0;background:transparent;isolation:isolate}
                .jk-network .jk-logo-card{position:relative;display:grid;place-items:center;width:36px;height:26px;padding:0;border:0;background:transparent;box-shadow:none;box-sizing:border-box;transition:filter .2s,transform .2s}
                .jk-network .jk-logo-card::after{display:none}
                .jk-network .jk-branch-logo{position:relative;z-index:1;display:block;width:100%;height:26px;object-fit:contain;pointer-events:none;background:transparent;filter:drop-shadow(0 1px 2px #27201555)}
                .jk-network .jk-logo-fallback{position:relative;z-index:1;font-family:Georgia,serif;font-size:9px;font-weight:700;color:var(--jk-heading,#1c1a16);white-space:nowrap;pointer-events:none}
                .jk-network .jk-logo-card [hidden]{display:none!important}
                .jk-network .jk-logo-pin:hover .jk-logo-card,.jk-network .jk-logo-pin:focus-visible .jk-logo-card,.jk-network .jk-logo-pin.is-selected .jk-logo-card{transform:scale(1.06);filter:drop-shadow(0 0 3px var(--jk-primary,#dabe63))}
                .jk-network .jk-logo-pin:focus-visible{outline:2px solid var(--jk-heading,#1c1a16);outline-offset:3px;border-radius:4px}
                .jk-network .jk-logo-pin::before,.jk-network .jk-logo-pin::after{
                    content:"";position:absolute;pointer-events:none;left:50%;top:50%;
                    width:40px;height:40px;border-radius:50%;opacity:0;
                    transform:translate(-50%,-50%);border:2px solid var(--jk-gold);
                }
                .jk-network .jk-logo-pin.is-selected::before{
                    opacity:1;box-shadow:0 0 14px var(--jk-primary),inset 0 0 8px var(--jk-primary);
                }
                .jk-network .jk-trace{opacity:0;pointer-events:none;stroke:var(--jk-primary)}
                .jk-network[data-routes="false"] .jk-trace{display:none}
                @media(prefers-reduced-motion:no-preference){
                    .jk-network .jk-pulse::after{animation:jk-ripple .78s ease-out 2}
                    .jk-network .jk-trace.jk-draw{animation:jk-draw 1.05s ease-in-out}
                }
                @keyframes jk-ripple{
                    from{opacity:1;transform:translate(-50%,-50%) scale(.65)}
                    to{opacity:0;transform:translate(-50%,-50%) scale(2.25)}
                }
                @keyframes jk-draw{
                    0%{stroke-dashoffset:16;opacity:0}
                    12%,85%{opacity:1}
                    100%{stroke-dashoffset:-100;opacity:0}
                }
                .jk-network .jk-route{animation:jk-flow 2s linear infinite}
                .jk-network[data-routes="false"] .jk-route{display:none}
                @keyframes jk-flow{to{stroke-dashoffset:-28}}
                @media(prefers-reduced-motion:reduce){.jk-network .jk-route{animation:none}.jk-network .jk-logo-card{transition:none}}
            `}</style>
            <header className="mx-auto mb-7 flex max-w-[1600px] flex-wrap items-end justify-between gap-6 px-5 md:px-12">
                <div>
                    <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.21em] text-heading"><Gem size={18} className="text-accent"/> JK Sons · Global presence</p>
                    <h2 className="font-serif text-[clamp(2.3rem,5vw,5rem)] leading-tight tracking-tight text-heading">
                        {reduce?"Our global network":<ScrollFloat>Our global network</ScrollFloat>}
                    </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                    <button type="button" aria-pressed={lines} onClick={()=>setLines(v=>!v)} className={focus+" flex items-center gap-2 px-2 py-3 text-heading"}>
                        <span className={"h-2 w-2 rounded-full "+(lines?"bg-accent":"bg-secondary")}/>{lines?"Hide routes":"Show routes"}
                    </button>
                </div>
            </header>
            <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-12">
                <div className="grid overflow-hidden rounded-2xl border border-secondary bg-background shadow-sm lg:grid-cols-[minmax(285px,27%)_minmax(0,1fr)]">
                    <aside className="flex min-w-0 flex-col bg-secondary/10 lg:h-[640px] lg:border-r lg:border-secondary" aria-label="JK Sons locations">
                        <div className="relative mb-4 overflow-hidden bg-white px-5 py-5 text-white">
                            <Globe2 aria-hidden="true" size={130} strokeWidth={0.45} className="pointer-events-none absolute -right-8 -top-8 text-primary/25"/>
                            <p className="relative mb-2 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.24em] text-primary"><span className="h-1.5 w-1.5 rotate-45 bg-primary"/> Global network</p>
                            <div className="relative flex flex-wrap items-center justify-between gap-3">
                                <div><h3 className="font-serif text-2xl leading-tight">Our locations</h3><p className="mt-1 text-xs text-black/70">{cities.length} cities worldwide</p></div>
                                <button type="button" onClick={()=>choose(null)} className={focus+" flex items-center gap-1.5 rounded-full border border-primary/50 px-3 py-2 text-[10px] font-semibold text-primary hover:bg-primary/15"}><RotateCcw size={12}/> Show all</button>
                            </div>
                        </div>
                        <CityList cities={cities} active={active} choose={choose} reduce={reduce}/>
                        <div className="hidden items-center gap-2 border-t border-secondary px-4 py-3 text-[10px] uppercase tracking-wider text-text lg:flex"><span className="h-1.5 w-1.5 rounded-full bg-accent"/> Select a city to explore</div>
                    </aside>
                    <div className="jk-map-frame relative isolate min-w-0 border-t border-secondary lg:border-0">
                        <div ref={host} className="h-[360px] w-full sm:h-[470px] lg:h-[640px]" role="region" aria-label="Interactive street map of JK Sons cities" aria-busy={loading}/>
                        {city && infoOpen && (
                            <CityInfo key={active} city={city} close={closeInfo} reduce={reduce}/>
                        )}
                        {loading && <div role="status" className="pointer-events-none absolute left-4 top-4 z-10 rounded-md border border-secondary bg-background/95 px-3 py-2 text-xs font-medium text-heading shadow-sm">
                            Loading street map…
                        </div>}
                    </div>
                </div>
                {error && <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-secondary bg-secondary/10 p-3">
                    <p role="status" className="text-sm">{error}</p>
                    <button type="button" onClick={()=>setRetry(value=>value+1)} className={focus+" inline-flex items-center gap-2 rounded-full border border-accent px-4 py-2 text-xs font-semibold text-heading hover:bg-primary/15"}>
                        <RotateCcw size={14}/> Retry map
                    </button>
                </div>}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <motion.p key={active??"all"} aria-live="polite" initial={{opacity:0}} animate={{opacity:1}} className="text-sm">
                        {city?city.name+" · City center":"Select a city to highlight its location on the map."}
                    </motion.p>
                    <a href={city?`https://www.openstreetmap.org/?mlat=${city.lat}&mlon=${city.lng}#map=16/${city.lat}/${city.lng}`:"/contact/#global"}
                        target={city?"_blank":undefined} rel="noopener noreferrer"
                        className={focus+" inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-heading"}>
                        {city?"Open city map":"Contact JK Sons"}<ArrowUpRight size={16}/>
                    </a>
                </div>
            </div>
        </section>
    </MotionConfig>;
}
