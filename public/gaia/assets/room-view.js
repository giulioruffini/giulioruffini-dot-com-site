/* Interactive room and matched history experiment. Keep graph interaction
   independent of the model, including the time index of every reading. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const set = (id, value) => {
    const node = $(id);
    if (node.textContent !== value) node.textContent = value;
  };
  const nfmt = new Intl.NumberFormat("en-US");
  const count = v => nfmt.format(v);
  const d = (v, places=2) => Math.abs(v) >= 10000 ? v.toExponential(1) : v.toFixed(places);
  const deg = (v,places=2) => d(v,places) + " °C";
  const target = RoomStudy.target;
  const colors = {
    ink:"#001A4D", heat:"#B24B21", cool:"#275994", weather:"#626979",
    band:"#DDF0E9", line:"#D6CCBA", text:"#545A68", teal:"#05766F"
  };
  const narrow = matchMedia("(max-width:820px)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  $("controls").open = !narrow.matches;
  narrow.addEventListener("change", () => { $("controls").open = !narrow.matches; });

  // One observation per turn, with minima and maxima retained when zoomed out.
  const scales = new Map();
  function spacing(width) {
    const size = 10 ** Math.floor(Math.log10(width || 1));
    return (width <= size ? 1 : width <= 2*size ? 2 : width <= 5*size ? 5 : 10) * size;
  }
  function chart(id, start, end, lines, opts={}) {
    const canvas = $(id), w = canvas.clientWidth;
    if (!w) return;
    const plotH = opts.height || 154, left = 43, right = w - 16, top = 14, bottom = plotH - 34;
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
    const W = Math.round(w * ratio), H = Math.round(plotH * ratio);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width=W; canvas.height=H;
      canvas.style.height = plotH + "px";
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(W/w,0,0,H/plotH,0,0);
    ctx.clearRect(0,0,w,plotH);
    let lo = opts.around === undefined ? 0 : opts.around-1;
    let hi = opts.around === undefined ? 1 : opts.around+1;
    for (let i=start; i<end; i++) {
      if (opts.tol) {
        lo = Math.min(lo, target - opts.tol[i]);
        hi = Math.max(hi, target + opts.tol[i]);
      }
      for (const [a] of lines) {
        if (a[i]<lo) lo=a[i];
        if (a[i]>hi) hi=a[i];
      }
    }
    if (opts.around !== undefined) {
      const extent = Math.max(opts.around-lo,hi-opts.around)*1.08;
      hi = opts.around+extent;
      lo = opts.around-extent;
    } else hi *= 1.07;
    const dy = spacing((hi-lo) / 5);
    const last = Math.max(start+1,end-1);
    const X = i => left+(i-start)*(right-left)/(last-start);
    const Y = v => bottom-(v-lo)*(bottom-top)/(hi-lo);
    const tx = spacing((last-start) / Math.max(2,Math.floor(w/86)));
    const dx = Math.max(1,Math.round(tx));
    scales.set(canvas, {left,right,start,end});
    const stroke = (c,width=1,dash=[]) => {
      ctx.strokeStyle=c; ctx.lineWidth=width; ctx.setLineDash(dash); ctx.stroke();
    };
    const segment = (x1,y1,x2,y2,c,width,dash) => {
      ctx.beginPath(); ctx.moveTo(x1,y1);ctx.lineTo(x2,y2); stroke(c,width,dash);
    };
    ctx.fillStyle = colors.text;
    ctx.font = '12px "IBM Plex Mono",monospace';
    ctx.lineJoin="round";
    if (opts.tol && start<end) {
      let run=start;
      for(let j=start+1;j<=end;j++) {
        if(j<end && opts.tol[j]===opts.tol[run]) continue;
        const x1=X(run), x2=j===end?right:X(j), v=opts.tol[run];
        ctx.fillStyle = colors.band;
        ctx.fillRect(x1,Y(target+v),x2-x1,Y(target-v)-Y(target+v));
        run=j;
      }
    }
    ctx.fillStyle=colors.text;
    ctx.textAlign="right";
    ctx.textBaseline="middle";
    function tick(v) {
      const a = Math.abs(v);
      return a >= 1e6 ? d(v/1e6,1)+"M" : a >= 1000 ? +(v/1e3).toFixed(1)+"k" : String(+v.toFixed(2));
    }
    for (let v=Math.ceil(lo/dy)*dy; v<=hi+dy*1e-8; v+=dy) {
      segment(left,Y(v),right,Y(v),colors.line,.78);
      ctx.fillText(tick(v),left-8,Y(v),left-8);
    }
    if (opts.around!==undefined) segment(left,Y(opts.around),right,Y(opts.around),colors.teal,1.1,[2,4]);
    ctx.textAlign="center";
    ctx.textAlign="left";
    ctx.fillText("turn",1,bottom+16);
    ctx.textAlign="center";
    for (let n=Math.ceil((start+1)/dx)*dx;n<=end;n+=dx) {
      const x=X(n-1);
      segment(x,bottom,x,bottom+4,colors.text,.85);
      ctx.fillText(count(n),Math.min(w-28,Math.max(left+12,x)),bottom+16);
    }
    const perPixel = (end-start)/(right-left);
    for (const [arr,color,size,dash=[]] of lines) {
      ctx.beginPath();
      if(perPixel<=2) {
        for(let i=start;i<end;i++) ctx.lineTo(X(i),Y(arr[i]));
      } else {
        for(let i=start;i<end;) {
          const stop=Math.min(end,i+Math.floor(perPixel));
          let min=i, max=i;
          for(let j=i+1;j<stop;j++) {
            if(arr[j]<arr[min]) min=j;
            if(arr[j]>arr[max]) max=j;
          }
          for(const j of [Math.min(min,max),Math.max(min,max)]) ctx.lineTo(X(j),Y(arr[j]));
          i=stop;
        }
      }
      stroke(color,size,dash);
      if(opts.markExit) {
        const first=arr.findIndex(t=>Math.abs(t-target)>4);
        if(first!==-1) {
          ctx.beginPath();
          ctx.arc(X(first),Y(arr[first]),4.6,0,Math.PI*2);
          ctx.fillStyle="#F8F5EE"; ctx.fill();
          stroke(color,2.4);
        }
      }
      if (end > start) {
        const j=opts.focus ?? end-1;
        ctx.beginPath();ctx.arc(X(j),Y(arr[j]),opts.focus===null||opts.focus===undefined?2.5:3.6,0,2*Math.PI);
        ctx.fillStyle=color;ctx.fill();
      }
    }
    if(opts.focus!==undefined && opts.focus!==null)
      segment(X(opts.focus),top,X(opts.focus),bottom,colors.ink,1,[3,3]);
    if(end===start) {
      ctx.fillStyle=colors.text;
      ctx.fillText("Take a turn to start", (left+right)/2,(top+bottom)/2);
    }
  }

  let state, cfg, active=false, focus=null, study, dirty=true, studyDirty=true;
  const inputs = [...document.querySelectorAll("[data-key]")];
  const trials = [...document.querySelectorAll(".protocol input")];
  function path(el) {
    const keys=el.dataset.key.split("."), key=keys.pop();
    return [keys.reduce((obj,k)=>obj[k],cfg),key];
  }
  function displayValue(el) {
    if(el.type!=="range") return;
    const digits=(el.step.split(".")[1]||"").length;
    el.labels[0].nextElementSibling.textContent=(el.dataset.prefix||"")+
      Number(el.value).toFixed(digits)+(el.dataset.unit||"");
  }
  function sync() {
    for(const input of inputs) {
      const [obj,k] = path(input);
      if(input.type==="checkbox") input.checked=obj[k];
      else input.value=obj[k];
      displayValue(input);
    }
  }
  function message(text,warning=false) {
    set("message",text);
    $("message").classList.toggle("warn",warning);
  }
  function animate(start) {
    active=start && !state.h.stopped;
    set("run",active?"Pause":"Run");
    $("run").classList.toggle("running",active);
    $("run").setAttribute("aria-pressed",String(active));
    if(active) focus=null;
  }
  function reset() {
    state=RoomStudy.run(cfg);
    animate(false);
    focus=null;
    dirty=true;
    message("");
    angle=0;
    $("fan").setAttribute("transform","rotate(0)");
  }
  function advance(n) {
    if($("message").textContent.startsWith("New settings")) message("");
    const event=state.step(n);
    dirty=true;
    focus=null;
    if (state.h.stopped || event) {
      animate(false);
      if(event) {
        const who=event.players.join(" and ");
        message(who+" left on turn "+count(event.turn)+" at "+deg(event.temp)+
          ", outside "+d(target-event.tol,1)+"–"+d(target+event.tol,1)+" °C. Reset brings the players back.",true);
      } else message(state.h.stopped,true);
    }
    return event;
  }
  function search() {
    animate(false);
    const start=state.h.n;
    if (!advance(300000) && !state.h.stopped)
      message("No one left in the next "+count(state.h.n-start)+" turns.");
  }
  function scenario(name) {
    cfg=RoomStudy.preset(name);
    $("scenario").value=name;
    $("view").value="200";
    sync();
    reset();
    if (["growing","growingSolo","fast","practice"].includes(name)) {
      $("view").value="0";
      search();
      if(name==="fast") $("view").value="200";
    } else advance(name==="warm"?1:1000);
  }
  function left(key) {
    return key==="alice"?state.engine.leftA:state.engine.leftB;
  }
  function ready() {
    return (cfg.alice.on && !left("alice")) || (cfg.bob.on && !left("bob"));
  }
  function responseText(r) {
    if(!r) return "Take a turn to see how each player responds.";
    if(r.left.length) return "The limit was crossed before the next change in strength.";
    if(!r.activeA && !r.activeB) return "No one is acting. The room follows the weather.";
    const x=r.T-target;
    if(Math.abs(x)<.00001) return "The room is at 20 °C. No change in strength is needed.";
    const action = (player,delta,kind) => {
      if(Math.abs(delta)<1e-10) {
        if(player==="Alice" && x<0 && r.a===0) return "Alice’s cooling is already at zero";
        if(player==="Bob" && x>0 && r.b===0) return "Bob’s heating is already at zero";
        return player+" keeps "+kind+" unchanged";
      }
      return player+(delta>0?" adds ":" removes ")+deg(Math.abs(delta),Math.abs(delta)<.01?4:2)+" of "+kind;
    };
    const pieces=[];
    if(r.activeA) pieces.push(action("Alice",r.nextA-r.a,"cooling"));
    if(r.activeB) pieces.push(action("Bob",r.nextB-r.b,"heating"));
    return "The room is "+deg(Math.abs(x),Math.abs(x)<.01?4:2)+(x>0?" too warm. ":" too cool. ")+pieces.join(". ")+".";
  }

  function drawRoom() {
    const {h}=state, r=h.last, summary=state.summary();
    const a=r?.a ?? 0, b=r?.b ?? 0, net=b-a;
    const A=r ? r.activeA : cfg.alice.on, B=r ? r.activeB : cfg.bob.on;
    const inside = r && Math.abs(r.T-target)<=r.tol;
    set("turn",count(h.n));
    set("outside",r?deg(r.W):"—");
    set("temperature",r?deg(r.T):"—");
    $("temperature").parentNode.classList.toggle("bad",!!r&&!inside);
    set("aliceLabel", A?"Alice cools":left("alice")?"Alice left":"Alice off");
    set("bobLabel", B?"Bob heats":left("bob")?"Bob left":"Bob off");
    set("cooling",deg(a)); set("heating",deg(b));
    set("effort",deg(a+b));
    set("net",Math.abs(net)<.005 ? "0.00 °C" : deg(Math.abs(net))+(net>0?" heating":" cooling"));
    set("condition",!r?"Ready":inside?"In range":"Out of range");
    $("condition").classList.toggle("bad",!!r&&!inside);
    set("response",responseText(r));
    set("fixed",r && !r.left.length && (r.activeA || r.activeB)
      ? "If the weather held steady, the next reading would be "+deg(r.W-r.nextA+r.nextB)+"." : "");
    $("aliceArt").style.opacity = A?1:.17;
    $("bobArt").style.opacity = B?1:.17;
    $("wind").style.opacity = Math.min(1,a*.32);
    $("warmth").style.opacity = Math.min(1,b*.32);
    $("radiator").style.opacity = Math.min(1,b*.44);
    const climate = Math.min(1,Math.max(-1,((r?.W??target)-target)/8));
    $("sun").setAttribute("transform","translate(0 "+(12-climate*30)+")");
    $("clouds").setAttribute("transform","translate("+(-climate*12)+" 0)");
    $("sky").setAttribute("fill",climate<-.35?"#CDDEEA":climate>.35?"#F6E6BC":"#DDF0E9");
    for(const id of ["run","step","cycle"]) $(id).disabled=!!h.stopped;
    $("toexit").disabled=!!h.stopped || !cfg.leave || !ready();
    $("csv").disabled=!h.n;
    set("scoreRange",summary?"All "+count(h.n)+(h.n===1?" turn":" turns"):"No turns recorded");
    set("rmse",summary?deg(summary.rms,3):"—");
    set("base",summary?deg(summary.weather,3):"—");
    set("meanEffort",summary?deg(summary.mean,3):"—");
    const insidePct = summary ? 100*summary.inBand/h.n : 0;
    set("inhabited",!summary?"—":insidePct>99.95 && summary.inBand<h.n?"<100%":d(insidePct,1)+"%");
    set("ratio",summary && summary.weather>1e-10
      ? "Room error ÷ weather error = "+d(summary.rms/summary.weather,3)+"."
      : (summary?"The empty room stayed at 20 °C.":""));
    const span=Number($("view").value);
    const start=span?Math.max(0,h.n-span):0;
    if(focus!==null) focus=Math.min(h.n-1,Math.max(start,focus));
    const tol=r?.tol ?? cfg.tol;
    set("band",d(target-tol,1)+"–"+d(target+tol,1)+" °C");
    const view={focus};
    chart("tempPlot",start,h.n,[
      [h.W,colors.weather,1.8,[6,4]], [h.T,colors.ink,2.4]
    ],{...view,around:target,tol:h.tol,height:190});
    chart("strengthPlot",start,h.n,[
      [h.effort,colors.ink,1.6],[h.a,colors.cool,2.4],[h.b,colors.heat,2.2,[7,3]]
    ],view);
    $("skillChart").hidden=!(h.skills||cfg.learn.on);
    if (!$("skillChart").hidden)
      chart("skillPlot",start,h.n,[[h.gA,colors.cool,2.4],[h.gB,colors.heat,2.2,[6,4]]],view);
    const i=focus;
    set("reading",i===null?"":"Turn "+count(i+1)+" · Weather "+deg(h.W[i])+" · Room "+deg(h.T[i])+
      " · Alice "+deg(h.a[i])+" · Bob "+deg(h.b[i])+" · Effort "+deg(h.effort[i])+
      (h.skills?" · Skills "+d(h.gA[i],3)+" / "+d(h.gB[i],3):""));
  }
  function test() {
    trials.forEach(displayValue);
    for(const button of examples) {
      const match=$("training").value==="10" && $("amplitude").value==="6" &&
        button.dataset.trial===[$("probeSwing").value,$("probePeriod").value].join(",");
      button.setAttribute("aria-pressed",String(match));
    }
    study=RoomStudy.compare({cycles:Number($("training").value),swing:Number($("amplitude").value),
      period:Number($("probePeriod").value),testSwing:Number($("probeSwing").value)});
    const first=study.experienced.probe[0];
    set("retained","At the start of the test both rooms read 20 °C. "+
      (first.a<.00001?"Both pairs start with idle tools.":
      "The experienced pair still cools by "+deg(first.a)+" and heats by "+deg(first.b)+". The fresh pair starts at zero."));
    for (const [prefix,trial] of [["e",study.experienced],["f",study.fresh]]) {
      const s=trial.score;
      set(prefix+"Rms",deg(s.rms,3));
      set(prefix+"Peak",deg(s.peak,3));
      set(prefix+"Effort",deg(s.mean,3));
      set(prefix+"Stay",s.inBand+" / "+s.n);
    }
    const E=study.experienced.score,F=study.fresh.score;
    const diff=F.rms-E.rms;
    const outcome=Math.abs(diff)<1e-8?"Both pairs have the same temperature error":
      "The experienced pair has "+d(100*Math.abs(diff)/F.rms,1)+"% "+(diff>0?"less":"more")+" temperature error";
    const effort=E.mean-F.mean;
    const effortText = Math.abs(effort)<1e-8 ? " and the same mean effort." :
      (Math.abs(diff)<1e-8?". The experienced pair’s mean effort is ":". Its mean effort is ")+
      deg(Math.abs(effort),3)+(effort>0?" higher.":" lower.");
    set("verdict",outcome+effortText);
    const crossings=[];
    for(const [who,trial] of [["experienced",study.experienced],["fresh",study.fresh]]) {
      const firstOut=trial.probe.findIndex(r=>Math.abs(r.T-target)>4);
      if(firstOut!==-1) crossings.push("The "+who+" pair first crosses the limit on turn "+
        (firstOut+1)+" at "+deg(trial.probe[firstOut].T,3)+".");
    }
    const within=[];
    if (E.inBand===E.n) within.push("experienced");
    if (F.inBand===F.n) within.push("fresh");
    if(within.length===1)crossings.push("The "+within[0]+" pair stays in range throughout.");
    $("exitKey").hidden=!crossings.length;
    set("crossing",crossings.length?crossings.join(" "):"Both rooms stay in range for the whole test.");
    studyDirty=true;
  }
  function drawTest() {
    const A=study.experienced.probe, B=study.fresh.probe;
    chart("comparePlot",0,A.length,[
      [A.map(r=>r.T),colors.ink,2.7],[B.map(r=>r.T),colors.heat,1.9,[6,4]]
    ],{around:target,height:217,markExit:true,tol:study.experienced.score.peak>3.5 || study.fresh.score.peak>3.5
      ? Array(A.length).fill(4):null});
  }
  function download(name,rows) {
    const blob=new Blob([rows.join("\r\n")+"\r\n"], {type:"text/csv;charset=utf-8"});
    const link=document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download=name;
    document.body.append(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  const header="turn,weather_C,room_C,cooling_C,heating_C,effort_C,net_cooling_C,alice_skill,bob_skill,swing_C,tolerance_C,in_range";
  function csvLine(i,W,T,a,b,gA,gB,A,tol) {
    return [i+1,W,T,a,b,a+b,a-b,gA,gB,A,tol,Number(Math.abs(T-target)<=tol)].join(",");
  }
  $("csv").addEventListener("click",()=>{
    animate(false);
    const {h}=state, rows=[header];
    for(let i=0;i<h.n;i++)
      rows.push(csvLine(i,h.W[i],h.T[i],h.a[i],h.b[i],h.gA[i],h.gB[i],h.A[i],h.tol[i]));
    download("alice-and-bob.csv",rows);
  });
  $("testCSV").addEventListener("click",()=>{
    const rows=["pair,phase,"+header];
    for (const [name,r] of Object.entries(study)) {
      r.history.forEach((v,i)=>{
        const phase=i<r.exposure?"practice":i<r.start?"quiet":"test";
        rows.push(name+","+phase+","+csvLine(i,v.W,v.T,v.a,v.b,v.gA,v.gB,v.A,4));
      });
    }
    download("alice-and-bob-memory.csv",rows);
  });

  // Moving a slider changes future turns only. A preset starts from zero.
  $("settings").addEventListener("submit",e=>e.preventDefault());
  for(const el of inputs) {
    el.addEventListener(el.type==="number"?"change":"input",()=>{
      const [obj,k]=path(el);
      if(el.type==="number") el.value=String(Math.max(1,Math.min(9999,Math.round(Number(el.value)||1))));
      obj[k]=el.type==="checkbox"?el.checked:el.tagName==="SELECT"?el.value:Number(el.value);
      displayValue(el);
      $("scenario").value="custom";
      if(el.id==="seed") message("The new seed takes effect at reset.");
      else if(!active) message("New settings take effect on the next turn. Reset clears the accumulated strengths.");
      dirty=true;
    });
  }
  $("scenario").addEventListener("change",e=>scenario(e.target.value));
  $("tryWarm").addEventListener("click",()=>{
    scenario("warm");
    $("game").scrollIntoView({block:"start"});
    $("step").focus({preventScroll:true});
  });
  $("view").addEventListener("change",()=>{focus=null;dirty=true;});
  $("run").addEventListener("click",()=>{animate(!active);dirty=true;});
  $("reset").addEventListener("click",reset);
  $("step").addEventListener("click",()=>{animate(false);advance(1);});
  $("cycle").addEventListener("click",()=>{animate(false);advance(cfg.light.period);});
  $("toexit").addEventListener("click",search);
  const examples=[...document.querySelectorAll("[data-trial]")];
  function example(button) {
    for(const el of trials) el.value=el.defaultValue;
    [$("probeSwing").value,$("probePeriod").value]=button.dataset.trial.split(",");
    test();
  }
  for(const button of examples) button.addEventListener("click",()=>example(button));
  trials.forEach(el=>el.addEventListener("input",test));

  for(const c of document.querySelectorAll(".plot canvas")) {
    function inspect(e) {
      const s=scales.get(c);
      if(!s || !s.end || active) return;
      const pixel=e.clientX-c.getBoundingClientRect().left;
      const fraction=Math.min(1,Math.max(0,(pixel-s.left)/(s.right-s.left)));
      focus=s.start+Math.round(fraction*(s.end-s.start-1));
      dirty=true;
    }
    function clear() {focus=null;dirty=true;}
    c.addEventListener("pointermove",inspect);
    c.addEventListener("pointerdown",inspect);
    c.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse") clear();});
    c.addEventListener("blur",clear);
    c.addEventListener("keydown",e=>{
      if(e.key==="Escape")return clear();
      const s=scales.get(c);
      if(!s||!s.end||!["Home","End","ArrowLeft","ArrowRight"].includes(e.key))return;
      e.preventDefault(); animate(false);
      if(e.key==="Home")focus=s.start;
      else if(e.key==="End")focus=s.end-1;
      else focus=(focus??(e.key==="ArrowLeft"?s.end:s.start-1))+(e.key==="ArrowLeft"?-1:1);
      dirty=true;
    });
  }

  let previous=0, fraction=0, angle=0, renderedAt=0;
  function frame(t) {
    const dt = Math.min(.12,(t-previous)/1000);
    previous=t;
    if(active) {
      fraction+=dt*Number($("speed").value);
      const n=Math.floor(fraction);
      if(n){fraction-=n;advance(n);}
      if(!reduce.matches && state.h.last?.a) {
        angle=(angle+dt*Math.min(360,state.h.last.a*80))%360;
        $("fan").setAttribute("transform","rotate("+angle+")");
      }
    } else fraction=0;
    if(dirty && (!active || t-renderedAt>=(state.h.n>50000 && $("view").value==="0"?150:28))) {
      dirty=false;renderedAt=t;drawRoom();
    }
    if(studyDirty) {studyDirty=false;drawTest();}
    requestAnimationFrame(frame);
  }
  function redraw() {dirty=studyDirty=true;}
  new ResizeObserver(redraw).observe($("game"));
  window.addEventListener("resize",redraw);
  document.fonts.ready.then(redraw);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)animate(false);});
  scenario("pair");
  test();
  requestAnimationFrame(frame);
})();
