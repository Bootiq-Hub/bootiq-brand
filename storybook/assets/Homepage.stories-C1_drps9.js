import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{H as m}from"./Header-fR3Afi6L.js";import{a as i}from"./Button-CyF0fFuh.js";import{L as h}from"./Logo-DaTOpHeX.js";import{H as u}from"./Hero-DnFOnNVL.js";import{S as r}from"./Section-XquApAsF.js";import{L as k}from"./LogoStrip-CsQZGMbq.js";import{C as j}from"./CardGrid-CNzljfpE.js";import{C as o}from"./Card-Ya1WYmuw.js";import{T as n,a}from"./Tag-7vSOf3eg.js";import{S as s}from"./SectionHeading-BfVWWntM.js";import{a as f,N as l}from"./NumberItem-BqxZ9cfV.js";import{T as g}from"./Testimonial-DmrMC0ZL.js";import{C as x}from"./Cta-C_e-sMQR.js";import{F as v}from"./Footer-BYWxyGpz.js";import"./index-Bc2G9s8g.js";const K={title:"Stránky/Homepage",parameters:{layout:"fullscreen",docs:{description:{component:"Vzor homepage — hero, klienti, reference, čísla, citace, CTA."}}}},t={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(m,{logo:e.jsx(h,{}),logoHref:"#",items:[{label:"Služby",href:"#sluzby"},{label:"Reference",href:"#reference"},{label:"O nás",href:"#o-nas"}],cta:e.jsx(i,{variant:"secondary",href:"#kontakt",children:"Kontakty"})}),e.jsx(u,{overline:"Smart Digital Solutions",title:"Tvoříme chytrá digitální řešení",perex:"Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie.",actions:e.jsxs(e.Fragment,{children:[e.jsx(i,{variant:"primary",withArrow:!0,href:"#kontakt",children:"Domluvit konzultaci"}),e.jsx(i,{variant:"secondary",href:"#reference",children:"Naše práce"})]})}),e.jsx(r,{children:e.jsxs(k,{title:"Naši klienti",scrolling:!0,children:[e.jsx("span",{children:"Allianz"}),e.jsx("span",{children:"ČEZ"}),e.jsx("span",{children:"Škoda"}),e.jsx("span",{children:"DPD"}),e.jsx("span",{children:"Generali"}),e.jsx("span",{children:"Raiffeisenbank"})]})}),e.jsx(r,{id:"reference",heading:e.jsx(s,{overline:"Naše práce",title:"Vybrané reference"}),children:e.jsxs(j,{children:[e.jsx(o,{title:"Case study A",href:"#",linkLabel:"Celá case study",tags:e.jsx(n,{children:e.jsx(a,{children:"E-commerce"})}),children:e.jsx("p",{children:"Krátký popis projektu a přínosu pro klienta."})}),e.jsx(o,{title:"Case study B",href:"#",linkLabel:"Celá case study",tags:e.jsx(n,{children:e.jsx(a,{children:"IoT"})}),children:e.jsx("p",{children:"Krátký popis projektu a přínosu pro klienta."})}),e.jsx(o,{title:"Case study C",href:"#",linkLabel:"Celá case study",tags:e.jsx(n,{children:e.jsx(a,{children:"Enterprise"})}),children:e.jsx("p",{children:"Krátký popis projektu a přínosu pro klienta."})})]})}),e.jsx(r,{id:"o-nas",heading:e.jsx(s,{overline:"O nás",title:"BOOTIQ v číslech"}),children:e.jsxs(f,{children:[e.jsx(l,{withCross:!0,value:"590+",description:"IT specialistů a konzultantů"}),e.jsx(l,{withCross:!0,value:"2 100+",description:"projektů od roku 2017"}),e.jsx(l,{withCross:!0,value:"5",description:"dceřiných společností"})]})}),e.jsx(r,{heading:e.jsx(s,{overline:"Reference",title:"Co říkají klienti"}),children:e.jsx(g,{name:"Jméno Příjmení",role:"CTO, Firma",children:"Citace klienta o spolupráci — jedna dvě věty, které shrnují přínos."})}),e.jsx(r,{id:"kontakt",children:e.jsx(x,{title:"Pojďme tvořit společně",description:"Napište nám a probereme, jak vám můžeme pomoci.",actions:e.jsx(i,{variant:"primary",withArrow:!0,href:"mailto:info@bootiq.io",children:"Ozvěte se nám"})})}),e.jsx(v,{contactLabel:"Ozvěte se nám",email:"info@bootiq.io",copyright:"© 2026 BOOTIQ. Všechna práva vyhrazena.",legalLinks:[{label:"GDPR",href:"#"}]})]})};var p,c,d;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <>
      <Header logo={<Logo />} logoHref="#" items={[{
      label: 'Služby',
      href: '#sluzby'
    }, {
      label: 'Reference',
      href: '#reference'
    }, {
      label: 'O nás',
      href: '#o-nas'
    }]} cta={<ButtonLink variant="secondary" href="#kontakt">
            Kontakty
          </ButtonLink>} />
      <Hero overline="Smart Digital Solutions" title="Tvoříme chytrá digitální řešení" perex="Postaráme se o váš projekt od A do Z a poskytneme špičkové služby i technologie." actions={<>
            <ButtonLink variant="primary" withArrow href="#kontakt">
              Domluvit konzultaci
            </ButtonLink>
            <ButtonLink variant="secondary" href="#reference">
              Naše práce
            </ButtonLink>
          </>} />
      <Section>
        <LogoStrip title="Naši klienti" scrolling>
          <span>Allianz</span>
          <span>ČEZ</span>
          <span>Škoda</span>
          <span>DPD</span>
          <span>Generali</span>
          <span>Raiffeisenbank</span>
        </LogoStrip>
      </Section>
      <Section id="reference" heading={<SectionHeading overline="Naše práce" title="Vybrané reference" />}>
        <CardGrid>
          <Card title="Case study A" href="#" linkLabel="Celá case study" tags={<TagGroup>
                <Tag>E-commerce</Tag>
              </TagGroup>}>
            <p>Krátký popis projektu a přínosu pro klienta.</p>
          </Card>
          <Card title="Case study B" href="#" linkLabel="Celá case study" tags={<TagGroup>
                <Tag>IoT</Tag>
              </TagGroup>}>
            <p>Krátký popis projektu a přínosu pro klienta.</p>
          </Card>
          <Card title="Case study C" href="#" linkLabel="Celá case study" tags={<TagGroup>
                <Tag>Enterprise</Tag>
              </TagGroup>}>
            <p>Krátký popis projektu a přínosu pro klienta.</p>
          </Card>
        </CardGrid>
      </Section>
      <Section id="o-nas" heading={<SectionHeading overline="O nás" title="BOOTIQ v číslech" />}>
        <NumberGrid>
          <NumberItem withCross value="590+" description="IT specialistů a konzultantů" />
          <NumberItem withCross value="2 100+" description="projektů od roku 2017" />
          <NumberItem withCross value="5" description="dceřiných společností" />
        </NumberGrid>
      </Section>
      <Section heading={<SectionHeading overline="Reference" title="Co říkají klienti" />}>
        <Testimonial name="Jméno Příjmení" role="CTO, Firma">
          Citace klienta o spolupráci — jedna dvě věty, které shrnují přínos.
        </Testimonial>
      </Section>
      <Section id="kontakt">
        <Cta title="Pojďme tvořit společně" description="Napište nám a probereme, jak vám můžeme pomoci." actions={<ButtonLink variant="primary" withArrow href="mailto:info@bootiq.io">
              Ozvěte se nám
            </ButtonLink>} />
      </Section>
      <Footer contactLabel="Ozvěte se nám" email="info@bootiq.io" copyright="© 2026 BOOTIQ. Všechna práva vyhrazena." legalLinks={[{
      label: 'GDPR',
      href: '#'
    }]} />
    </>
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};const P=["Kompozice"];export{t as Kompozice,P as __namedExportsOrder,K as default};
