import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{C as h}from"./ContactForm-DOZ4xJWu.js";import{I as s,T as x}from"./Input-CiNfTbUK.js";import{C as g}from"./Checkbox-BhxQhhz8.js";import"./index-Bc2G9s8g.js";import"./Button-CyF0fFuh.js";const k=e.jsxs(e.Fragment,{children:["Odesláním souhlasíte se ",e.jsx("a",{href:"#",children:"Zpracováním osobních údajů"})]}),z={title:"Bloky/Kontaktní formulář",component:h,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text"},submitLabel:{control:"text"},submitting:{control:"boolean"}},args:{gdpr:k,onSubmit:o=>o.preventDefault()},decorators:[o=>e.jsx("div",{style:{width:600},children:e.jsx(o,{})})]},a={name:"Základní"},t={name:"Stav odesílání",args:{submitting:!0}},r={name:"Vlastní pole",args:{title:"Poptávka školení",children:e.jsxs(e.Fragment,{children:[e.jsx(s,{label:"Firma",name:"company",placeholder:"Název firmy"}),e.jsx(s,{label:"E-mail",name:"email",type:"email",placeholder:"kontakt@firma.cz",required:!0}),e.jsx(x,{label:"Co potřebujete?",name:"message",placeholder:"Popište nám svou představu…"}),e.jsx(g,{label:"Chci dostávat novinky z BOOTIQ",name:"newsletter"})]})}};var n,l,m;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var i,c,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Stav odesílání',
  args: {
    submitting: true
  }
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var d,u,b;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Vlastní pole',
  args: {
    title: 'Poptávka školení',
    children: <>
        <Input label="Firma" name="company" placeholder="Název firmy" />
        <Input label="E-mail" name="email" type="email" placeholder="kontakt@firma.cz" required />
        <Textarea label="Co potřebujete?" name="message" placeholder="Popište nám svou představu…" />
        <Checkbox label="Chci dostávat novinky z BOOTIQ" name="newsletter" />
      </>
  }
}`,...(b=(u=r.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};const I=["Zakladni","Odesilani","VlastniPole"];export{t as Odesilani,r as VlastniPole,a as Zakladni,I as __namedExportsOrder,z as default};
