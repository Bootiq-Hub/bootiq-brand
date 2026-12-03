import{j as t}from"./jsx-runtime-DFAAy_2V.js";import{b as o,t as l}from"./tokens-data-DWQEFIER.js";import"./index-Bc2G9s8g.js";const k={title:"Základy/Typografie",parameters:{layout:"padded"}},h=[{key:"h1",label:"H1",sample:"Tvoříme chytrá řešení",weight:"var(--font-weight-medium)"},{key:"h2",label:"H2",sample:"Tvoříme chytrá řešení",weight:"var(--font-weight-medium)"},{key:"h3",label:"H3",sample:"Tvoříme chytrá řešení",weight:"var(--font-weight-medium)"},{key:"h4",label:"H4",sample:"Tvoříme chytrá digitální řešení",weight:"var(--font-weight-medium)"},{key:"h5",label:"H5",sample:"Tvoříme chytrá digitální řešení",weight:"var(--font-weight-medium)"},{key:"h6",label:"H6",sample:"Tvoříme chytrá digitální řešení",weight:"var(--font-weight-medium)"},{key:"h7",label:"H7",sample:"Tvoříme chytrá digitální řešení",weight:"var(--font-weight-medium)"},{key:"subheadline",label:"Subheadline (H8)",sample:"Hledáte silného a dlouhodobého partnera?",weight:"var(--font-weight-light)"},{key:"body-1",label:"Body 1",sample:"Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie.",weight:"var(--font-weight-regular)"},{key:"body-2",label:"Body 2",sample:"Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie.",weight:"var(--font-weight-regular)"},{key:"body-3",label:"Body 3",sample:"Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie.",weight:"var(--font-weight-regular)"},{key:"overline",label:"Overline (O1)",sample:"CO DĚLÁME",weight:"var(--font-weight-semibold)"}],a={name:"Textové styly",render:()=>t.jsx("div",{style:{display:"grid",gap:24},children:h.map(({key:e,label:n,sample:v,weight:p})=>t.jsxs("div",{style:{borderBottom:"1px solid var(--color-alpha-white-10)",paddingBottom:16},children:[t.jsxs("div",{style:{fontSize:11,fontFamily:"monospace",color:"var(--color-text-secondary)",marginBottom:4},children:[n," · size ",l[`text-style-${e}-size`]," · line-height"," ",l[`text-style-${e}-line-height`]," · tracking"," ",l[`text-style-${e}-tracking`]]}),t.jsx("div",{style:{fontFamily:e.startsWith("body")||e==="subheadline"||e==="overline"?"var(--font-family-body)":"var(--font-family-display)",fontSize:`var(--text-style-${e}-size)`,lineHeight:`var(--text-style-${e}-line-height)`,letterSpacing:`var(--text-style-${e}-tracking)`,fontWeight:p,color:"var(--color-text-primary)",overflowWrap:"break-word"},children:v})]},e))})},i={name:"Škála velikostí a vah",render:()=>t.jsxs("div",{style:{display:"grid",gap:32},children:[t.jsxs("section",{children:[t.jsx("h3",{style:{color:"var(--color-text-primary)",fontFamily:"var(--font-family-display)"},children:"Velikosti"}),o("font-size").map(([e,n])=>t.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:16,marginBottom:8},children:[t.jsxs("code",{style:{width:160,fontSize:11,color:"var(--color-text-secondary)"},children:["--",e," (",n,")"]}),t.jsx("span",{style:{fontSize:`var(--${e})`,fontFamily:"var(--font-family-display)",color:"var(--color-text-primary)",lineHeight:1.1},children:"BOOTIQ"})]},e))]}),t.jsxs("section",{children:[t.jsx("h3",{style:{color:"var(--color-text-primary)",fontFamily:"var(--font-family-display)"},children:"Váhy a prostrkání"}),o("font-weight").map(([e,n])=>t.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:16,marginBottom:4},children:[t.jsxs("code",{style:{width:200,fontSize:11,color:"var(--color-text-secondary)"},children:["--",e," (",n,")"]}),t.jsx("span",{style:{fontWeight:`var(--${e})`,fontFamily:"var(--font-family-display)",fontSize:20,color:"var(--color-text-primary)"},children:"Chytrá digitální řešení"})]},e)),o("font-tracking").map(([e,n])=>t.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:16,marginBottom:4},children:[t.jsxs("code",{style:{width:200,fontSize:11,color:"var(--color-text-secondary)"},children:["--",e," (",n,")"]}),t.jsx("span",{style:{letterSpacing:`var(--${e})`,fontFamily:"var(--font-family-display)",fontSize:20,color:"var(--color-text-primary)"},children:"Chytrá digitální řešení"})]},e))]}),t.jsxs("section",{children:[t.jsx("h3",{style:{color:"var(--color-text-primary)",fontFamily:"var(--font-family-display)"},children:"Rodiny"}),o("font-family").map(([e,n])=>t.jsxs("div",{style:{marginBottom:8},children:[t.jsxs("code",{style:{fontSize:11,color:"var(--color-text-secondary)"},children:["--",e,": ",n]}),t.jsx("div",{style:{fontFamily:`var(--${e})`,fontSize:24,color:"var(--color-text-primary)"},children:"Příliš žluťoučký kůň úpěl ďábelské ódy 0123456789"})]},e))]})]})};var r,s,y;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Textové styly',
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      {textStyles.map(({
      key,
      label,
      sample,
      weight
    }) => <div key={key} style={{
      borderBottom: '1px solid var(--color-alpha-white-10)',
      paddingBottom: 16
    }}>
          <div style={{
        fontSize: 11,
        fontFamily: 'monospace',
        color: 'var(--color-text-secondary)',
        marginBottom: 4
      }}>
            {label} · size {tokens[\`text-style-\${key}-size\`]} · line-height{' '}
            {tokens[\`text-style-\${key}-line-height\`]} · tracking{' '}
            {tokens[\`text-style-\${key}-tracking\`]}
          </div>
          <div style={{
        fontFamily: key.startsWith('body') || key === 'subheadline' || key === 'overline' ? 'var(--font-family-body)' : 'var(--font-family-display)',
        fontSize: \`var(--text-style-\${key}-size)\`,
        lineHeight: \`var(--text-style-\${key}-line-height)\`,
        letterSpacing: \`var(--text-style-\${key}-tracking)\`,
        fontWeight: weight,
        color: 'var(--color-text-primary)',
        overflowWrap: 'break-word'
      }}>
            {sample}
          </div>
        </div>)}
    </div>
}`,...(y=(s=a.parameters)==null?void 0:s.docs)==null?void 0:y.source}}};var d,m,c;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Škála velikostí a vah',
  render: () => <div style={{
    display: 'grid',
    gap: 32
  }}>
      <section>
        <h3 style={{
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-family-display)'
      }}>
          Velikosti
        </h3>
        {byPrefix('font-size').map(([name, value]) => <div key={name} style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 16,
        marginBottom: 8
      }}>
            <code style={{
          width: 160,
          fontSize: 11,
          color: 'var(--color-text-secondary)'
        }}>
              --{name} ({value})
            </code>
            <span style={{
          fontSize: \`var(--\${name})\`,
          fontFamily: 'var(--font-family-display)',
          color: 'var(--color-text-primary)',
          lineHeight: 1.1
        }}>
              BOOTIQ
            </span>
          </div>)}
      </section>
      <section>
        <h3 style={{
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-family-display)'
      }}>
          Váhy a prostrkání
        </h3>
        {byPrefix('font-weight').map(([name, value]) => <div key={name} style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 16,
        marginBottom: 4
      }}>
            <code style={{
          width: 200,
          fontSize: 11,
          color: 'var(--color-text-secondary)'
        }}>
              --{name} ({value})
            </code>
            <span style={{
          fontWeight: \`var(--\${name})\` as never,
          fontFamily: 'var(--font-family-display)',
          fontSize: 20,
          color: 'var(--color-text-primary)'
        }}>
              Chytrá digitální řešení
            </span>
          </div>)}
        {byPrefix('font-tracking').map(([name, value]) => <div key={name} style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 16,
        marginBottom: 4
      }}>
            <code style={{
          width: 200,
          fontSize: 11,
          color: 'var(--color-text-secondary)'
        }}>
              --{name} ({value})
            </code>
            <span style={{
          letterSpacing: \`var(--\${name})\`,
          fontFamily: 'var(--font-family-display)',
          fontSize: 20,
          color: 'var(--color-text-primary)'
        }}>
              Chytrá digitální řešení
            </span>
          </div>)}
      </section>
      <section>
        <h3 style={{
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-family-display)'
      }}>
          Rodiny
        </h3>
        {byPrefix('font-family').map(([name, value]) => <div key={name} style={{
        marginBottom: 8
      }}>
            <code style={{
          fontSize: 11,
          color: 'var(--color-text-secondary)'
        }}>
              --{name}: {value}
            </code>
            <div style={{
          fontFamily: \`var(--\${name})\`,
          fontSize: 24,
          color: 'var(--color-text-primary)'
        }}>
              Příliš žluťoučký kůň úpěl ďábelské ódy 0123456789
            </div>
          </div>)}
      </section>
    </div>
}`,...(c=(m=i.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};const b=["TextoveStyly","Skala"];export{i as Skala,a as TextoveStyly,b as __namedExportsOrder,k as default};
