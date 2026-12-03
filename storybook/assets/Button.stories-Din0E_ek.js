import{j as r}from"./jsx-runtime-DFAAy_2V.js";import{B as a}from"./Button-CyF0fFuh.js";import"./index-Bc2G9s8g.js";const F={title:"Komponenty/Button",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"inline-radio",options:["primary","secondary","tertiary"],description:"Figma: Primary/Secondary/Tertiary ↔ web: --primary/--outline/--default"},withArrow:{control:"boolean"},fullWidth:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},children:{control:"text"}},args:{children:"Kontaktujte nás",variant:"primary",withArrow:!1,fullWidth:!1,loading:!1,disabled:!1}},t={},o={args:{variant:"secondary"}},n={args:{variant:"tertiary"}},s={name:"Se šipkou",args:{withArrow:!0,children:"Případové studie"}},i={render:e=>r.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center",flexWrap:"wrap"},children:[r.jsx(a,{...e,variant:"primary",children:"Primary"}),r.jsx(a,{...e,variant:"secondary",children:"Secondary"}),r.jsx(a,{...e,variant:"tertiary",children:"Tertiary"})]})},d={render:e=>r.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center",flexWrap:"wrap"},children:[r.jsx(a,{...e,children:"Výchozí"}),r.jsx(a,{...e,disabled:!0,children:"Disabled"}),r.jsx(a,{...e,loading:!0,children:"Načítání"}),r.jsx(a,{...e,withArrow:!0,children:"Se šipkou"})]})},c={name:"Dlouhý obsah",render:e=>r.jsxs("div",{style:{width:320,display:"grid",gap:"1rem"},children:[r.jsx(a,{...e,children:"Chci vědět víc o dlouhodobé spolupráci s BOOTIQ"}),r.jsx(a,{...e,fullWidth:!0,variant:"secondary",children:"Full width"})]})};var l,p,u;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(u=(p=t.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,y,h;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...(h=(y=o.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};var g,v,x;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    variant: 'tertiary'
  }
}`,...(x=(v=n.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var B,S,w;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Se šipkou',
  args: {
    withArrow: true,
    children: 'Případové studie'
  }
}`,...(w=(S=s.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var f,b,j;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="tertiary">
        Tertiary
      </Button>
    </div>
}`,...(j=(b=i.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var T,W,k;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      <Button {...args}>Výchozí</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} loading>
        Načítání
      </Button>
      <Button {...args} withArrow>
        Se šipkou
      </Button>
    </div>
}`,...(k=(W=d.parameters)==null?void 0:W.docs)==null?void 0:k.source}}};var O,P,A;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Dlouhý obsah',
  render: args => <div style={{
    width: 320,
    display: 'grid',
    gap: '1rem'
  }}>
      <Button {...args}>Chci vědět víc o dlouhodobé spolupráci s BOOTIQ</Button>
      <Button {...args} fullWidth variant="secondary">
        Full width
      </Button>
    </div>
}`,...(A=(P=c.parameters)==null?void 0:P.docs)==null?void 0:A.source}}};const z=["Primary","Secondary","Tertiary","SeSipkou","Varianty","Stavy","DlouhyObsah"];export{c as DlouhyObsah,t as Primary,s as SeSipkou,o as Secondary,d as Stavy,n as Tertiary,i as Varianty,z as __namedExportsOrder,F as default};
