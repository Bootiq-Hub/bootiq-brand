import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{N as t,a as h}from"./NumberItem-BqxZ9cfV.js";import"./index-Bc2G9s8g.js";const a=e.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 48 48",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"24",cy:"24",r:"20",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M16 24l6 6 10-12",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),x={title:"Komponenty/NumberItem",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{value:{control:"text"},description:{control:"text"}},args:{value:"250+",description:"milionů roční obrat",icon:a}},r={name:"Základní"},o={name:"Bez ikony",args:{icon:void 0,value:"20+",description:"let zkušeností na trhu IT a v byznysu"}},n={name:"Mřížka statistik",render:()=>e.jsxs(h,{style:{width:900},children:[e.jsx(t,{icon:a,value:"250+",description:"milionů roční obrat"}),e.jsx(t,{icon:a,value:"500+",description:"úspěšných a dlouhodobých projektů"}),e.jsx(t,{icon:a,value:"20+",description:"let zkušeností na trhu IT a v byznysu"})]})};var s,i,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var d,u,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Bez ikony',
  args: {
    icon: undefined,
    value: '20+',
    description: 'let zkušeností na trhu IT a v byznysu'
  }
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var l,p,k;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Mřížka statistik',
  render: () => <NumberGrid style={{
    width: 900
  }}>
      <NumberItem icon={ikona} value="250+" description="milionů roční obrat" />
      <NumberItem icon={ikona} value="500+" description="úspěšných a dlouhodobých projektů" />
      <NumberItem icon={ikona} value="20+" description="let zkušeností na trhu IT a v byznysu" />
    </NumberGrid>
}`,...(k=(p=n.parameters)==null?void 0:p.docs)==null?void 0:k.source}}};const z=["Zakladni","BezIkony","Mrizka"];export{o as BezIkony,n as Mrizka,r as Zakladni,z as __namedExportsOrder,x as default};
