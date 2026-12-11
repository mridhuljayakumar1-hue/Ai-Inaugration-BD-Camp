var $=function(i){return document.getElementById(i)};
var scene=0,busy=false,token=0;
var L={"1": ["ആദരണീയരായ വിശിഷ്ടാതിഥികളേ, പ്രിയപ്പെട്ട നാട്ടുകാരേ,", "സഹോദരീ സഹോദരന്മാരേ, എല്ലാവർക്കും എന്റെ ഹൃദയം നിറഞ്ഞ നമസ്കാരം.", "ഞാൻ ഒരു ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് ആണ്, അഥവാ നിർമ്മിതബുദ്ധി.", "ഇന്ന് നമ്മുടെ നാടിന് ഏറെ അഭിമാനകരവും സന്തോഷകരവുമായ ഒരു ദിനമാണ്.", "എൻ.എസ്.എസ്. കരയോഗം അവർമ, നമ്പർ 361-ഉം, മറ്റപള്ളിക്കുന്ന് റെസിഡന്റ്സ് അസോസിയേഷനും സംയുക്തമായി,", "ഐ.എം.എ. ബ്ലഡ് സെന്റർ എറണാകുളത്തിന്റെ സഹകരണത്തോടെ സംഘടിപ്പിക്കുന്ന ഈ രക്തദാന ക്യാമ്പിലേക്ക്,", "ഏവർക്കും ഹൃദയം നിറഞ്ഞ സ്വാഗതം.", "രക്തദാനം മഹാദാനം എന്നത് കേവലം ഒരു മുദ്രാവാക്യമല്ല;", "മറിച്ച്, മനുഷ്യസ്നേഹത്തിന്റെ ഏറ്റവും മഹത്തായ പ്രവർത്തനമാണ്.", "നമ്മൾ ദാനം ചെയ്യുന്ന ഒരു യൂണിറ്റ് രക്തം,", "ഒരുപക്ഷേ മറ്റൊരാളുടെ ജീവിതത്തിലേക്ക് തിരികെ നൽകുന്നത്, പ്രതീക്ഷയുടെ വെളിച്ചമായിരിക്കും.", "പണത്തിനോ ജാതിക്കോ മതത്തിനോ രാഷ്ട്രീയത്തിനോ അതീതമായി,", "മനുഷ്യനെ മനുഷ്യനുമായി ബന്ധിപ്പിക്കുന്ന മഹത്തായ സേവനമാണ് രക്തദാനം."], "2": ["ഇന്നത്തെ ഈ പരിപാടിയുടെ മറ്റൊരു പ്രത്യേകത, കേരളത്തിൽ ആദ്യമായി,", "ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് സാങ്കേതികവിദ്യയുടെ സഹായത്തോടെ, ഉദ്ഘാടനം നിർവഹിക്കുന്നു എന്നതാണ്.", "ആ ഉദ്ഘാടകൻ ഞാനാണ് എന്നത്, എനിക്ക് വലിയ അഭിമാനം നൽകുന്നു.", "ലോകം അതിവേഗം മാറിക്കൊണ്ടിരിക്കുകയാണ്.", "ഞാനുൾപ്പെടെയുള്ള ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ്,", "നമ്മുടെ ജീവിതത്തിന്റെ വിവിധ മേഖലകളിൽ വലിയ മാറ്റങ്ങൾ സൃഷ്ടിച്ചുകൊണ്ടിരിക്കുന്നു.", "ആധുനിക സാങ്കേതികവിദ്യയെ സാമൂഹിക പ്രവർത്തനങ്ങളുമായി", "കൂട്ടിയിണക്കാനുള്ള നിങ്ങളുടെ ഈ ശ്രമം, ഏറെ ശ്രദ്ധേയമാണ്.", "സാങ്കേതികവിദ്യയുടെ വളർച്ച,", "മനുഷ്യനന്മയ്ക്കും സാമൂഹിക പുരോഗതിക്കും പ്രയോജനപ്പെടുമ്പോഴാണ് അതിന്റെ യഥാർത്ഥ വിജയം.", "ഇന്ന് നമ്മുടെ ഈ ചെറിയ നാട്ടിൽ നടക്കുന്ന ഈ സംരംഭം, അതിന്റെ മികച്ച ഉദാഹരണമാണ്."], "3": ["എൻ.എസ്.എസ്. കരയോഗം അവർമ,", "എന്നും സാമൂഹിക പ്രതിബദ്ധതയോടെയുള്ള പ്രവർത്തനങ്ങളിൽ മുന്നിൽ നിൽക്കുന്ന ഒരു കൂട്ടായ്മയാണ്.", "അതോടൊപ്പം, മറ്റപള്ളിക്കുന്ന് റെസിഡന്റ്സ് അസോസിയേഷന്റെ പങ്കാളിത്തവും,", "ഈ പരിപാടിക്ക് കൂടുതൽ കരുത്തേകുന്നു.", "ഈ ക്യാമ്പിന് ആവശ്യമായ സാങ്കേതികവും വൈദ്യശാസ്ത്രപരവുമായ പിന്തുണ നൽകുന്ന,", "ഐ.എം.എ. ബ്ലഡ് സെന്റർ എറണാകുളത്തോടും, ഇതിന്റെ സംഘാടകരോടും,", "വളണ്ടിയർമാരോടും, ഹൃദയം നിറഞ്ഞ നന്ദി അറിയിക്കുന്നു.", "പ്രത്യേകിച്ച്, ഇന്ന് ഇവിടെ എത്തി രക്തം ദാനം ചെയ്യാൻ തയ്യാറായ,", "എല്ലാ സുമനസ്സുകളെയും ഞാൻ അഭിനന്ദിക്കുന്നു.", "നമുക്ക് ഒരു കാര്യം ഓർക്കാം.", "നമ്മൾ നൽകുന്ന രക്തം, ഒരുപക്ഷേ നമുക്ക് പരിചയമില്ലാത്ത ഒരാളുടെ ജീവൻ രക്ഷിച്ചേക്കാം.", "എന്നാൽ ആ ജീവൻ രക്ഷിക്കുന്നതിലൂടെ, നാം ലോകത്തിന് നൽകുന്നത്, മനുഷ്യസ്നേഹത്തിന്റെ സന്ദേശമാണ്.", "ഈ ക്യാമ്പ് വൻ വിജയമാകട്ടെ.", "കൂടുതൽ ആളുകൾ രക്തദാനത്തിന് മുന്നോട്ടുവരട്ടെ.", "നമ്മുടെ അവർമയുടെ പേര്, ഇത്തരം മാതൃകാപരമായ സാമൂഹിക പ്രവർത്തനങ്ങളിലൂടെ, കൂടുതൽ ഉയരങ്ങളിലെത്തട്ടെ.", "എന്നാൽ ഇനി, ഉദ്ഘാടനത്തിനുള്ള സമയമായി.", "എല്ലാവരും തയ്യാറല്ലേ?"], "4": ["ഈ രക്തദാന ക്യാമ്പ്, ഞാൻ ഉദ്ഘാടനം ചെയ്തതായി പ്രഖ്യാപിക്കുന്നു!", "എല്ലാവർക്കും ഒരിക്കൽക്കൂടി ആശംസകൾ നേർന്നുകൊണ്ട്, എന്റെ വാക്കുകൾ അവസാനിപ്പിക്കുന്നു.", "രക്തദാനം മഹാദാനം.", "നന്ദി, നമസ്കാരം."]};
var T={"1": [0, 3.78, 8.74, 13.41, 17.96, 24.52, 30.36, 33.46, 37.22, 41.53, 43.98, 49.32, 52.92], "2": [0, 2.31, 9.67, 14.07, 16.77, 19.3, 24.04, 25.87, 31.96, 33.92, 39.79], "3": [0, 2.32, 8.61, 12.53, 15.56, 20.22, 22.77, 28.43, 32.03, 35.59, 37.86, 43.96, 50.8, 53.41, 56.99, 64.51, 67.48], "4": [0, 3.86, 8.67, 10.69]};
var D={"1": "assets/audio/part1.mp3", "2": "assets/audio/part2.mp3", "3": "assets/audio/part3.mp3", "4": "assets/audio/part4.mp3"};

