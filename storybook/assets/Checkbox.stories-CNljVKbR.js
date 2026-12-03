import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{C as h,R as a}from"./Checkbox-BhxQhhz8.js";import"./index-Bc2G9s8g.js";const R={title:"Komponenty/Checkbox a Radio",component:h,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{label:{control:"text"},disabled:{control:"boolean"}},args:{label:"Souhlasím se zpracováním osobních údajů"}},s={name:"Checkbox"},r={name:"Checkbox zaškrtnutý",args:{defaultChecked:!0}},o={name:"Checkbox disabled",args:{disabled:!0}},n={name:"Radio skupina",render:()=>e.jsxs("fieldset",{style:{border:0,display:"grid",gap:"var(--space-3)"},children:[e.jsx(a,{name:"sluzba",label:"Digitální řešení na míru",defaultChecked:!0}),e.jsx(a,{name:"sluzba",label:"Automatizace a transformace"}),e.jsx(a,{name:"sluzba",label:"Design"}),e.jsx(a,{name:"sluzba",label:"Internet of Things",disabled:!0})]})};var t,d,l;s.parameters={...s.parameters,docs:{...(t=s.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'Checkbox'
}`,...(l=(d=s.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var c,i,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Checkbox zaškrtnutý',
  args: {
    defaultChecked: true
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var u,b,p;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Checkbox disabled',
  args: {
    disabled: true
  }
}`,...(p=(b=o.parameters)==null?void 0:b.docs)==null?void 0:p.source}}};var k,x,g;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Radio skupina',
  render: () => <fieldset style={{
    border: 0,
    display: 'grid',
    gap: 'var(--space-3)'
  }}>
      <Radio name="sluzba" label="Digitální řešení na míru" defaultChecked />
      <Radio name="sluzba" label="Automatizace a transformace" />
      <Radio name="sluzba" label="Design" />
      <Radio name="sluzba" label="Internet of Things" disabled />
    </fieldset>
}`,...(g=(x=n.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};const y=["ZakladniCheckbox","Zaskrtnuty","CheckboxDisabled","RadioSkupina"];export{o as CheckboxDisabled,n as RadioSkupina,s as ZakladniCheckbox,r as Zaskrtnuty,y as __namedExportsOrder,R as default};
