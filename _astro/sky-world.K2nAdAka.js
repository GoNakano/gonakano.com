import{t as e}from"./SkyScene.astro_astro_type_script_index_0_lang.H8yBEtzs.js";import{$ as t,B as n,C as r,D as i,E as a,I as o,J as s,M as c,N as l,Y as u,_ as d,a as f,at as p,g as m,i as h,j as g,n as _,tt as v,u as y,x as b,y as x,z as S}from"./three.module.7G2C7NLu.js";var C=`
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function w(e){let n=new u({side:1,depthWrite:!1,uniforms:{deep:{value:e.deep},mid:{value:e.mid},pale:{value:e.pale},sun:{value:new p(.41,.26,-.88).normalize()}},vertexShader:C,fragmentShader:`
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
    `}),r=new c(new t(1800,28,18),n);return r.renderOrder=-2,r}function T(e){let t=new n(3300,2750);t.rotateX(-Math.PI/2),t.translate(0,5.5,-850);let r=new u({uniforms:{travel:{value:0},haze:{value:e.pale},shade:{value:e.mid}},vertexShader:C,fragmentShader:`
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
    `});return new c(t,r)}function E(e,t,n,r,i,a){let o=[],s=[];for(let i=0;i<=200;i++){let a=(i/200-.5)*e*3.8,c=i*.14+t,l=Math.sin(c)*.37+Math.sin(c*2.21+1.2)*.23+Math.abs(Math.sin(c*3.73-.8))*.19+Math.sin(c*7.81)*.07;if(o.push(a,-17,0,a,n+r*l,0),i<200){let e=i*2;s.push(e,e+2,e+1,e+1,e+2,e+3)}}let l=new f;l.setAttribute(`position`,new x(o,3)),l.setIndex(s);let d=new u({uniforms:{tint:{value:i},haze:{value:a}},vertexShader:C,fragmentShader:`
      uniform vec3 tint, haze;
      varying vec3 vPosition;
      void main() {
        float mist = 1.0 - smoothstep(3.0, 24.0, vPosition.y);
        gl_FragColor = vec4(mix(tint, haze, mist * .88), 1.0);
        #include <colorspace_fragment>
      }
    `}),p=new c(l,d);return p.position.z=-e,{ridge:p,depth:e}}function D(e){let t=e.flat(2),n=e[0].length,r=[];for(let t=1;t<e.length;t++)for(let e=0;e<n;e++){let i=(t-1)*n+e,a=(t-1)*n+(e+1)%n;r.push(i,a,i+n,a,a+n,i+n)}for(let e=1;e<n-1;e++){let i=t.length/3-n;r.push(0,e+1,e,i,i+e,i+e+1)}let i=new f;i.setAttribute(`position`,new x(t,3)),i.setIndex(r);let a=i.toNonIndexed();return a.computeVertexNormals(),i.dispose(),a}function O(e){let n=new b,r=new o({color:`#f7fcff`,roughness:.62,side:2}),i=new o({color:`#326080`,roughness:.47,side:2}),a=new o({color:`#a7bfd1`,roughness:.68,side:2}),s=[[-3,.035,.04],[-2.38,.37,.29],[-1.22,.58,.48],[.32,.49,.38],[1.9,.21,.23],[3.12,.075,.12]].map(([e,t,n])=>Array.from({length:8},(r,i)=>{let a=i*Math.PI/4;return[Math.cos(a)*t,Math.sin(a)*n,e]}));n.add(new c(D(s),r)),n.add(new c(D([[-2.25,.01,.25],[-1.54,.31,.53],[-.67,.33,.59],[-.03,.01,.38]].map(([e,t,n])=>[[-t,n-.12,e],[0,n,e],[t,n-.12,e]])),i));let u=(e,t,n,r,i)=>[[e,t,n],[e,t+i,n*.68+r*.32],[e,t,r],[e,t-i*.65,n*.68+r*.32]],d=D([u(.34,.07,-1.02,1,.16),u(2.65,.19,-.73,.79,.108),u(4.4,.32,-.14,.67,.065),u(5.67,.56,.34,.54,.029)]),f=D([u(2.7,.21,.46,.82,.025),u(4.4,.33,.46,.7,.018),u(5.46,.53,.48,.59,.012)]),p=D([u(.04,.18,1.98,3.03,.08),u(1.94,.33,2.55,3.2,.033)]);for(let e of[-1,1])for(let[t,i]of[[d,r],[p,r],[f,a]]){let r=new c(t,i);r.scale.x=e,n.add(r)}let m=D([[[0,.1,1.69],[.11,.1,2.3],[0,.1,3.11],[-.11,.1,2.3]],[[0,1.17,2.63],[.035,1.17,2.92],[0,1.17,3.27],[-.035,1.17,2.92]],[[0,1.21,2.78],[.02,1.21,2.95],[0,1.21,3.21],[-.02,1.21,2.95]]]);n.add(new c(m,r));let h=new c(new t(.12,10,8),new l({color:e.amber}));h.position.set(0,.15,-2.94),n.add(h);let g=new l({color:e.amber,transparent:!0,opacity:.31,blending:2,depthWrite:!1}),_=new c(new t(.24,10,8),g);return _.position.copy(h.position),n.add(_),n}function k(t,n,r){let i=n===e.length-1,a=new b,o=i?new y(`#ffbf72`):r.pale,s=new c(new v(t.radius,.25,6,72),new l({color:o,transparent:!0,opacity:.15,blending:2,depthWrite:!1})),u=new c(new v(t.radius,.083,6,72),new l({color:o,transparent:!0,opacity:.85,depthWrite:!1})),d=new b,f=new v(t.radius+.31,.053,5,16,Math.PI/6),p=new l({color:o,transparent:!0,depthWrite:!1});for(let e=0;e<4;e++){let t=new c(f,p);t.rotation.z=e*Math.PI/2+Math.PI/6,d.add(t)}let m=new c(new v(t.radius,.13,5,64),new l({color:r.amber,transparent:!0,blending:2,depthWrite:!1}));return m.visible=!1,a.position.y=t.height,a.add(s,u,d,m),{group:a,halo:s,ring:u,detailMaterial:p,wave:m,flashTime:-1/0}}function A(e,t){let n=new f,r=new Float32Array(e*6),o=new Float32Array(e*6),s=Array.from({length:e},()=>({x:(Math.random()-.5)*115,y:6+Math.random()*62,z:42-Math.random()*205,length:.45+Math.random()*1.8}));for(let n=0;n<e;n++)t.pale.toArray(o,n*6),t.mid.toArray(o,n*6+3);n.setAttribute(`position`,new h(r,3).setUsage(d)),n.setAttribute(`color`,new h(o,3));let c=new a({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,opacity:.29}),l=new i(n,c);return l.frustumCulled=!1,{lines:l,update(e,t,i){let a=(t*1.35+1.7)*e,o=t/25;for(let e=0;e<i;e++){let t=s[e];t.z+=a,t.z>45&&(t.z-=205);let n=e*6;r[n]=r[n+3]=t.x,r[n+1]=r[n+4]=t.y,r[n+2]=t.z,r[n+5]=t.z+t.length*o}n.setDrawRange(0,i*2),n.attributes.position.needsUpdate=!0,c.opacity=.13+t*.005}}}function j(t,n){let a=getComputedStyle(n),o=e=>new y(a.getPropertyValue(e).trim()),l={deep:o(`--sky-deep`),mid:o(`--sky-mid`),pale:o(`--sky-pale`),amber:o(`--amber`)},u=matchMedia(`(pointer: coarse)`).matches,d={antialias:!u,alpha:!1,powerPreference:`low-power`},f=t.getContext(`webgl2`,d);if(!f)return;let h=new _({canvas:t,context:f,...d}),v=new s,b=new S(48,1,.18,2600),x=w(l),C=T(l),D=O(l),j=[E(730,4.9,42,42,new y(`#c7e0ee`),l.pale),E(535,2.5,35,34,new y(`#a5c7df`),l.pale),E(367,1.2,24,28,new y(`#83accb`),l.pale)],M=e.map((e,t)=>k(e,t,l)),N=u?100:215,P=A(N,l),F=new r(`#e7f5ff`,`#79a6c2`,2.08),I=new m(`#fff0d6`,2.35);I.position.set(11,17,-20),v.add(x,C,D,F,I,P.lines,...j.map(({ridge:e})=>e),...M.map(({group:e})=>e));let L=new p,R=new p(1,0,0),z=0,B=0,V=1,H=0,U=1,W=N,G=0,K=0,q=u?1.5:1.75;function J(){if(z=n.clientWidth,B=n.clientHeight,!z||!B)return;V=z/B;let e=Math.min(window.devicePixelRatio||1,q);h.setPixelRatio(Math.max(.55,e*U)),h.setSize(z,B,!1),H=g.smoothstep(V,.87,1.5);let t=g.lerp(-.045,.19,H);b.setViewOffset(z,B,-z*t,B*(.015+.043*(1-H)),z,B)}function Y(t,n,r,i){(!z||!B)&&J();let a=g.smoothstep(t.intro,0,.93);D.position.y=t.height,D.rotation.x=t.pitch;let o=g.clamp(17/V,20,37);L.set(-o*.095,o*g.lerp(.2,.34,H),o),L.applyAxisAngle(R,t.pitch),b.position.set(L.x,t.height+L.y-(1-a)*26,L.z),b.rotation.set(t.pitch-g.lerp(.116,.247,H),-.089,0),x.position.copy(b.position),C.material.uniforms.travel.value=t.cloudTravel+t.time*1.2,j.forEach(({ridge:e,depth:n},r)=>{e.position.z=-n+t.distance*(.18-r*.055)}),M.forEach(({group:n,ring:r,halo:a,wave:s,detailMaterial:c,flashTime:l},u)=>{let d=t.distance-e[u].distance;n.position.z=d;let f=t.time-l,p=u===t.stage,m=u<t.stage?Math.max(0,1-d/(o+7)):p?.95:.19;n.visible=m>0||f<.68,r.material.opacity=m,c.opacity=m*.8,a.material.opacity=m*(p?.28:.13),s.visible=!i&&f<.68,s.visible&&(s.scale.setScalar(1+f*1.8),s.material.opacity=(1-f/.68)*.8)}),P.lines.visible=!i,i||P.update(n,t.speed,W),h.render(v,b),!i&&r>0&&(G+=r,K++,G>=1.5&&(K/G<42&&U>.56&&(U*=.8,W=Math.round(N*U),J()),G=0,K=0))}return{render:Y,resize:J,flash(e,t){M[e].flashTime=t},dispose(){let e=new Set,t=new Set;v.traverse(n=>{(n instanceof c||n instanceof i)&&(e.add(n.geometry),t.add(n.material))});for(let t of e)t.dispose();for(let e of t)e.dispose();h.dispose(),h.forceContextLoss()}}}export{j as createSkyWorld};