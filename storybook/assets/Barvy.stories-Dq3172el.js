import{j as r}from"./jsx-runtime-DFAAy_2V.js";import{b as u}from"./tokens-data-DWQEFIER.js";import"./index-Bc2G9s8g.js";const w={title:"Základy/Barvy",parameters:{layout:"padded",docs:{description:{component:"Galerie barevných tokenů — data se čtou z @bootiq-hub/design-tokens/tokens.json,\n takže po každém `pnpm build:tokens` odpovídají skutečnosti."}}}};function j({name:e,value:t}){return r.jsxs("div",{style:{width:156},children:[r.jsx("div",{style:{height:72,borderRadius:"var(--radius-sm)",background:`var(--${e})`,border:"1px solid var(--color-alpha-white-10)"}}),r.jsxs("div",{style:{marginTop:6,fontSize:12,color:"var(--color-text-primary)",fontFamily:"monospace"},children:["--",e]}),r.jsx("div",{style:{fontSize:11,color:"var(--color-text-secondary)",fontFamily:"monospace"},children:t})]})}function o({title:e,prefix:t,exclude:h}){return r.jsxs("section",{style:{marginBottom:32},children:[r.jsx("h3",{style:{fontFamily:"var(--font-family-display)",color:"var(--color-text-primary)",fontSize:"var(--font-size-lg)",fontWeight:500},children:e}),r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:16},children:u(t,h).map(([l,b])=>r.jsx(j,{name:l,value:b},l))})]})}const a={render:()=>r.jsxs("div",{children:[r.jsx(o,{title:"Brand",prefix:"color-brand"}),r.jsx(o,{title:"Neutrální",prefix:"color-neutral"}),r.jsx(o,{title:"Průhledné (overlay, bordery, tlumený text)",prefix:"color-alpha"}),r.jsx(o,{title:"Zpětná vazba",prefix:"color-feedback"})]})},n={name:"Sémantické",render:()=>r.jsxs("div",{children:[r.jsx(o,{title:"Text",prefix:"color-text"}),r.jsx(o,{title:"Plochy",prefix:"color-surface"}),r.jsx(o,{title:"Bordery",prefix:"color-border"})]})},i={render:()=>r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:16},children:u("gradient").map(([e,t])=>r.jsxs("div",{style:{width:320},children:[r.jsx("div",{style:{height:120,borderRadius:"var(--radius-sm)",background:`var(--${e})`,border:"1px solid var(--color-alpha-white-10)"}}),r.jsxs("div",{style:{marginTop:6,fontSize:12,color:"var(--color-text-primary)",fontFamily:"monospace"},children:["--",e]}),r.jsx("div",{style:{fontSize:11,color:"var(--color-text-secondary)",fontFamily:"monospace",wordBreak:"break-all"},children:t})]},e))})};var s,d,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div>
      <Group title="Brand" prefix="color-brand" />
      <Group title="Neutrální" prefix="color-neutral" />
      <Group title="Průhledné (overlay, bordery, tlumený text)" prefix="color-alpha" />
      <Group title="Zpětná vazba" prefix="color-feedback" />
    </div>
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var p,x,m;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Sémantické',
  render: () => <div>
      <Group title="Text" prefix="color-text" />
      <Group title="Plochy" prefix="color-surface" />
      <Group title="Bordery" prefix="color-border" />
    </div>
}`,...(m=(x=n.parameters)==null?void 0:x.docs)==null?void 0:m.source}}};var v,y,f;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16
  }}>
      {byPrefix('gradient').map(([name, value]) => <div key={name} style={{
      width: 320
    }}>
          <div style={{
        height: 120,
        borderRadius: 'var(--radius-sm)',
        background: \`var(--\${name})\`,
        border: '1px solid var(--color-alpha-white-10)'
      }} />
          <div style={{
        marginTop: 6,
        fontSize: 12,
        color: 'var(--color-text-primary)',
        fontFamily: 'monospace'
      }}>
            --{name}
          </div>
          <div style={{
        fontSize: 11,
        color: 'var(--color-text-secondary)',
        fontFamily: 'monospace',
        wordBreak: 'break-all'
      }}>
            {value}
          </div>
        </div>)}
    </div>
}`,...(f=(y=i.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};const z=["Paleta","Semanticke","Gradienty"];export{i as Gradienty,a as Paleta,n as Semanticke,z as __namedExportsOrder,w as default};
