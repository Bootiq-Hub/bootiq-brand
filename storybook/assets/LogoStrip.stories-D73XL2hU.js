import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{L as u}from"./LogoStrip-CsQZGMbq.js";import"./index-Bc2G9s8g.js";function t({text:r}){return e.jsxs("svg",{width:"110",height:"36",viewBox:"0 0 110 36","aria-label":r,children:[e.jsx("rect",{width:"110",height:"36",rx:"4",fill:"rgba(255,255,255,0.15)"}),e.jsx("text",{x:"55",y:"23",textAnchor:"middle",fill:"#fff",fontSize:"13",fontFamily:"sans-serif",children:r})]})}const f=[e.jsx(t,{text:"Kiwi.com"},"1"),e.jsx(t,{text:"ŠKODA"},"2"),e.jsx(t,{text:"Wienerberger"},"3"),e.jsx(t,{text:"O2"},"4"),e.jsx(t,{text:"Allianz"},"5"),e.jsx(t,{text:"Metrostav"},"6"),e.jsx(t,{text:"DPD"},"7"),e.jsx(t,{text:"Česká pošta"},"8")],S={title:"Komponenty/LogoStrip",component:u,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{title:{control:"text"},scrolling:{control:"boolean"},speed:{control:{type:"range",min:5,max:60,step:5}},pauseOnHover:{control:"boolean"}},args:{title:"Naši klienti",scrolling:!0,speed:30,pauseOnHover:!0,children:f},decorators:[r=>e.jsx("div",{style:{padding:"var(--space-10) 0"},children:e.jsx(r,{})})]},s={},o={name:"Rychlý (10 s)",args:{speed:10}},a={name:"Statický pás",args:{scrolling:!1}};var n,c,i;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(i=(c=s.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var l,p,m;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Rychlý (10 s)',
  args: {
    speed: 10
  }
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var x,d,g;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Statický pás',
  args: {
    scrolling: false
  }
}`,...(g=(d=a.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};const v=["Marquee","Rychly","Staticky"];export{s as Marquee,o as Rychly,a as Staticky,v as __namedExportsOrder,S as default};
