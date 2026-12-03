import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{S as d}from"./Section-XquApAsF.js";import{a as j}from"./Button-CyF0fFuh.js";import{S as m}from"./SectionHeading-BfVWWntM.js";import{C as T}from"./CardGrid-CNzljfpE.js";import{C as b}from"./Card-Ya1WYmuw.js";import{T as L}from"./Table-9KW2NEL8.js";import"./index-Bc2G9s8g.js";const O="_root_61l87_1",C="_step_61l87_24",F="_content_61l87_32",q="_marker_61l87_41",K="_title_61l87_67",M="_body_61l87_75",i={root:O,step:C,content:F,marker:q,title:K,body:M};function z(...t){return t.filter(Boolean).join(" ")}function g({className:t,children:o,...a}){return e.jsx("ol",{className:z(i.root,t),...a,children:o})}function p({title:t,children:o,className:a,...r}){return e.jsxs("li",{className:z(i.step,a),...r,children:[e.jsx("span",{className:i.marker,"aria-hidden":"true"}),e.jsxs("div",{className:i.content,children:[e.jsx("h3",{className:i.title,children:t}),o&&e.jsx("div",{className:i.body,children:o})]})]})}g.__docgenInfo={description:"",methods:[],displayName:"ProcessFlow",composes:["HTMLAttributes"]};p.__docgenInfo={description:"",methods:[],displayName:"ProcessFlowStep",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const $="_root_1ub3c_1",V="_row_1ub3c_7",y={root:$,row:V};function x({items:t,className:o,...a}){return e.jsx("dl",{className:[y.root,o].filter(Boolean).join(" "),...a,children:t.map((r,l)=>e.jsxs("div",{className:y.row,children:[e.jsx("dt",{children:r.label}),e.jsx("dd",{children:r.value})]},l))})}x.__docgenInfo={description:"",methods:[],displayName:"SpecList",props:{items:{required:!0,tsType:{name:"unknown"},description:""}},composes:["Omit"]};const B="_root_1xtqx_1",D="_segment_1xtqx_9",H="_active_1xtqx_10",h={root:B,segment:D,active:H};function v({level:t,label:o,className:a,...r}){return e.jsx("span",{className:[h.root,a].filter(Boolean).join(" "),role:"meter","aria-label":o,"aria-valuemin":1,"aria-valuemax":4,"aria-valuenow":t,...r,children:Array.from({length:4},(l,n)=>e.jsx("span",{className:n<t?h.active:h.segment,"aria-hidden":"true"},n))})}v.__docgenInfo={description:"",methods:[],displayName:"LevelMeter",props:{level:{required:!0,tsType:{name:"union",raw:"1 | 2 | 3 | 4",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"}]},description:""},label:{required:!0,tsType:{name:"string"},description:"Localized accessible name, for example `Seniorita: 3 ze 4`."}},composes:["Omit"]};const I="_root_efadd_1",J="_reverse_efadd_9",R="_content_efadd_9",Z="_aside_efadd_14",A="_start_efadd_19",c={root:I,reverse:J,content:R,aside:Z,start:A};function N({aside:t,reverse:o=!1,align:a="center",children:r,className:l,...n}){return e.jsxs("div",{className:[c.root,o&&c.reverse,a==="start"&&c.start,l].filter(Boolean).join(" "),...n,children:[e.jsx("div",{className:c.content,children:r}),e.jsx("div",{className:c.aside,children:t})]})}N.__docgenInfo={description:"",methods:[],displayName:"Split",props:{aside:{required:!0,tsType:{name:"ReactNode"},description:""},reverse:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},align:{required:!1,tsType:{name:"union",raw:"'start' | 'center'",elements:[{name:"literal",value:"'start'"},{name:"literal",value:"'center'"}]},description:"",defaultValue:{value:"'center'",computed:!1}}},composes:["HTMLAttributes"]};const G="_root_oxzxh_1",E="_copy_oxzxh_16",U="_title_oxzxh_20",W="_lead_oxzxh_31",Q="_body_oxzxh_40",X="_actions_oxzxh_52",Y="_aside_oxzxh_59",s={root:G,copy:E,title:U,lead:W,body:Q,actions:X,aside:Y};function ee(...t){return t.filter(Boolean).join(" ")}function w({title:t,lead:o,children:a,actions:r,aside:l,className:n,...P}){return e.jsxs("section",{className:ee(s.root,n),...P,children:[e.jsxs("div",{className:s.copy,children:[e.jsx("h1",{className:s.title,children:t}),o&&e.jsx("p",{className:s.lead,children:o}),a&&e.jsx("div",{className:s.body,children:a}),r&&e.jsx("div",{className:s.actions,children:r})]}),l&&e.jsx("div",{className:s.aside,children:l})]})}w.__docgenInfo={description:"Left-aligned product introduction with an optional supporting visual.",methods:[],displayName:"ProductHero",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},lead:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},aside:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const de={title:"Stránky/Produktové capability",parameters:{layout:"fullscreen"}};function _(){return e.jsxs("svg",{viewBox:"0 0 560 420",role:"img","aria-label":"Schéma řízeného škálování kapacit",children:[e.jsx("rect",{x:"24",y:"24",width:"512",height:"372",rx:"24",fill:"var(--color-alpha-white-5)",stroke:"var(--color-border-strong)"}),e.jsx("path",{d:"M88 308 C168 308 168 128 250 128 S334 242 472 82",fill:"none",stroke:"var(--color-brand-yellow)",strokeWidth:"10",strokeLinecap:"round"}),e.jsx("circle",{cx:"88",cy:"308",r:"18",fill:"var(--color-brand-yellow)"}),e.jsx("circle",{cx:"250",cy:"128",r:"18",fill:"var(--color-brand-yellow)"}),e.jsx("circle",{cx:"472",cy:"82",r:"18",fill:"var(--color-brand-yellow)"})]})}const u={name:"Kompletní responzivní kontrakt",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(d,{children:e.jsx(w,{title:"Managed Capacity",lead:"Řízené škálování IT kapacit",aside:e.jsx(_,{}),actions:e.jsxs(e.Fragment,{children:[e.jsx(j,{variant:"primary",withArrow:!0,href:"#kontakt",children:"Domluvit konzultaci"}),e.jsx(j,{variant:"secondary",href:"#proces",children:"Jak to funguje"})]}),children:e.jsx("p",{children:"Navyšte vývojové kapacity tehdy, kdy je potřebujete, při zachování kontroly nad směrem a rozpočtem."})})}),e.jsx(d,{children:e.jsxs(N,{aside:e.jsx(_,{}),children:[e.jsx(m,{overline:"Řešení",title:"Jedna služba, více režimů"}),e.jsx("p",{children:"Obecný split drží text a vysvětlující vizualizaci v rovnováze a na mobilu je skládá do jediného sloupce."})]})}),e.jsx(d,{id:"proces",heading:e.jsx(m,{overline:"Proces",title:"Jak spolupráce funguje"}),children:e.jsxs(g,{children:[e.jsx(p,{title:"Scope a odhad",children:"Upřesníme rozsah a připravíme odhad."}),e.jsx(p,{title:"Řízený start",children:"Ověříme technický přístup na menším celku."}),e.jsx(p,{title:"Škálování",children:"Kapacity upravujeme podle aktuálních priorit."}),e.jsx(p,{title:"Dlouhodobý rozvoj",children:"Tým přebírá odpovědnost za ucelené oblasti."})]})}),e.jsx(d,{heading:e.jsx(m,{overline:"Modely",title:"Formy spolupráce"}),children:e.jsxs(T,{children:[e.jsxs(b,{title:"Time & Material",children:[e.jsx("p",{children:"Specialisté jako přímé rozšíření interního týmu."}),e.jsx(x,{items:[{label:"Kdy",value:"Chybí kapacita"},{label:"Odpovědnost",value:"Vlastní úkol"},{label:"Účtování",value:"Odpracovaný čas"}]})]}),e.jsxs(b,{title:"Autonomní tým",children:[e.jsx("p",{children:"Tým odpovídá za ucelený výsledek."}),e.jsx(x,{items:[{label:"Kdy",value:"Dlouhodobý rozvoj"},{label:"Odpovědnost",value:"Výsledek týmu"},{label:"Účtování",value:"Kapacita týmu"}]})]})]})}),e.jsx(d,{heading:e.jsx(m,{overline:"Náš tým",title:"Senioritní úrovně"}),children:e.jsxs(L,{mobileLayout:"stack",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Úroveň"}),e.jsx("th",{children:"Praxe"}),e.jsx("th",{children:"Způsob práce"}),e.jsx("th",{children:"Odpovědnost"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsxs("td",{"data-label":"Úroveň",children:["Junior ",e.jsx(v,{level:1,label:"Seniorita: junior, 1 ze 4"})]}),e.jsx("td",{"data-label":"Praxe",children:"0–2 roky"}),e.jsx("td",{"data-label":"Způsob práce",children:"Pracuje pod dohledem"}),e.jsx("td",{"data-label":"Odpovědnost",children:"Vlastní úkol"})]}),e.jsxs("tr",{children:[e.jsxs("td",{"data-label":"Úroveň",children:["Senior ",e.jsx(v,{level:3,label:"Seniorita: senior, 3 ze 4"})]}),e.jsx("td",{"data-label":"Praxe",children:"5+ let"}),e.jsx("td",{"data-label":"Způsob práce",children:"Vede technická rozhodnutí"}),e.jsx("td",{"data-label":"Odpovědnost",children:"Výsledek nebo architektura"})]}),e.jsxs("tr",{children:[e.jsxs("td",{"data-label":"Úroveň",children:["Lead ",e.jsx(v,{level:4,label:"Seniorita: lead, 4 ze 4"})]}),e.jsx("td",{"data-label":"Praxe",children:"8+ let"}),e.jsx("td",{"data-label":"Způsob práce",children:"Definuje standardy"}),e.jsx("td",{"data-label":"Odpovědnost",children:"Produkt nebo deliverable"})]})]})]})})]})};var k,f,S;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Kompletní responzivní kontrakt',
  render: () => <>
      <Section>
        <ProductHero title="Managed Capacity" lead="Řízené škálování IT kapacit" aside={<CapacityDiagram />} actions={<>
              <ButtonLink variant="primary" withArrow href="#kontakt">
                Domluvit konzultaci
              </ButtonLink>
              <ButtonLink variant="secondary" href="#proces">
                Jak to funguje
              </ButtonLink>
            </>}>
          <p>
            Navyšte vývojové kapacity tehdy, kdy je potřebujete, při zachování kontroly nad směrem a
            rozpočtem.
          </p>
        </ProductHero>
      </Section>

      <Section>
        <Split aside={<CapacityDiagram />}>
          <SectionHeading overline="Řešení" title="Jedna služba, více režimů" />
          <p>
            Obecný split drží text a vysvětlující vizualizaci v rovnováze a na mobilu je skládá do
            jediného sloupce.
          </p>
        </Split>
      </Section>

      <Section id="proces" heading={<SectionHeading overline="Proces" title="Jak spolupráce funguje" />}>
        <ProcessFlow>
          <ProcessFlowStep title="Scope a odhad">
            Upřesníme rozsah a připravíme odhad.
          </ProcessFlowStep>
          <ProcessFlowStep title="Řízený start">
            Ověříme technický přístup na menším celku.
          </ProcessFlowStep>
          <ProcessFlowStep title="Škálování">
            Kapacity upravujeme podle aktuálních priorit.
          </ProcessFlowStep>
          <ProcessFlowStep title="Dlouhodobý rozvoj">
            Tým přebírá odpovědnost za ucelené oblasti.
          </ProcessFlowStep>
        </ProcessFlow>
      </Section>

      <Section heading={<SectionHeading overline="Modely" title="Formy spolupráce" />}>
        <CardGrid>
          <Card title="Time & Material">
            <p>Specialisté jako přímé rozšíření interního týmu.</p>
            <SpecList items={[{
            label: 'Kdy',
            value: 'Chybí kapacita'
          }, {
            label: 'Odpovědnost',
            value: 'Vlastní úkol'
          }, {
            label: 'Účtování',
            value: 'Odpracovaný čas'
          }]} />
          </Card>
          <Card title="Autonomní tým">
            <p>Tým odpovídá za ucelený výsledek.</p>
            <SpecList items={[{
            label: 'Kdy',
            value: 'Dlouhodobý rozvoj'
          }, {
            label: 'Odpovědnost',
            value: 'Výsledek týmu'
          }, {
            label: 'Účtování',
            value: 'Kapacita týmu'
          }]} />
          </Card>
        </CardGrid>
      </Section>

      <Section heading={<SectionHeading overline="Náš tým" title="Senioritní úrovně" />}>
        <Table mobileLayout="stack">
          <thead>
            <tr>
              <th>Úroveň</th>
              <th>Praxe</th>
              <th>Způsob práce</th>
              <th>Odpovědnost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Úroveň">
                Junior <LevelMeter level={1} label="Seniorita: junior, 1 ze 4" />
              </td>
              <td data-label="Praxe">0–2 roky</td>
              <td data-label="Způsob práce">Pracuje pod dohledem</td>
              <td data-label="Odpovědnost">Vlastní úkol</td>
            </tr>
            <tr>
              <td data-label="Úroveň">
                Senior <LevelMeter level={3} label="Seniorita: senior, 3 ze 4" />
              </td>
              <td data-label="Praxe">5+ let</td>
              <td data-label="Způsob práce">Vede technická rozhodnutí</td>
              <td data-label="Odpovědnost">Výsledek nebo architektura</td>
            </tr>
            <tr>
              <td data-label="Úroveň">
                Lead <LevelMeter level={4} label="Seniorita: lead, 4 ze 4" />
              </td>
              <td data-label="Praxe">8+ let</td>
              <td data-label="Způsob práce">Definuje standardy</td>
              <td data-label="Odpovědnost">Produkt nebo deliverable</td>
            </tr>
          </tbody>
        </Table>
      </Section>
    </>
}`,...(S=(f=u.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};const ce=["KompletniKontrakt"];export{u as KompletniKontrakt,ce as __namedExportsOrder,de as default};