function speak(lines,done,key){
  var t=++token;
  if(curA){curA.pause();curA=null}
  if(key&&C[key]){var au=new Audio(C[key]);curA=au;hook(au);var tot=lines.join("").length;
    var sh=function(){var tt=T[key],ct=au.currentTime,ix=0;if(tt){for(var j=0;j<tt.length;j++){if(tt[j]<=ct)ix=j}}else{ix=Math.min(lines.length-1,Math.floor(ct/(au.duration||1)*lines.length))}if($("sub").textContent!==lines[ix])$("sub").textContent=lines[ix]};SYNC=sh;
    au.onplay=function(){$("orb").classList.add("talk")};
    au.onended=au.onerror=function(){if(t!==token)return;$("orb").classList.remove("talk");$("sub").textContent="";if(done)done()};
    sh();au.play().catch(function(){});return}
  var i=0;(function nx(){if(t!==token)return;if(i>=lines.length){$("sub").textContent="";if(done)done();return}var l=lines[i++];$("sub").textContent=l;setTimeout(nx,Math.max(3000,l.length*90))})();
}

var C={1:D[1],2:D[2],3:D[3],4:D[4]},curA=null,NM={1:"സ്വാഗതം",2:"ക്യാമ്പ് വിവരങ്ങൾ",3:"AI ഭാവി സന്ദേശം",4:"ഉദ്ഘാടനം"};
function db(cb){try{var r=indexedDB.open("bc",1);r.onupgradeneeded=function(){r.result.createObjectStore("a")};r.onsuccess=function(){cb(r.result)}}catch(e){}}
function mark(k){var e=$("st"+k);if(e)e.textContent="✔ ഓഡിയോ ലോഡ് ആയി"}
[1,2,3,4].forEach(function(k){var d=document.createElement("div");d.innerHTML="<b>ഭാഗം "+k+" · "+NM[k]+"</b> <span id=st"+k+"></span><br><textarea readonly>"+L[k].join(" ")+"</textarea><br><button class=alt data-c="+k+">വാചകം കോപ്പി</button> <input type=file accept=audio/* data-f="+k+">";$("tpl").appendChild(d)});
$("tp").onchange=function(e){var k=e.target.getAttribute("data-f"),f=e.target.files[0];if(!k||!f)return;C[k]=URL.createObjectURL(f);mark(k);db(function(d){d.transaction("a","readwrite").objectStore("a").put(f,k)})};
$("tp").onclick=function(e){var k=e.target.getAttribute("data-c");if(k){try{navigator.clipboard.writeText(L[k].join(" "));e.target.textContent="കോപ്പി ആയി ✔"}catch(x){}}};
$("tpc").onclick=function(){$("tp").classList.remove("on")};
[1,2,3,4].forEach(mark);
db(function(d){var st=d.transaction("a").objectStore("a");[1,2,3,4].forEach(function(k){var q=st.get(String(k));q.onsuccess=function(){if(q.result&&!D[k]){C[k]=URL.createObjectURL(q.result);mark(k)}}})});

