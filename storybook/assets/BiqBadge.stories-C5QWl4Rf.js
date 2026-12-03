import{j as e}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const z="_biqBadge_121o5_3",_="_logo_121o5_35",w="_text_121o5_50",V="_fixed_121o5_13",r={biqBadge:z,logo:_,text:w,fixed:V};function Z(...o){return o.filter(Boolean).join(" ")}function S(){return e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 419.04 177.38","aria-hidden":"true",children:e.jsx("path",{fill:"#f7e336",d:"M419.04,88.69h-44.34c0-24.49-19.85-44.34-44.34-44.34s-44.34,19.85-44.34,44.34,19.85,44.34,44.34,44.34v44.34c-48.99,0-88.68-39.71-88.68-88.68S281.37,0,330.36,0s88.68,39.71,88.68,88.69ZM221.84,2.64h-44.34v172.1h44.34V2.64ZM158.1,123.67c0,34.97-26.34,51.46-59.34,51.46H0V2.78h96.79c34.97,0,55.89,16.74,55.89,46.29,0,14.77-6.89,29.05-18.71,35.7,16.99,7.14,24.13,21.17,24.13,38.9ZM41.85,70h53.22c9.6,0,14.77-6.64,14.77-16s-4.92-15.27-15.26-15.27h-52.73v31.27ZM114.76,121.21c0-10.34-5.9-17.48-16.99-17.48h-55.93v35.21h55.68c11.08,0,17.23-7.88,17.23-17.73ZM330.36,88.68v44.35c24.49,0,44.34,19.85,44.34,44.34h44.34c0-48.99-39.71-88.69-88.68-88.69Z"})})}function b({logo:o=e.jsx(S,{}),children:n="Jsme součástí BIQ Group",href:d="https://www.biq.group/",fixed:B=!1,className:q,...i}){const c=Z(r.biqBadge,B&&r.fixed,q),u=e.jsxs(e.Fragment,{children:[o&&e.jsx("span",{className:r.logo,children:o}),n&&e.jsx("span",{className:r.text,children:n})]});return d?e.jsx("a",{href:d,target:"_blank",rel:"noreferrer",className:c,...i,children:u}):e.jsx("div",{className:c,...i,children:u})}b.__docgenInfo={description:'Badge „Jsme součástí BIQ Group" (web: `.biqBadge`). Tmavý gradientní čip\ns logem BIQ a textem, odkazuje na biq.group. S `fixed` se lepí na pravý\nokraj viewportu a text vyjíždí při hoveru — jako na produkci.',methods:[],displayName:"BiqBadge",props:{logo:{required:!1,tsType:{name:"ReactNode"},description:"Logo ve čtvercovém slotu vlevo; výchozí je oficiální značka BIQ Group.",defaultValue:{value:"<BiqLogo />",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Text badge (web: `.biqBadge-text`).",defaultValue:{value:"'Jsme součástí BIQ Group'",computed:!1}},href:{required:!1,tsType:{name:"string"},description:"Cílový odkaz — je-li zadán, badge se vykreslí jako `<a>`, jinak jako `<div>`.",defaultValue:{value:"'https://www.biq.group/'",computed:!1}},fixed:{required:!1,tsType:{name:"boolean"},description:`Vyjížděcí režim u pravého okraje viewportu (web: fixed, top 50vh).
Sbalený stav ukazuje jen logo; po najetí/focusu vyjede text.`,defaultValue:{value:"false",computed:!1}}},composes:["AnchorHTMLAttributes"]};const N={title:"Komponenty/BiqBadge",component:b,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{children:{control:"text"},href:{control:"text"}}},a={name:"Základní"},t={name:"Vyjížděcí u pravého okraje",args:{fixed:!0},parameters:{layout:"fullscreen",docs:{description:{story:"Jako na produkci: fixně u pravého okraje (top 50vh), sbaleno jen logo, text vyjede při najetí myší nebo focusu."}}},decorators:[o=>e.jsx("div",{style:{minHeight:"100vh",background:"var(--color-surface-base)"},children:e.jsx(o,{})})]},s={name:"Bez odkazu",args:{href:void 0}};var l,p,m,v,f;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Základní'
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"Logo, text i odkaz na biq.group jsou vestavěné defaulty.",...(f=(v=a.parameters)==null?void 0:v.docs)==null?void 0:f.description}}};var g,j,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Vyjížděcí u pravého okraje',
  args: {
    fixed: true
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Jako na produkci: fixně u pravého okraje (top 50vh), sbaleno jen logo, text vyjede při najetí myší nebo focusu.'
      }
    }
  },
  decorators: [Story => <div style={{
    minHeight: '100vh',
    background: 'var(--color-surface-base)'
  }}>
        <Story />
      </div>]
}`,...(x=(j=t.parameters)==null?void 0:j.docs)==null?void 0:x.source}}};var h,k,y;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Bez odkazu',
  args: {
    href: undefined
  }
}`,...(y=(k=s.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};const I=["Zakladni","Vyjizdeci","BezOdkazu"];export{s as BezOdkazu,t as Vyjizdeci,a as Zakladni,I as __namedExportsOrder,N as default};
