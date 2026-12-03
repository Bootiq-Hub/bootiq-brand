import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{S as v}from"./Section-XquApAsF.js";import{a as x,B as n}from"./BlogItem-D0HN80iU.js";import{S}from"./SectionHeading-BfVWWntM.js";import{B as j}from"./Button-CyF0fFuh.js";import"./index-Bc2G9s8g.js";function k({overline:h,title:r,action:y,children:B,...f}){return e.jsx(v,{heading:r&&e.jsx(S,{overline:h,title:r,align:"center"}),action:y,...f,children:e.jsx(x,{children:B})})}k.__docgenInfo={description:"Bloková sekce blogu (web: `.sectionContainer` s `.blogContainer`) —\nkompozice Section + SectionHeading + BlogGrid.",methods:[],displayName:"BlogSection",props:{overline:{required:!1,tsType:{name:"ReactNode"},description:'Overline nad nadpisem (web: „články z naší dílny").'},title:{required:!1,tsType:{name:"ReactNode"},description:'Nadpis sekce (web: „BOOTIQ BLOG", na homepage centrovaný).'},action:{required:!1,tsType:{name:"ReactNode"},description:"Akce pod mřížkou — typicky `<Button withArrow>Všechny články</Button>`."},children:{required:!1,tsType:{name:"ReactNode"},description:"Karty článků — `<BlogItem/>` elementy, vykreslí se v `<BlogGrid/>`."}},composes:["Omit"]};const T=e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Produkční nasazení Keycloaku",href:"#",image:e.jsx("img",{src:"https://picsum.photos/seed/keycloak/640/360",alt:"",width:640,height:360}),date:"12. 6. 2026",readingTime:"5 min čtení"}),e.jsx(n,{title:"Robot pro Škoda Auto: automatizace IT provozu",href:"#",image:e.jsx("img",{src:"https://picsum.photos/seed/skoda/640/360",alt:"",width:640,height:360}),date:"28. 5. 2026",readingTime:"7 min čtení"}),e.jsx(n,{title:"Jak stavíme design systém nad tokeny z Figmy",href:"#",image:e.jsx("img",{src:"https://picsum.photos/seed/tokens/640/360",alt:"",width:640,height:360}),date:"14. 5. 2026",readingTime:"6 min čtení"})]}),R={title:"Bloky/BlogSection",component:k,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{overline:{control:"text"},title:{control:"text"}},args:{overline:"články z naší dílny",title:"BOOTIQ BLOG",children:T}},t={name:"Základní"},a={name:"S tlačítkem",args:{action:e.jsx(j,{variant:"default",withArrow:!0,children:"Všechny články"})}},o={name:"Bez hlavičky",args:{overline:void 0,title:void 0}};var i,s,c;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(c=(s=t.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var l,d,m;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'S tlačítkem',
  args: {
    action: <Button variant="default" withArrow>
        Všechny články
      </Button>
  }
}`,...(m=(d=a.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,g,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Bez hlavičky',
  args: {
    overline: undefined,
    title: undefined
  }
}`,...(u=(g=o.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};const A=["Zakladni","STlacitkem","BezHlavicky"];export{o as BezHlavicky,a as STlacitkem,t as Zakladni,A as __namedExportsOrder,R as default};
