import{j as r}from"./jsx-runtime-DFAAy_2V.js";import{b as p}from"./tokens-data-DWQEFIER.js";import"./index-Bc2G9s8g.js";const u={title:"Základy/Efekty",parameters:{layout:"padded"}},n={name:"Stíny",render:()=>r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:48,padding:24},children:p("shadow").map(([e,o])=>r.jsxs("div",{style:{width:220},children:[r.jsx("div",{style:{height:110,borderRadius:"var(--radius-sm)",background:"var(--color-surface-raised)",boxShadow:`var(--${e})`,border:"1px solid var(--color-alpha-white-10)"}}),r.jsxs("div",{style:{marginTop:12,fontSize:12,fontFamily:"monospace",color:"var(--color-text-primary)"},children:["--",e]}),r.jsx("div",{style:{fontSize:11,fontFamily:"monospace",color:"var(--color-text-secondary)"},children:o})]},e))})},a={render:()=>r.jsxs("div",{style:{display:"grid",gap:12},children:[p("motion").map(([e,o])=>r.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[r.jsxs("code",{style:{width:260,fontSize:12,color:"var(--color-text-secondary)"},children:["--",e]}),r.jsx("code",{style:{fontSize:12,color:"var(--color-text-primary)"},children:o})]},e)),r.jsxs("p",{style:{color:"var(--color-text-secondary)",maxWidth:480},children:["Hover ukázka (duration-base):"," ",r.jsx("span",{style:{display:"inline-block",padding:"4px 12px",borderRadius:"var(--radius-sm)",background:"var(--color-brand-yellow)",color:"var(--color-neutral-800)",transition:"transform var(--motion-duration-base) var(--motion-easing-default)",cursor:"pointer"},onMouseEnter:e=>e.currentTarget.style.transform="translateX(10px)",onMouseLeave:e=>e.currentTarget.style.transform="translateX(0)",children:"najeď myší"})]})]})};var t,s,i;n.parameters={...n.parameters,docs:{...(t=n.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'Stíny',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 48,
    padding: 24
  }}>
      {byPrefix('shadow').map(([name, value]) => <div key={name} style={{
      width: 220
    }}>
          <div style={{
        height: 110,
        borderRadius: 'var(--radius-sm)',
        background: 'var(--color-surface-raised)',
        boxShadow: \`var(--\${name})\`,
        border: '1px solid var(--color-alpha-white-10)'
      }} />
          <div style={{
        marginTop: 12,
        fontSize: 12,
        fontFamily: 'monospace',
        color: 'var(--color-text-primary)'
      }}>
            --{name}
          </div>
          <div style={{
        fontSize: 11,
        fontFamily: 'monospace',
        color: 'var(--color-text-secondary)'
      }}>
            {value}
          </div>
        </div>)}
    </div>
}`,...(i=(s=n.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};var d,l,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      {byPrefix('motion').map(([name, value]) => <div key={name} style={{
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }}>
          <code style={{
        width: 260,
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
      <p style={{
      color: 'var(--color-text-secondary)',
      maxWidth: 480
    }}>
        Hover ukázka (duration-base):{' '}
        <span style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--color-brand-yellow)',
        color: 'var(--color-neutral-800)',
        transition: 'transform var(--motion-duration-base) var(--motion-easing-default)',
        cursor: 'pointer'
      }} onMouseEnter={e => e.currentTarget.style.transform = 'translateX(10px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
          najeď myší
        </span>
      </p>
    </div>
}`,...(c=(l=a.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};const x=["Stiny","Motion"];export{a as Motion,n as Stiny,x as __namedExportsOrder,u as default};
