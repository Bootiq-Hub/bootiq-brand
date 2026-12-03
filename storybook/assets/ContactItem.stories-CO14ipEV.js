import{j as a}from"./jsx-runtime-DFAAy_2V.js";import{C as r,a as x}from"./ContactItem-B7fN5L3Z.js";import"./index-Bc2G9s8g.js";const M=a.jsx("img",{src:"https://picsum.photos/seed/filip/200/280",alt:"Filip Mejzlík"}),f={title:"Komponenty/ContactItem",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{name:{control:"text"},position:{control:"text"},email:{control:"text"},phone:{control:"text"}},args:{name:"Filip Mejzlík",position:"Obchodní manažer",phone:"+420 730 102 115",email:"filip.mejzlik@bootiq.io",image:M}},e={name:"Základní"},o={name:"Bez fotky",args:{image:void 0,name:"Michal Hacker",position:"CEO"}},t={name:"Jen e-mail",args:{name:"Kateřina Marešová",position:"HR manažerka",phone:void 0,email:"katerina.maresova@bootiq.io",image:a.jsx("img",{src:"https://picsum.photos/seed/katka/200/280",alt:"Kateřina Marešová"})}},i={name:"Kontejner (mřížka)",decorators:[v=>a.jsxs(x,{style:{width:"min(70rem, 90vw)"},children:[a.jsx(v,{}),a.jsx(r,{name:"Michal Hacker",position:"CEO",phone:"+420 725 882 300",email:"michal.hacker@bootiq.io",image:a.jsx("img",{src:"https://picsum.photos/seed/michal/200/280",alt:"Michal Hacker"})}),a.jsx(r,{name:"Kateřina Marešová",position:"HR manažerka",phone:"+420 724 614 674",email:"katerina.maresova@bootiq.io",image:a.jsx("img",{src:"https://picsum.photos/seed/katka/200/280",alt:"Kateřina Marešová"})})]})]};var n,s,m;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(m=(s=e.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var c,p,l;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Bez fotky',
  args: {
    image: undefined,
    name: 'Michal Hacker',
    position: 'CEO'
  }
}`,...(l=(p=o.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var d,h,k;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Jen e-mail',
  args: {
    name: 'Kateřina Marešová',
    position: 'HR manažerka',
    phone: undefined,
    email: 'katerina.maresova@bootiq.io',
    image: <img src="https://picsum.photos/seed/katka/200/280" alt="Kateřina Marešová" />
  }
}`,...(k=(h=t.parameters)==null?void 0:h.docs)==null?void 0:k.source}}};var g,u,j;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Kontejner (mřížka)',
  decorators: [Story => <ContactContainer style={{
    width: 'min(70rem, 90vw)'
  }}>
        <Story />
        <ContactItem name="Michal Hacker" position="CEO" phone="+420 725 882 300" email="michal.hacker@bootiq.io" image={<img src="https://picsum.photos/seed/michal/200/280" alt="Michal Hacker" />} />
        <ContactItem name="Kateřina Marešová" position="HR manažerka" phone="+420 724 614 674" email="katerina.maresova@bootiq.io" image={<img src="https://picsum.photos/seed/katka/200/280" alt="Kateřina Marešová" />} />
      </ContactContainer>]
}`,...(j=(u=i.parameters)==null?void 0:u.docs)==null?void 0:j.source}}};const H=["Zakladni","BezFotky","JenEmail","Kontejner"];export{o as BezFotky,t as JenEmail,i as Kontejner,e as Zakladni,H as __namedExportsOrder,f as default};
