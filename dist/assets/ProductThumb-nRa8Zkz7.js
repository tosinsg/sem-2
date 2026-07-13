import{j as t}from"./index-CUouSuVK.js";import{P as g,S as d}from"./sparkles-T2Q6VW0-.js";import{c as o,a as c}from"./utils-DiHqAYZH.js";/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=o("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=o("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=o("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=o("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.427.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=o("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]),u="demo";function k(e,l={}){const{width:s=600,height:a,crop:i="fill"}=l,n=["f_auto","q_auto",`c_${i}`,`w_${s}`];return a&&n.push(`h_${a}`),`https://res.cloudinary.com/${u}/image/upload/${n.join(",")}/${e}`}const h={Electronics:{bg:"bg-canopy/8",icon:"text-canopy",Icon:x},Fashion:{bg:"bg-leaf/10",icon:"text-leaf-dim",Icon:f},Home:{bg:"bg-slate/10",icon:"text-slate",Icon:b},Beauty:{bg:"bg-amber/10",icon:"text-amber",Icon:d},Sports:{bg:"bg-emerald/10",icon:"text-emerald",Icon:y},Books:{bg:"bg-coral/10",icon:"text-coral",Icon:p},default:{bg:"bg-onLight/5",icon:"text-onLight/30",Icon:g}};function m(e){return e.originalPrice?Math.round((1-e.price/e.originalPrice)*100):null}function w({product:e,size:l="sm"}){const s=m(e),a=l==="lg"?"text-xl font-semibold":"text-sm font-semibold";return t.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[t.jsxs("span",{className:a,children:["₦",e.price.toLocaleString()]}),e.originalPrice&&t.jsxs("span",{className:"text-xs text-onLight/35 line-through",children:["₦",e.originalPrice.toLocaleString()]}),s&&t.jsxs("span",{className:"text-[10px] font-semibold text-coral bg-coral/10 rounded-full px-1.5 py-0.5",children:["-",s,"%"]})]})}function z({product:e,className:l,iconSize:s=32}){const a=h[e.category]||h.default,i=m(e),n=e.image&&(e.image.startsWith("/")||e.image.startsWith("http")),r=e.image?n?e.image:k(e.image,{width:600,height:600,crop:"fill"}):null;return t.jsxs("div",{className:c("relative w-full h-full",l),children:[i&&t.jsxs("span",{className:"absolute top-2 left-2 z-10 text-[10px] font-semibold text-white bg-coral rounded-md px-1.5 py-0.5",children:["-",i,"%"]}),r?t.jsx("img",{src:r,alt:e.name,loading:"lazy",className:c("w-full h-full",n?"object-contain p-3":"object-cover")}):t.jsx("div",{className:c("w-full h-full flex items-center justify-center",a.bg),children:t.jsx(a.Icon,{size:s,className:a.icon,strokeWidth:1.5})})]})}export{h as C,z as P,w as a,m as d};
