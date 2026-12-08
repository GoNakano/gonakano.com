import{t as e}from"./SkyScene.astro_astro_type_script_index_0_lang.BBT7-lJJ.js";import{A as t,C as n,H as r,I as i,J as a,K as o,L as s,N as c,O as l,V as u,Z as d,a as f,b as p,g as m,i as h,k as g,l as _,m as v,n as y,p as b,v as x,w as S}from"./three.module.CIvPQRtp.js";var C=`
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function w(e){let t=new r({side:1,depthWrite:!1,uniforms:{deep:{value:e.deep},mid:{value:e.mid},pale:{value:e.pale},sun:{value:new d(.41,.26,-.88).normalize()}},vertexShader:C,fragmentShader:`
      uniform vec3 deep, mid, pale, sun;
      varying vec3 vPosition;
      void main() {
        vec3 ray = normalize(vPosition);
        vec3 color = mix(pale, mid, smoothstep(-.052, .27, ray.y));
        color = mix(color, deep, smoothstep(.14, .87, ray.y));
        float angle = max(dot(ray, sun), 0.0);
        float glow = pow(angle, 12.0) * .14 + pow(angle, 85.0) * .12;
        color = mix(color, vec3(1.0, .82, .59), glow);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `}),n=new g(new o(1800,28,18),t);return n.renderOrder=-2,n}function T(e){let t=new s(3300,2750);t.rotateX(-Math.PI/2),t.translate(0,5.5,-850);let n=new r({uniforms:{travel:{value:0},haze:{value:e.pale},shade:{value:e.mid}},vertexShader:C,fragmentShader:`
      uniform float travel;
      uniform vec3 haze, shade;
      varying vec3 vPosition;

      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * .1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
          mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
      }
      float fbm(vec2 p) {
        mat2 turn = mat2(.8, -.6, .6, .8);
        float value = .55 * noise(p);
        p = turn * p * 2.01 + 12.0;
        value += .27 * noise(p);
        p = turn * p * 2.04;
        value += .12 * noise(p);
        return value + .06 * noise(p * 2.07);
      }
      void main() {
        vec2 p = (vPosition.xz - vec2(0., travel)) * .046;
        float cover = fbm(p * .40 + vec2(8.0, 2.0));
        p += vec2(cover * 1.45, cover * .62);
        float field = fbm(p) + cover * .24;
        float rim = (noise(p + vec2(.15, -.22)) - noise(p - vec2(.08, -.11))) * .39;
        float body = smoothstep(.36, .75, field);
        float light = clamp(body * .91 + rim + .10, 0.0, 1.0);
        vec3 cool = mix(shade, haze, .47);
        vec3 cloud = mix(cool, vec3(.93, .96, .98), light);
        float distanceToEye = distance(vPosition, cameraPosition);
        float fog = 1.0 - exp(-distanceToEye * .0035);
        gl_FragColor = vec4(mix(cloud, haze, fog), 1.0);
        #include <colorspace_fragment>
      }
    `});return new g(t,n)}function E(e,t,n,i,a,o){let s=[],c=[];for(let r=0;r<=200;r++){let a=(r/200-.5)*e*3.8,o=r*.14+t,l=Math.sin(o)*.37+Math.sin(o*2.21+1.2)*.23+Math.abs(Math.sin(o*3.73-.8))*.19+Math.sin(o*7.81)*.07;if(s.push(a,-17,0,a,n+i*l,0),r<200){let e=r*2;c.push(e,e+2,e+1,e+1,e+2,e+3)}}let l=new f;l.setAttribute(`position`,new m(s,3)),l.setIndex(c);let u=new r({uniforms:{tint:{value:a},haze:{value:o}},vertexShader:C,fragmentShader:`
      uniform vec3 tint, haze;
      varying vec3 vPosition;
      void main() {
        float mist = 1.0 - smoothstep(3.0, 24.0, vPosition.y);
        gl_FragColor = vec4(mix(tint, haze, mist * .88), 1.0);
        #include <colorspace_fragment>
      }
    `}),d=new g(l,u);return d.position.z=-e,{ridge:d,depth:e}}function D(e){let t=e.flat(2),n=e[0].length,r=[];for(let t=1;t<e.length;t++)for(let e=0;e<n;e++){let i=(t-1)*n+e,a=(t-1)*n+(e+1)%n;r.push(i,a,i+n,a,a+n,i+n)}for(let e=1;e<n-1;e++){let i=t.length/3-n;r.push(0,e+1,e,i,i+e,i+e+1)}let i=new f;i.setAttribute(`position`,new m(t,3)),i.setIndex(r);let a=i.toNonIndexed();return a.computeVertexNormals(),i.dispose(),a}function O(e){let n=new x,r=new c({color:`#f7fcff`,roughness:.62,side:2}),i=new c({color:`#326080`,roughness:.47,side:2}),a=new c({color:`#a7bfd1`,roughness:.68,side:2}),s=[[-3,.035,.04],[-2.38,.37,.29],[-1.22,.58,.48],[.32,.49,.38],[1.9,.21,.23],[3.12,.075,.12]].map(([e,t,n])=>Array.from({length:8},(r,i)=>{let a=i*Math.PI/4;return[Math.cos(a)*t,Math.sin(a)*n,e]}));n.add(new g(D(s),r)),n.add(new g(D([[-2.25,.01,.25],[-1.54,.31,.53],[-.67,.33,.59],[-.03,.01,.38]].map(([e,t,n])=>[[-t,n-.12,e],[0,n,e],[t,n-.12,e]])),i));let l=(e,t,n,r,i)=>[[e,t,n],[e,t+i,n*.68+r*.32],[e,t,r],[e,t-i*.65,n*.68+r*.32]],u=D([l(.34,.07,-1.02,1,.16),l(2.65,.19,-.73,.79,.108),l(4.4,.32,-.14,.67,.065),l(5.67,.56,.34,.54,.029)]),d=D([l(2.7,.21,.46,.82,.025),l(4.4,.33,.46,.7,.018),l(5.46,.53,.48,.59,.012)]),f=D([l(.04,.18,1.98,3.03,.08),l(1.94,.33,2.55,3.2,.033)]);for(let e of[-1,1])for(let[t,i]of[[u,r],[f,r],[d,a]]){let r=new g(t,i);r.scale.x=e,n.add(r)}let p=D([[[0,.1,1.69],[.11,.1,2.3],[0,.1,3.11],[-.11,.1,2.3]],[[0,1.17,2.63],[.035,1.17,2.92],[0,1.17,3.27],[-.035,1.17,2.92]],[[0,1.21,2.78],[.02,1.21,2.95],[0,1.21,3.21],[-.02,1.21,2.95]]]);n.add(new g(p,r));let m=new g(new o(.12,10,8),new t({color:e.amber}));m.position.set(0,.15,-2.94),n.add(m);let h=new t({color:e.amber,transparent:!0,opacity:.31,blending:2,depthWrite:!1}),_=new g(new o(.24,10,8),h);return _.position.copy(m.position),n.add(_),n}function k(n,r,i){let o=r===e.length-1,s=new x,c=o?new _(`#ffbf72`):i.pale,l=new g(new a(n.radius,.25,6,72),new t({color:c,transparent:!0,opacity:.15,blending:2,depthWrite:!1})),u=new g(new a(n.radius,.083,6,72),new t({color:c,transparent:!0,opacity:.85,depthWrite:!1})),d=new x,f=new a(n.radius+.31,.053,5,16,Math.PI/6),p=new t({color:c,transparent:!0,depthWrite:!1});for(let e=0;e<4;e++){let t=new g(f,p);t.rotation.z=e*Math.PI/2+Math.PI/6,d.add(t)}let m=new g(new a(n.radius,.13,5,64),new t({color:i.amber,transparent:!0,blending:2,depthWrite:!1}));return m.visible=!1,s.position.y=n.height,s.add(l,u,d,m),{group:s,halo:l,ring:u,detailMaterial:p,wave:m,flashTime:-1/0}}function A(e,t){let r=new f,i=new Float32Array(e*6),a=new Float32Array(e*6),o=Array.from({length:e},()=>({x:(Math.random()-.5)*115,y:6+Math.random()*62,z:42-Math.random()*205,length:.45+Math.random()*1.8}));for(let n=0;n<e;n++)t.pale.toArray(a,n*6),t.mid.toArray(a,n*6+3);r.setAttribute(`position`,new h(i,3).setUsage(v)),r.setAttribute(`color`,new h(a,3));let s=new n({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,opacity:.29}),c=new S(r,s);return c.frustumCulled=!1,{lines:c,update(e,t,n){let a=(t*1.35+1.7)*e,c=t/25;for(let e=0;e<n;e++){let t=o[e];t.z+=a,t.z>45&&(t.z-=205);let n=e*6;i[n]=i[n+3]=t.x,i[n+1]=i[n+4]=t.y,i[n+2]=t.z,i[n+5]=t.z+t.length*c}r.setDrawRange(0,n*2),r.attributes.position.needsUpdate=!0,s.opacity=.13+t*.005}}}function j(t,n){let r=getComputedStyle(n),a=e=>new _(r.getPropertyValue(e).trim()),o={deep:a(`--sky-deep`),mid:a(`--sky-mid`),pale:a(`--sky-pale`),amber:a(`--amber`)},s=matchMedia(`(pointer: coarse)`).matches,c={antialias:!s,alpha:!1,powerPreference:`low-power`},f=t.getContext(`webgl2`,c);if(!f)return;let m=new y({canvas:t,context:f,...c}),h=new u,v=new i(48,1,.18,2600),x=w(o),C=T(o),D=O(o),j=[E(730,4.9,42,42,new _(`#c7e0ee`),o.pale),E(535,2.5,35,34,new _(`#a5c7df`),o.pale),E(367,1.2,24,28,new _(`#83accb`),o.pale)],M=e.map((e,t)=>k(e,t,o)),N=s?100:215,P=A(N,o),F=new p(`#e7f5ff`,`#79a6c2`,2.08),I=new b(`#fff0d6`,2.35);I.position.set(11,17,-20),h.add(x,C,D,F,I,P.lines,...j.map(({ridge:e})=>e),...M.map(({group:e})=>e));let L=new d,R=new d(1,0,0),z=0,B=0,V=1,H=0,U=1,W=N,G=0,K=0,q=s?1.5:1.75;function J(){if(z=n.clientWidth,B=n.clientHeight,!z||!B)return;V=z/B;let e=Math.min(window.devicePixelRatio||1,q);m.setPixelRatio(Math.max(.55,e*U)),m.setSize(z,B,!1),H=l.smoothstep(V,.87,1.5);let t=l.lerp(-.045,.19,H);v.setViewOffset(z,B,-z*t,B*(.015+.043*(1-H)),z,B)}function Y(t,n,r,i){(!z||!B)&&J();let a=l.smoothstep(t.intro,0,.93);D.position.y=t.height,D.rotation.x=t.pitch;let o=l.clamp(17/V,20,37);L.set(-o*.095,o*l.lerp(.2,.34,H),o),L.applyAxisAngle(R,t.pitch),v.position.set(L.x,t.height+L.y-(1-a)*26,L.z),v.rotation.set(t.pitch-l.lerp(.116,.247,H),-.089,0),x.position.copy(v.position),C.material.uniforms.travel.value=t.cloudTravel+t.time*1.2,j.forEach(({ridge:e,depth:n},r)=>{e.position.z=-n+t.distance*(.18-r*.055)}),M.forEach(({group:n,ring:r,halo:a,wave:s,detailMaterial:c,flashTime:l},u)=>{let d=t.distance-e[u].distance;n.position.z=d;let f=t.time-l,p=u===t.stage,m=u<t.stage?Math.max(0,1-d/(o+7)):p?.95:.19;n.visible=m>0||f<.68,r.material.opacity=m,c.opacity=m*.8,a.material.opacity=m*(p?.28:.13),s.visible=!i&&f<.68,s.visible&&(s.scale.setScalar(1+f*1.8),s.material.opacity=(1-f/.68)*.8)}),P.lines.visible=!i,i||P.update(n,t.speed,W),m.render(h,v),!i&&r>0&&(G+=r,K++,G>=1.5&&(K/G<42&&U>.56&&(U*=.8,W=Math.round(N*U),J()),G=0,K=0))}return{render:Y,resize:J,flash(e,t){M[e].flashTime=t},dispose(){let e=new Set,t=new Set;h.traverse(n=>{(n instanceof g||n instanceof S)&&(e.add(n.geometry),t.add(n.material))});for(let t of e)t.dispose();for(let e of t)e.dispose();m.dispose(),m.forceContextLoss()}}}export{j as createSkyWorld};