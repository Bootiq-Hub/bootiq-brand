import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{H as l}from"./Header-fR3Afi6L.js";import{a as s}from"./Button-CyF0fFuh.js";import{L as p}from"./Logo-DaTOpHeX.js";import{S as a}from"./Section-XquApAsF.js";import{T as c}from"./TopImage-CBzUsS_S.js";import{C as d}from"./ContactForm-DOZ4xJWu.js";import{I as t,T as h}from"./Input-CiNfTbUK.js";import{C as j}from"./Checkbox-BhxQhhz8.js";import{C as u}from"./ContactSection-BHnYGxo1.js";import{C as r}from"./ContactItem-B7fN5L3Z.js";import{F as f}from"./Footer-BYWxyGpz.js";import"./index-Bc2G9s8g.js";import"./SectionHeading-BfVWWntM.js";const T={title:"Stránky/Kontaktní stránka",parameters:{layout:"fullscreen",docs:{description:{component:"Vzor kontaktní stránky — hlavička, formulář, vizitky, patička."}}}},o={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(l,{logo:e.jsx(p,{}),logoHref:"#",items:[{label:"Služby",href:"#"}],cta:e.jsx(s,{variant:"secondary",href:"#formular",children:"Napište nám"})}),e.jsx(a,{children:e.jsx(c,{title:"Kontakt",withGlow:!0,children:e.jsx("p",{children:"Ozvěte se nám — odpovídáme do jednoho pracovního dne."})})}),e.jsx(a,{id:"formular",children:e.jsxs(d,{title:"Napište nám",children:[e.jsx(t,{label:"Jméno a příjmení",name:"name",placeholder:"Jan Novák",required:!0}),e.jsx(t,{label:"E-mail",name:"email",type:"email",placeholder:"jan@firma.cz",required:!0}),e.jsx(h,{label:"Vaše zpráva",name:"message",placeholder:"Popište nám svůj projekt…"}),e.jsx(j,{label:"Souhlasím se zpracováním osobních údajů",name:"gdpr",required:!0})]})}),e.jsxs(u,{title:"Jsme tu pro vás",children:[e.jsx(r,{name:"Jméno Příjmení",position:"Obchod",email:"obchod@bootiq.io"}),e.jsx(r,{name:"Jméno Příjmení",position:"Delivery",email:"delivery@bootiq.io",phone:"+420 000 000 000"})]}),e.jsx(f,{contactLabel:"Ozvěte se nám",email:"info@bootiq.io",copyright:"© 2026 BOOTIQ. Všechna práva vyhrazena.",legalLinks:[{label:"GDPR",href:"#"}]})]})};var n,i,m;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => <>
      <Header logo={<Logo />} logoHref="#" items={[{
      label: 'Služby',
      href: '#'
    }]} cta={<ButtonLink variant="secondary" href="#formular">
            Napište nám
          </ButtonLink>} />
      <Section>
        <TopImage title="Kontakt" withGlow>
          <p>Ozvěte se nám — odpovídáme do jednoho pracovního dne.</p>
        </TopImage>
      </Section>
      <Section id="formular">
        <ContactForm title="Napište nám">
          <Input label="Jméno a příjmení" name="name" placeholder="Jan Novák" required />
          <Input label="E-mail" name="email" type="email" placeholder="jan@firma.cz" required />
          <Textarea label="Vaše zpráva" name="message" placeholder="Popište nám svůj projekt…" />
          <Checkbox label="Souhlasím se zpracováním osobních údajů" name="gdpr" required />
        </ContactForm>
      </Section>
      <ContactSection title="Jsme tu pro vás">
        <ContactItem name="Jméno Příjmení" position="Obchod" email="obchod@bootiq.io" />
        <ContactItem name="Jméno Příjmení" position="Delivery" email="delivery@bootiq.io" phone="+420 000 000 000" />
      </ContactSection>
      <Footer contactLabel="Ozvěte se nám" email="info@bootiq.io" copyright="© 2026 BOOTIQ. Všechna práva vyhrazena." legalLinks={[{
      label: 'GDPR',
      href: '#'
    }]} />
    </>
}`,...(m=(i=o.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const P=["Kompozice"];export{o as Kompozice,P as __namedExportsOrder,T as default};
