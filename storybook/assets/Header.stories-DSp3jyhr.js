import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{H as y}from"./Header-fR3Afi6L.js";import{a as v}from"./Button-CyF0fFuh.js";import{L as x}from"./LanguageSwitch-B5d6pg4T.js";import{L as z}from"./Logo-DaTOpHeX.js";import"./index-Bc2G9s8g.js";const S=e.jsx(z,{}),j=e.jsx(x,{current:{code:"cz"},options:[{code:"sk",href:"/sk/"},{code:"en",href:"/en/"}]}),B=[{label:"Služby",children:[{label:"Digitální řešení na míru",href:"/digitalni-reseni-na-miru/"},{label:"Automatizace a transformace",href:"/automatizace-a-transformace/"},{label:"Design",href:"/design/"},{label:"Atlassian řešení",href:"/atlassian-reseni/"},{label:"Internet of Things",href:"/internet-of-things/"},{label:"Business Intelligence",href:"/business-intelligence/"}]},{label:"Řešení",children:[{label:"Rescue and Care",href:"/rescue-care/"},{label:"Keycloak",href:"/keycloak/"},{label:"Školení",href:"/skoleni/"}]},{label:"Reference",href:"/reference/"},{label:"O nás",href:"/o-nas/"},{label:"Kariéra",href:"/kariera/"},{label:"Blog",href:"/blog/"}],M={title:"Bloky/Header",component:y,parameters:{layout:"fullscreen",backgrounds:{default:"dark"}},tags:["autodocs"],argTypes:{logoHref:{control:"text"},submenuLinkLabel:{control:"text"}},args:{logo:S,logoHref:"/",items:B,cta:e.jsx(v,{variant:"secondary",href:"#kontakt",children:"Kontakty"}),language:j},decorators:[s=>e.jsx("div",{style:{minHeight:"32rem",background:"var(--color-surface-base)"},children:e.jsx(s,{})})]},a={name:"Základní"},r={name:"Se submenu",parameters:{docs:{description:{story:'Podmenu se na desktopu otevírá hoverem/focusem na položku „Služby" nebo „Řešení", případně klikem (aria-expanded).'}}},play:async({canvasElement:s})=>{const t=s.querySelector("button[aria-expanded]");t==null||t.click()}},o={name:"Mobilní pohled",parameters:{viewport:{defaultViewport:"mobile2"},docs:{description:{story:"Pod 992px se navigace skrývá za hamburger; submenu se rozbaluje na klik pod položkou."}}}},n={name:"Bez jazyka a CTA",args:{cta:void 0,language:void 0}};var l,c,i;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(i=(c=a.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var d,u,m;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Se submenu',
  parameters: {
    docs: {
      description: {
        story: 'Podmenu se na desktopu otevírá hoverem/focusem na položku „Služby" nebo „Řešení", případně klikem (aria-expanded).'
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    // Rozklikne první submenu, aby bylo hned vidět.
    const opener = canvasElement.querySelector<HTMLButtonElement>('button[aria-expanded]');
    opener?.click();
  }
}`,...(m=(u=r.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var p,b,k;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Mobilní pohled',
  parameters: {
    viewport: {
      defaultViewport: 'mobile2'
    },
    docs: {
      description: {
        story: 'Pod 992px se navigace skrývá za hamburger; submenu se rozbaluje na klik pod položkou.'
      }
    }
  }
}`,...(k=(b=o.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};var f,g,h;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Bez jazyka a CTA',
  args: {
    cta: undefined,
    language: undefined
  }
}`,...(h=(g=n.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};const T=["Zakladni","SeSubmenu","Mobil","BezJazykaACta"];export{n as BezJazykaACta,o as Mobil,r as SeSubmenu,a as Zakladni,T as __namedExportsOrder,M as default};
