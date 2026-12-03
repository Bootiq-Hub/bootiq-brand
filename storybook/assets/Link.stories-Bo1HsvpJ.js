import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as j}from"./index-Bc2G9s8g.js";const g="_link_12iau_3",b="_label_12iau_25",_="_arrowChip_12iau_28",a={link:g,label:b,arrowChip:_};function A(...o){return o.filter(Boolean).join(" ")}const s=j.forwardRef(function({withArrow:f=!1,className:v,children:x,...w},y){return e.jsxs("a",{ref:y,className:A(a.link,v),...w,children:[e.jsx("span",{className:a.label,children:x}),f&&e.jsx("span",{className:a.arrowChip,"aria-hidden":"true",children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M4 12h15m0 0-6-6m6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]})});s.__docgenInfo={description:"Textový odkaz BOOTIQ (web: `.link`). Žlutý, medium, hover podtržení;\nvolitelně šipka ve žlutém čipu, která se při hoveru posune doprava.",methods:[],displayName:"Link",props:{withArrow:{required:!1,tsType:{name:"boolean"},description:"Žlutý čtvereček se šipkou za textem (web: `.link--arrow`).",defaultValue:{value:"false",computed:!1}}},composes:["AnchorHTMLAttributes"]};const T={title:"Komponenty/Link",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{withArrow:{control:"boolean"},children:{control:"text"},href:{control:"text"}},args:{children:"Více informací",href:"#",withArrow:!1}},r={name:"Základní"},n={name:"Se šipkou",args:{withArrow:!0,children:"Najděte projekt podobný tomu svému"}},t={name:"V odstavci",render:o=>e.jsxs("p",{style:{maxWidth:480,color:"var(--color-text-secondary)",fontFamily:"var(--font-family-display)",lineHeight:1.5},children:["Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie."," ",e.jsx(s,{...o,children:"Prohlédněte si reference"})," nebo nás rovnou kontaktujte."]})};var i,l,c;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(c=(l=r.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var d,p,m;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Se šipkou',
  args: {
    withArrow: true,
    children: 'Najděte projekt podobný tomu svému'
  }
}`,...(m=(p=n.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,k,h;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'V odstavci',
  render: args => <p style={{
    maxWidth: 480,
    color: 'var(--color-text-secondary)',
    fontFamily: 'var(--font-family-display)',
    lineHeight: 1.5
  }}>
      Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie.{' '}
      <Link {...args}>Prohlédněte si reference</Link> nebo nás rovnou kontaktujte.
    </p>
}`,...(h=(k=t.parameters)==null?void 0:k.docs)==null?void 0:h.source}}};const N=["Zakladni","SeSipkou","VTextu"];export{n as SeSipkou,t as VTextu,r as Zakladni,N as __namedExportsOrder,T as default};
