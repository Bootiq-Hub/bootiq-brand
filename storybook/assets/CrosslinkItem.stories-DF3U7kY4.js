import{j as e}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const I="_crosslinkItem_b32cg_3",z="_image_b32cg_31",w="_footerLink_b32cg_34",C="_footerLabel_b32cg_37",N="_arrowChip_b32cg_40",T="_title_b32cg_58",L="_content_b32cg_68",A="_container_b32cg_115",s={crosslinkItem:I,image:z,footerLink:w,footerLabel:C,arrowChip:N,title:T,content:L,container:A};function j(...t){return t.filter(Boolean).join(" ")}function D(){return e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M4 12h15m0 0-6-6m6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}function a({title:t,href:i,image:c,linkLabel:f="Chci vědět víc",children:x,className:b,..._}){return e.jsxs("a",{href:i,className:j(s.crosslinkItem,b),..._,children:[c&&e.jsx("div",{className:s.image,children:c}),e.jsx("h3",{className:s.title,children:t}),e.jsx("div",{className:s.content,children:x}),e.jsxs("span",{className:s.footerLink,children:[e.jsx("span",{className:s.footerLabel,children:f}),e.jsx("span",{className:s.arrowChip,children:e.jsx(D,{})})]})]})}function y({className:t,...i}){return e.jsx("div",{className:j(s.container,t),...i})}a.__docgenInfo={description:"Odkazová karta na související stránku (web: `.crosslinkItem`).\nCelá karta je odkaz — ikona (v klidu černobílá, hoverem se rozsvítí),\ntitulek, perex a šipkový odkaz, který se při hoveru posune doprava.",methods:[],displayName:"CrosslinkItem",props:{title:{required:!0,tsType:{name:"ReactNode"},description:"Titulek odkazované stránky (web: `.crosslinkItem-title`, typograficky H6)."},href:{required:!1,tsType:{name:"string"},description:"Cílová stránka — celá karta je odkaz."},image:{required:!1,tsType:{name:"ReactNode"},description:"Ikona/ilustrace služby (`<img>`/`<picture>`) (web: `.crosslinkItem-image`)."},linkLabel:{required:!1,tsType:{name:"ReactNode"},description:"Text šipkového odkazu v patě karty (web: `.link--arrow`).",defaultValue:{value:"'Chci vědět víc'",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Perex — krátký popis stránky (web: `.crosslinkItem-content`)."}},composes:["Omit"]};y.__docgenInfo={description:"Mřížka crosslink karet se subgrid zarovnáním řádků (web: `.crosslinkContainer`).",methods:[],displayName:"CrosslinkContainer"};const B=e.jsx("img",{src:"https://picsum.photos/seed/reseni/80/80",alt:""}),K={title:"Komponenty/CrosslinkItem",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text"},href:{control:"text"},linkLabel:{control:"text"}},args:{title:"Digitální řešení na míru",href:"#",image:B,children:e.jsx("p",{children:"Jsme experti na moderní technologie a víme, co udělat pro to, abychom doručili prvotřídní produkt postavený na míru klientským potřebám. Pochopíme váš byznys, vytvoříme zadání, návrh a nakonec i dlouhodobě udržitelné řešení."})},decorators:[t=>e.jsx("div",{style:{width:420},children:e.jsx(t,{})})]},n={name:"Základní"},o={name:"Bez ikony",args:{image:void 0,title:"Atlassian řešení",children:e.jsx("p",{children:"Jsme partnerem jedné z nejprogresivnějších IT společností současnosti – Atlassian. V naší firmě využíváme produkty Atlassian a poskytujeme k nim kompletní služby."})}},r={name:"Kontejner (subgrid mřížka)",decorators:[t=>e.jsxs(y,{style:{width:"min(80rem, 92vw)"},children:[e.jsx(t,{}),e.jsx(a,{title:"Design",href:"#",image:e.jsx("img",{src:"https://picsum.photos/seed/design/80/80",alt:""}),children:e.jsx("p",{children:"Našim aplikacím uživatelé rozumějí. Design UI stavíme na auditu a uživatelském výzkumu, přehledném wireframu a funkčních prototypech."})}),e.jsx(a,{title:"Internet of Things",href:"#",image:e.jsx("img",{src:"https://picsum.photos/seed/iot/80/80",alt:""}),children:e.jsx("p",{children:"Digitalizujte své firemní procesy za pomoci IoT. My vám pro něj vytvoříme hardware i software. Zároveň nás zajímá, jak se bude produkt používat v praxi."})})]})]};var l,m,d;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(d=(m=n.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var p,u,k;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Bez ikony',
  args: {
    image: undefined,
    title: 'Atlassian řešení',
    children: <p>
        Jsme partnerem jedné z nejprogresivnějších IT společností současnosti – Atlassian. V naší
        firmě využíváme produkty Atlassian a poskytujeme k nim kompletní služby.
      </p>
  }
}`,...(k=(u=o.parameters)==null?void 0:u.docs)==null?void 0:k.source}}};var h,v,g;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Kontejner (subgrid mřížka)',
  decorators: [Story => <CrosslinkContainer style={{
    width: 'min(80rem, 92vw)'
  }}>
        <Story />
        <CrosslinkItem title="Design" href="#" image={<img src="https://picsum.photos/seed/design/80/80" alt="" />}>
          <p>
            Našim aplikacím uživatelé rozumějí. Design UI stavíme na auditu a uživatelském výzkumu,
            přehledném wireframu a funkčních prototypech.
          </p>
        </CrosslinkItem>
        <CrosslinkItem title="Internet of Things" href="#" image={<img src="https://picsum.photos/seed/iot/80/80" alt="" />}>
          <p>
            Digitalizujte své firemní procesy za pomoci IoT. My vám pro něj vytvoříme hardware i
            software. Zároveň nás zajímá, jak se bude produkt používat v praxi.
          </p>
        </CrosslinkItem>
      </CrosslinkContainer>]
}`,...(g=(v=r.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};const R=["Zakladni","BezIkony","Kontejner"];export{o as BezIkony,r as Kontejner,n as Zakladni,R as __namedExportsOrder,K as default};