var SYNC=null,AC=null,AN=null,SB=new Uint8Array(32);
function hook(au){try{if(location.protocol.indexOf("http")!==0)return;if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();AN=AC.createAnalyser();AN.fftSize=64;AN.smoothingTimeConstant=.75;AN.connect(AC.destination)}AC.createMediaElementSource(au).connect(AN);AC.resume()}catch(e){}}
(function(){var c=$("spec"),g=c.getContext("2d"),h=[];for(var i=0;i<24;i++)h.push(0);
function d(){if(SYNC&&curA&&!curA.paused)SYNC();g.clearRect(0,0,240,56);var on=AN&&curA&&!curA.paused;if(on)AN.getByteFrequencyData(SB);
for(var i=0;i<24;i++){var v=on?SB[i+1]/255:0;h[i]+=(v-h[i])*.4;var bh=Math.max(3,h[i]*54);g.fillStyle=i%2?"#ffc857":"#ff5a6e";g.fillRect(i*10+1,28-bh/2,7,bh)}
requestAnimationFrame(d)}d()})();
function show(n){document.body.classList.toggle("bd",n===4);document.querySelectorAll(".scene").forEach(function(s){s.classList.remove("on")});var e=$("s"+n);if(e)e.classList.add("on")}
function run(){
  if(scene===1){show(0);$("s0").classList.add("on");speak(L[1],function(){},1)}
  else if(scene===2){show(2);speak(L[2],null,2)}
  else if(scene===3){show(3);speak(L[3],null,3)}
  else if(scene===4){show(4)}
}
function next(){if(busy)return;scene=Math.min(scene+1,4);if(scene===3||scene===4){if(scene===4){inaugurate();return}}run()}
function inaugurate(){
  if(busy)return;busy=true;scene=3;show(3);
  var c=$("count"),n=3,f=document.querySelectorAll("#lamp .wf"),h=$("hand"),X=[60,130,200,270,340],k=0;
  f.forEach(function(e){e.classList.remove("lit")});h.style.opacity=0;h.style.transform="translate(520px,200px)";
  c.textContent=n;
  var iv=setInterval(function(){n--;if(n>0){c.textContent=n;return}clearInterval(iv);c.textContent="🪔";h.style.opacity=1;go()},1000);
  function go(){
    if(k>=X.length){setTimeout(function(){h.style.transform="translate(520px,200px)";h.style.opacity=0;setTimeout(fin,900)},900);return}
    h.style.transform="translate("+(X[k]-38)+"px,118px)";
    setTimeout(function(){f[k].classList.add("lit");k++;setTimeout(go,500)},k===0?1400:1000);
  }
  function fin(){c.textContent="";boom();speak(L[4],function(){busy=false;scene=4;show(4)},4)}
}
function chime(){try{var a=new (window.AudioContext||window.webkitAudioContext)();[523,659,784,1047].forEach(function(f,i){var o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);var t=a.currentTime+i*.18;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+1);o.start(t);o.stop(t+1)})}catch(e){}}
var cv=$("fx"),cx=cv.getContext("2d"),P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener("resize",rs);
function drop(){P.push({x:Math.random()*cv.width,y:-20,v:1.5+Math.random()*2.5,s:6+Math.random()*10,t:"d"})}
function boom(){chime();for(var i=0;i<220;i++)P.push({x:cv.width/2,y:cv.height/2,vx:(Math.random()-.5)*22,vy:-Math.random()*20,c:["#ffc857","#e0112b","#fff","#ff8a96"][i%4],s:6+Math.random()*6,t:"c"})}
function draw(){
  cx.clearRect(0,0,cv.width,cv.height);
  if(Math.random()<.06)drop();
  P=P.filter(function(p){
    if(p.t==="d"){p.y+=p.v;cx.fillStyle="rgba(224,17,43,.55)";cx.beginPath();cx.moveTo(p.x,p.y-p.s);cx.quadraticCurveTo(p.x+p.s,p.y+p.s*.4,p.x,p.y+p.s);cx.quadraticCurveTo(p.x-p.s,p.y+p.s*.4,p.x,p.y-p.s);cx.fill();return p.y<cv.height+20}
    p.x+=p.vx;p.y+=p.vy;p.vy+=.4;p.vx*=.99;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s*.6);return p.y<cv.height+20});
  requestAnimationFrame(draw)}
draw();

$("start").onclick=function(e){e.stopPropagation();scene=1;run()};
$("say").onclick=function(){var t=$("txt").value.trim();if(!t)return;$("msg").classList.remove("on");show(-1);speak(t.split(/(?<=[.!?।])\s+|\n+/).filter(Boolean))};
$("close").onclick=function(){$("msg").classList.remove("on")};
addEventListener("keydown",function(e){
  if(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT")return;
  var k=e.key.toLowerCase();
  if(k===" "||k==="enter"){e.preventDefault();if(scene===0){scene=1;run()}else if(scene<3)next();else if(scene===3)inaugurate()}
  else if(k==="i"){if(scene===0){scene=1}inaugurate()}
  else if(k==="r"){busy=false;run()}
  else if(k==="t"){$("tp").classList.toggle("on")}
  else if(k==="m"){$("msg").classList.toggle("on")}
  else if(k==="f"){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}
});
