const fs=require("fs"), vm=require("vm"), assert=require("assert");
const M=require("./mock_premiere.js");
const src=fs.readFileSync(__dirname+"/../CutCake/jsx/host.jsx","utf8");
function load(seq){ const {app,jobs,bin}=M.makeApp(seq); const ctx={app, Time:M.Time, Sequence:{CAPTION_FORMAT_SUBTITLE:"sub"}, ExternalObject:function(){}, CSXSEvent:function(){ this.dispatch=()=>{}; }, Math, Object, String, Number, isFinite}; vm.createContext(ctx); vm.runInContext(src, ctx); return {ctx, jobs, bin}; }
let pass=0; const ok=(c,m)=>{ assert.ok(c,m); pass++; };

// ---- 1. jobs: sem selecao usa A1; com In/Out
{
  const v=new M.Clip({name:"v", start:0,end:600,inPoint:100,media:"C:/a.mp4"});
  const a=new M.Clip({name:"a", mediaType:"Audio", start:0,end:600,inPoint:100,media:"C:/a.mp4"});
  const seq=new M.Seq({video:[[v]], audio:[[a]], endSec:600});
  const {ctx}=load(seq);
  let r=JSON.parse(ctx.cc_getJobs(true)); ok(r.jobs.length===1 && r.from==="A1" && r.range===null, "jobs A1");
  seq.inP=10; seq.outP=70; r=JSON.parse(ctx.cc_getJobs(true)); ok(r.range[0]===10 && r.range[1]===70, "range");
  v.selected=true; a.selected=true; r=JSON.parse(ctx.cc_getJobs(false)); ok(r.jobs.length===1 && r.from==="seleção", "dedupe v+a");
}
// ---- 2. marcadores
{
  const seq=new M.Seq({video:[[]], endSec:300}); const {ctx}=load(seq);
  let r=JSON.parse(ctx.cc_addMarkers({sequenceId:"seq1", color:0, items:[{start:10,end:50,name:"Corte 1 • 87%",comment:"x\n[CutCake]"},{start:80,end:120,name:"Corte 2",comment:"[CutCake]"}]}));
  ok(r.count===2, "add markers");
  seq.markers.createMarker(5).name="ponto";
  r=JSON.parse(ctx.cc_getMarkers({sequenceId:"seq1", color:0, durationOnly:true})); ok(r.markers.length===2 && r.points===1 && r.markers[0].end===50, "get markers");
  seq.inP=200; seq.outP=230; r=JSON.parse(ctx.cc_markRange({color:4, name:"Zoom {n}", comment:""})); ok(r.name==="Zoom 1" && r.end===230, "mark range");
  r=JSON.parse(ctx.cc_clearMarkers({sequenceId:"seq1", tag:"[CutCake]"})); ok(r.count===2 && seq.markers.list.length===2, "clear markers");
}
// ---- 3. zoom: clipe trackeado pelo GTA (position X com keyframes, escala 177.8)
{
  const c=new M.Clip({name:"cam", start:20, end:80, inPoint:300, media:"C:/a.mp4"});
  const mo=c.components[1].properties; const pos=mo[0], sc=mo[1];
  sc.setValue(177.8); pos.setTimeVarying(true);
  for(let t=0;t<=60;t+=2){ pos.addKey(300+t); pos.setValueAtKey(300+t,[0.5+0.2*Math.sin(t/7),0.5]); }
  const g=new M.Clip({name:"legenda", start:30, end:32, media:""}); // grafico em V2 nao conta
  const seq=new M.Seq({video:[[c],[g]], endSec:100}); const {ctx}=load(seq);
  const m=seq.markers.createMarker(30); m.end=40; m.color=4;
  let r=JSON.parse(ctx.cc_applyZoom({sequenceId:"seq1", color:4, amount:0.2, ramp:0.5, focusY:0.5}));
  ok(r.count===1 && r.keys>10, "zoom aplicado "+JSON.stringify(r));
  const mid = 300+35-20; ok(Math.abs(sc.at(mid)-177.8*1.2)<1e-6, "escala no meio = +20%");
  ok(Math.abs(sc.at(300+29-20)-177.8)<1e-6 && Math.abs(sc.at(300+41-20)-177.8)<1e-6, "fora do marcador nao muda");
  // posicao no meio: C + (P-C)*1.2 com P original da curva
  const P = 0.5+0.2*Math.sin(16/7); // t=16 local -> key existente (300+16 = seq 36)
  ok(Math.abs(pos.at(316)[0]-(0.5+(P-0.5)*1.2))<1e-9, "posicao compensada");
  ok(seq.markers.list[0].comments.indexOf("[CutCake zoom]")>=0, "marcador marcado");
  r=JSON.parse(ctx.cc_applyZoom({sequenceId:"seq1", color:4, amount:0.2, ramp:0.5, focusY:0.5})); ok(r.count===0 && r.skipped===1, "nao aplica 2x");
  ok(!g.components[1].properties[1].varying, "grafico intocado");
}
// ---- 4. zoom em clipe sem keyframes, foco no alto
{
  const c=new M.Clip({name:"cam", start:0, end:30, inPoint:0, media:"C:/a.mp4"});
  const seq=new M.Seq({video:[[c]], endSec:30}); const {ctx}=load(seq);
  const m=seq.markers.createMarker(10); m.end=12; m.color=4;
  JSON.parse(ctx.cc_applyZoom({sequenceId:"seq1", color:4, amount:0.15, ramp:0.4, focusY:0.35}));
  const pos=c.components[1].properties[0], sc=c.components[1].properties[1];
  ok(Math.abs(sc.at(11)-115)<1e-6 && Math.abs(pos.at(11)[1]-(0.35+(0.5-0.35)*1.15))<1e-9, "zoom foco alto");
  ok(Math.abs(sc.at(5)-100)<1e-9 && Math.abs(pos.at(5)[1]-0.5)<1e-9, "antes do zoom intacto");
}
// ---- 5. animar subida
{
  const g=new M.Clip({name:"leg", start:5, end:7, media:"", selected:true});
  const seq=new M.Seq({video:[[],[g]], endSec:10}); const {ctx}=load(seq);
  const r=JSON.parse(ctx.cc_animateRise({dur:0.25, dist:40}));
  const pos=g.components[1].properties[0], op=g.components[0].properties[0];
  ok(r.count===1 && op.at(0)===0 && op.at(0.25)===100 && Math.abs(pos.at(0)[1]-(0.5+40/1920))<1e-9 && pos.at(0.3)[1]===0.5, "subida");
  JSON.parse(ctx.cc_animateRise({dur:0.25, dist:40})); ok(pos.keys.length===2 && pos.at(1)[1]===0.5, "reaplicar nao acumula");
}
// ---- 6. render + legendas
{
  const seq=new M.Seq({video:[[]], endSec:300}); const {ctx,jobs}=load(seq);
  seq.inP=1; seq.outP=2;
  const r=JSON.parse(ctx.cc_render({sequenceId:"seq1", preset:"C:/p.epr", startBatch:true, jobs:[{start:10,end:50,out:"C:/o/18.10 - corte 1.mp4"},{start:80,end:120,out:"C:/o/18.10 - corte 2.mp4"}]}));
  ok(r.ids.length===2 && jobs[0].in===10 && jobs[1].out===120 && seq.inP===1 && seq.outP===2, "render in/out e restaura");
  const c=JSON.parse(ctx.cc_importCaptions({sequenceId:"seq1", srt:"C:/tmp/leg.srt"})); ok(c.ok && seq.captions.item==="leg.srt", "legendas");
  ok(JSON.parse(ctx.cc_presetExt({sequenceId:"seq1", preset:"x"})).ext==="mp4", "ext");
  JSON.parse(ctx.cc_goTo({sequenceId:"seq1", t:12.5})); ok(Math.abs(seq.player-12.5)<1e-6, "goto");
}
// ---- 7. sincronizar: grupos, referencia e mover
{
  const camV=new M.Clip({name:"cam.mp4", start:5, end:305, inPoint:0, media:"C:/cam.mp4", selected:true});
  const camA=new M.Clip({name:"cam.mp4", mediaType:"Audio", start:5, end:305, inPoint:0, media:"C:/cam.mp4", selected:true});
  camV.linked=[camA]; camA.linked=[camV];
  const mesa=new M.Clip({name:"mesa.wav", mediaType:"Audio", start:0, end:600, inPoint:0, media:"C:/mesa.wav", selected:true});
  const outro=new M.Clip({name:"outro.mp4", start:400, end:500, inPoint:0, media:"C:/outro.mp4"});
  const seq=new M.Seq({video:[[camV, outro]], audio:[[mesa],[camA]], endSec:600}); const {ctx}=load(seq);
  let r=JSON.parse(ctx.cc_syncGroups());
  ok(r.groups.length===2 && r.ref.indexOf("mesa")>=0, "2 grupos e a referência é a trilha de áudio mais baixa");
  const cam=r.groups.filter(g=>g.media==="C:/cam.mp4")[0];
  ok(cam.items.length===2 && cam.hasVideo && cam.audioTrack===1, "vídeo e áudio da câmera no mesmo grupo");
  r=JSON.parse(ctx.cc_syncMove({sequenceId:"seq1", moves:[{key:cam.key, delta:118.47, items:cam.items}]}));
  ok(!r.ok && r.reason==="overlap" && /outro/.test(r.names[0]), "avisa que cairia em cima de outro clipe");
  outro.start=new M.Time(450); outro.end=new M.Time(520);
  r=JSON.parse(ctx.cc_syncMove({sequenceId:"seq1", moves:[{key:cam.key, delta:-10, items:cam.items}]}));
  ok(!r.ok && r.reason==="before", "avisa se iria para antes do zero");
  r=JSON.parse(ctx.cc_syncMove({sequenceId:"seq1", moves:[{key:cam.key, delta:118.47, items:cam.items}]}));
  ok(r.ok && r.moved===1, "move a câmera");
  ok(Math.abs(camV.start.seconds-123.47)<1e-6 && Math.abs(camA.start.seconds-123.47)<1e-6, "vídeo e áudio andam juntos, uma vez só");
  ok(mesa.start.seconds===0, "a referência fica parada");
}
// ---- 8. takes: montagem 1 min depois do último clipe, mesmas trilhas, mesmo arquivo
function takeSeq(){
  const camPI=new M.PItem("C:/aviso/cam.MXF", 400, true, true), mesaPI=new M.PItem("C:/aviso/mesa.wav", 400, false, true);
  const camV=new M.Clip({name:"cam.MXF", start:0, end:200, inPoint:0, media:camPI.media, pi:camPI});
  const camA=new M.Clip({name:"cam.MXF", mediaType:"Audio", start:0, end:200, inPoint:0, media:camPI.media, pi:camPI});
  const mesa=new M.Clip({name:"mesa.wav", mediaType:"Audio", start:0, end:200, inPoint:5, media:mesaPI.media, pi:mesaPI});
  const titulo=new M.Clip({name:"Título", start:20, end:140, media:""});
  const seq=new M.Seq({video:[[camV],[titulo]], audio:[[mesa],[camA]], endSec:200});
  const mk=(a,b,tag)=>{ const m=seq.markers.createMarker(a); m.end=b; m.color=6; m.name="Take"; m.comments=tag?"x\n[CutCake take]":""; return m; };
  mk(30,50,true); mk(100,125,true); mk(150,160,false);
  return {seq, camV, camA, mesa, camPI, mesaPI};
}
{
  const T=takeSeq(); const {ctx}=load(T.seq);
  const r=JSON.parse(ctx.cc_takesMontage({sequenceId:"seq1", color:6, onlyTag:true, gap:60}));
  ok(r.ok && r.start===260 && Math.abs(r.end-305)<1e-6 && r.takes.length===2, "montagem: 2 takes a partir de 260s "+JSON.stringify(r));
  const at=(arr,t)=>arr.filter(c=>Math.abs(c.start.seconds-t)<1e-6)[0];
  const v1=T.seq.vt[0], a1=T.seq.at[0], a2=T.seq.at[1], v2=T.seq.vt[1];
  let c=at(v1,260); ok(c && c.inPoint.seconds===30 && c.end.seconds===280 && c.mediaType==="Video", "take 1 vídeo em V1");
  c=at(v1,280); ok(c && c.inPoint.seconds===100 && Math.abs(c.end.seconds-305)<1e-6, "take 2 vídeo logo em seguida");
  c=at(a1,260); ok(c && c.name==="mesa.wav" && c.inPoint.seconds===35, "mesa em A1 com o mesmo deslocamento");
  c=at(a2,280); ok(c && c.name==="cam.MXF" && c.inPoint.seconds===100, "áudio da câmera em A2");
  ok(v2.length===1 && v1.length===3 && a1.length===3 && a2.length===3, "nada sobrando fora do lugar (gráfico não vai, sobras apagadas)");
  ok(T.camV.start.seconds===0 && T.camV.end.seconds===200 && T.mesa.end.seconds===200, "original intacto");
  ok(T.camPI.io[0]===0 && T.camPI.io[1]===400 && T.mesaPI.io[1]===400, "recorte do item do projeto restaurado");
  ok(r.skipped.indexOf("Título")>=0 && Math.abs(T.seq.player-260)<1e-6, "avisa o gráfico e leva a agulha até a montagem");
  const r2=JSON.parse(ctx.cc_takesMontage({sequenceId:"seq1", color:6, onlyTag:false, gap:60}));
  ok(r2.ok && r2.start===365 && r2.takes.length===3, "todos os azuis, depois da primeira montagem");
}
{
  const T=takeSeq(); T.seq.markers.list.forEach(m=>m.comments=""); const {ctx}=load(T.seq);
  const r=JSON.parse(ctx.cc_takesMontage({sequenceId:"seq1", color:6, onlyTag:true, gap:60}));
  ok(!r.ok && r.reason==="nomarkers" && r.other===3, "sem takes do CutCake: avisa");
}
{
  const T=takeSeq(); const {ctx}=load(T.seq); M.OPTS.secondsAsTicks=true;
  const r=JSON.parse(ctx.cc_takesMontage({sequenceId:"seq1", color:6, onlyTag:true, gap:60})); M.OPTS.secondsAsTicks=false;
  ok(r.error && /lugar certo/.test(r.error), "se o Premiere colar no lugar errado, para na primeira");
}
// ---- 9. fila: clipes e marcadores que ainda existem
{
  const T=takeSeq(); const {ctx}=load(T.seq);
  const g=T.seq.markers.list.map(m=>m.guid);
  T.seq.at[1].splice(0,1); T.seq.markers.deleteMarker(T.seq.markers.list[0]);
  const r=JSON.parse(ctx.cc_exists({sequenceId:"seq1", nodeIds:[T.camV.nodeId, T.camA.nodeId], guids:g}));
  ok(r.seq && r.nodeIds[T.camV.nodeId] && !r.nodeIds[T.camA.nodeId] && !r.guids[g[0]] && r.guids[g[1]], "exists");
  ok(JSON.parse(ctx.cc_exists({sequenceId:"outra", nodeIds:[]})).seq===false, "sequência apagada");
  const a=JSON.parse(ctx.cc_addMarkers({sequenceId:"seq1", color:6, items:[{start:1,end:2,name:"x",comment:""}]}));
  ok(a.guids.length===1 && a.guids[0]===T.seq.markers.list[0].guid, "addMarkers devolve o guid");
}
// ---- 10. um áudio por trecho e escolha da trilha
{
  const mesa=new M.Clip({name:"mesa.mp3", mediaType:"Audio", start:0, end:300, inPoint:0, media:"C:/mesa.mp3", selected:true});
  const camV=new M.Clip({name:"Clip0001.MXF", start:2, end:302, inPoint:0, media:"C:/Clip0001.MXF", selected:true});
  const camA=new M.Clip({name:"Clip0001.MXF", mediaType:"Audio", start:2, end:302, inPoint:0, media:"C:/Clip0001.MXF", selected:true});
  const fim=new M.Clip({name:"final.mp3", mediaType:"Audio", start:400, end:450, inPoint:0, media:"C:/final.mp3"});
  const seq=new M.Seq({video:[[camV]], audio:[[mesa, fim],[camA]], endSec:500}); const {ctx}=load(seq);
  let r=JSON.parse(ctx.cc_getJobs({range:false, track:"auto"}));
  ok(r.jobs.length===1 && r.jobs[0].media==="C:/mesa.mp3" && r.dropped.join()==="Clip0001.MXF", "seleção com a mesma fala em 2 áudios: usa só a trilha mais baixa");
  r=JSON.parse(ctx.cc_getJobs(false)); ok(r.jobs.length===1 && r.jobs[0].track==="A1", "formato antigo (só o range) continua funcionando");
  [mesa,camV,camA].forEach(c=>c.selected=false);
  r=JSON.parse(ctx.cc_getJobs({track:"auto"})); ok(r.jobs.length===2 && r.from==="A1" && r.jobs[1].name==="final.mp3", "sem seleção: a trilha A1 inteira");
  r=JSON.parse(ctx.cc_getJobs({track:"A2"})); ok(r.jobs.length===1 && r.jobs[0].media==="C:/Clip0001.MXF" && r.from==="A2", "trilha escolhida: A2");
  r=JSON.parse(ctx.cc_getJobs({track:"A5"})); ok(/não existe/.test(r.error), "trilha que não existe avisa");
  fim.selected=true; r=JSON.parse(ctx.cc_getJobs({track:"A2"})); ok(/não tem clipes com áudio na parte selecionada/.test(r.error), "trilha escolhida + seleção fora dela avisa");
  fim.selected=false; camV.selected=true; r=JSON.parse(ctx.cc_getJobs({track:"A1"})); ok(r.jobs.length===1 && r.jobs[0].name==="mesa.mp3", "trilha escolhida só na parte selecionada");
  const t=JSON.parse(ctx.cc_audioTracks()); ok(t.tracks.length===2 && t.tracks[0].key==="A1" && t.tracks[0].names.join()==="mesa.mp3,final.mp3" && t.tracks[1].names[0]==="Clip0001.MXF", "lista das trilhas");
  // marcar pela seleção: um marcador só, do começo do primeiro ao fim do último
  camV.selected=false; mesa.selected=true; fim.selected=true;
  let m=JSON.parse(ctx.cc_markRange({color:0, name:"Corte {n}", comment:""}));
  ok(m.start===0 && m.end===450 && m.from==="seleção" && seq.markers.list.length===1, "marcar pela seleção (2 clipes = 1 marcador)");
  mesa.selected=false; fim.selected=false; seq.inP=10; seq.outP=20;
  m=JSON.parse(ctx.cc_markRange({color:0, name:"Corte {n}", comment:""})); ok(m.start===10 && m.end===20 && m.from==="inout" && m.name==="Corte 2", "sem seleção: In/Out");
  seq.inP=0; seq.outP=500; m=JSON.parse(ctx.cc_markRange({color:0, name:"Corte {n}", comment:""})); ok(/Selecione os clipes/.test(m.error), "sem seleção e sem In/Out avisa");
}
// ---- 11. conferir o Upgrade para gráfico: conta os gráficos (clipes de vídeo sem mídia)
{
  const v=new M.Clip({name:"cam", start:0, end:10, media:"C:/a.mp4"}), g=new M.Clip({name:"Gráfico", start:1, end:2, media:""});
  const seq=new M.Seq({video:[[v],[g]], endSec:10}); const {ctx}=load(seq);
  ok(JSON.parse(ctx.cc_graphicsCount()).count===1, "conta 1 gráfico");
  seq.vt[1].push(new M.Clip({name:"Gráfico", start:3, end:4, media:""})); ok(JSON.parse(ctx.cc_graphicsCount()).count===2, "conta o gráfico novo");
}
// ---- 12. Colar cortes: tempo da timeline ou do clipe
{
  const pi=new M.PItem("C:/culto/pregacao.mp4", 4000, true, true);
  // o arquivo começa a ser usado em 10:00 (In) e está a partir de 5 s na timeline; depois foi picotado
  const a1=new M.Clip({name:"pregacao.mp4", mediaType:"Audio", start:5, end:1205, inPoint:600, media:pi.media, pi});
  const a2=new M.Clip({name:"pregacao.mp4", mediaType:"Audio", start:1300, end:2500, inPoint:1900, media:pi.media, pi});
  const mesa=new M.Clip({name:"mesa.wav", mediaType:"Audio", start:0, end:3000, inPoint:0, media:"C:/culto/mesa.wav"});
  const seq=new M.Seq({video:[[]], audio:[[a1, a2],[mesa]], endSec:3000}); const {ctx}=load(seq);
  let r=JSON.parse(ctx.cc_mapCuts({mode:"timeline", cuts:[{a:1415,b:1515},{a:3100,b:3200}]}));
  ok(r.cuts[0].ok && r.cuts[0].a===1415 && r.cuts[0].b===1515 && !r.cuts[1].ok, "timeline: tempo igual, e depois do fim avisa");
  r=JSON.parse(ctx.cc_mapCuts({mode:"clip", cuts:[{a:1415,b:1515},{a:2000,b:2100},{a:300,b:400},{a:1820,b:1880},{a:1700,b:2000}]}));
  ok(r.ref==="pregacao.mp4", "clipe: sem seleção, usa o da trilha de áudio mais baixa");
  ok(r.cuts[0].ok && Math.abs(r.cuts[0].a-(5+815))<1e-6 && Math.abs(r.cuts[0].b-(5+915))<1e-6, "clipe: 23:35 do arquivo vira a posição certa na timeline");
  ok(r.cuts[1].ok && Math.abs(r.cuts[1].a-(1300+100))<1e-6, "clipe picotado: acha o pedaço certo");
  ok(!r.cuts[2].ok && /fora do clipe/.test(r.cuts[2].why), "antes do In do clipe: fora");
  ok(!r.cuts[3].ok, "corte que cai no buraco entre os pedaços: fora");
  ok(r.cuts[4].ok && Math.abs(r.cuts[4].a-1105)<1e-6 && Math.abs(r.cuts[4].b-1400)<1e-6, "corte que atravessa a emenda: começo num pedaço, fim no outro");
  mesa.selected=true; r=JSON.parse(ctx.cc_mapCuts({mode:"clip", cuts:[{a:60,b:120}]}));
  ok(r.ref==="mesa.wav" && r.cuts[0].a===60, "clipe: usa o selecionado");
}
console.log("host.jsx: " + pass + " checagens ok");
