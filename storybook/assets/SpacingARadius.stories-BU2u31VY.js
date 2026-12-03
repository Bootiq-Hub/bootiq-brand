import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{b as t}from"./tokens-data-DWQEFIER.js";import"./index-Bc2G9s8g.js";const f={title:"Základy/Spacing a radius",parameters:{layout:"padded"}},a={render:()=>e.jsx("div",{style:{display:"grid",gap:8},children:t("space").map(([r,n])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsxs("code",{style:{width:140,fontSize:11,color:"var(--color-text-secondary)"},children:["--",r," (",n,")"]}),e.jsx("div",{style:{width:`var(--${r})`,height:20,background:"var(--color-brand-yellow)",borderRadius:2}})]},r))})},o={render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:24},children:t("radius").map(([r,n])=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:96,height:96,borderRadius:`var(--${r})`,background:"var(--color-alpha-white-10)",border:"1px solid var(--color-alpha-white-40)"}}),e.jsxs("code",{style:{fontSize:11,color:"var(--color-text-secondary)"},children:["--",r,e.jsx("br",{}),"(",n,")"]})]},r))})},d={render:()=>e.jsx("div",{style:{display:"grid",gap:8},children:t("breakpoint").concat(t("container")).map(([r,n])=>e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[e.jsxs("code",{style:{width:220,fontSize:12,color:"var(--color-text-secondary)"},children:["--",r]}),e.jsx("code",{style:{fontSize:12,color:"var(--color-text-primary)"},children:n})]},r))})};var s,i,l;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 8
  }}>
      {byPrefix('space').map(([name, value]) => <div key={name} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }}>
          <code style={{
        width: 140,
        fontSize: 11,
        color: 'var(--color-text-secondary)'
      }}>
            --{name} ({value})
          </code>
          <div style={{
        width: \`var(--\${name})\`,
        height: 20,
        background: 'var(--color-brand-yellow)',
        borderRadius: 2
      }} />
        </div>)}
    </div>
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var c,p,y;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24
  }}>
      {byPrefix('radius').map(([name, value]) => <div key={name} style={{
      textAlign: 'center'
    }}>
          <div style={{
        width: 96,
        height: 96,
        borderRadius: \`var(--\${name})\`,
        background: 'var(--color-alpha-white-10)',
        border: '1px solid var(--color-alpha-white-40)'
      }} />
          <code style={{
        fontSize: 11,
        color: 'var(--color-text-secondary)'
      }}>
            --{name}
            <br />({value})
          </code>
        </div>)}
    </div>
}`,...(y=(p=o.parameters)==null?void 0:p.docs)==null?void 0:y.source}}};var v,x,m;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 8
  }}>
      {byPrefix('breakpoint').concat(byPrefix('container')).map(([name, value]) => <div key={name} style={{
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }}>
            <code style={{
        width: 220,
        fontSize: 12,
        color: 'var(--color-text-secondary)'
      }}>
              --{name}
            </code>
            <code style={{
        fontSize: 12,
        color: 'var(--color-text-primary)'
      }}>{value}</code>
          </div>)}
    </div>
}`,...(m=(x=d.parameters)==null?void 0:x.docs)==null?void 0:m.source}}};const b=["Spacing","Radius","Breakpointy"];export{d as Breakpointy,o as Radius,a as Spacing,b as __namedExportsOrder,f as default};
