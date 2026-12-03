import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{I as s,T as y}from"./Input-CiNfTbUK.js";import"./index-Bc2G9s8g.js";const z={title:"Komponenty/Input",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{label:{control:"text"},error:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"}},args:{label:"Jméno a příjmení",placeholder:"Jan Novák"},decorators:[V=>e.jsx("div",{style:{width:380},children:e.jsx(V,{})})]},a={name:"Základní"},r={name:"S chybou",args:{error:"Toto pole je povinné",defaultValue:""}},o={args:{disabled:!0,defaultValue:"info@bootiq.io"}},l={name:"Víceřádkové (Textarea)",render:()=>e.jsx(y,{label:"Vaše zpráva",placeholder:"Popište nám svůj projekt…"})},t={name:"Ukázka formuláře",render:()=>e.jsxs("form",{style:{display:"grid",gap:"var(--space-5)"},children:[e.jsx(s,{label:"Jméno a příjmení",placeholder:"Jan Novák"}),e.jsx(s,{label:"E-mail",type:"email",placeholder:"jan@firma.cz"}),e.jsx(s,{label:"Telefon",type:"tel",error:"Zadejte platné telefonní číslo",defaultValue:"123"}),e.jsx(y,{label:"Zpráva",placeholder:"Popište nám svůj projekt…"})]})};var n,p,c;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(c=(p=a.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,m,i;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'S chybou',
  args: {
    error: 'Toto pole je povinné',
    defaultValue: ''
  }
}`,...(i=(m=r.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var u,j,b;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'info@bootiq.io'
  }
}`,...(b=(j=o.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};var f,v,x;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Víceřádkové (Textarea)',
  render: () => <Textarea label="Vaše zpráva" placeholder="Popište nám svůj projekt…" />
}`,...(x=(v=l.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var k,h,g;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Ukázka formuláře',
  render: () => <form style={{
    display: 'grid',
    gap: 'var(--space-5)'
  }}>
      <Input label="Jméno a příjmení" placeholder="Jan Novák" />
      <Input label="E-mail" type="email" placeholder="jan@firma.cz" />
      <Input label="Telefon" type="tel" error="Zadejte platné telefonní číslo" defaultValue="123" />
      <Textarea label="Zpráva" placeholder="Popište nám svůj projekt…" />
    </form>
}`,...(g=(h=t.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};const I=["Zakladni","SChybou","Disabled","Viceradkove","Formular"];export{o as Disabled,t as Formular,r as SChybou,l as Viceradkove,a as Zakladni,I as __namedExportsOrder,z as default};
