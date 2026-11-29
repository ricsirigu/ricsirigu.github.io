import React from 'react';

import Container from 'components/ui/Container';
import TitleSection from 'components/ui/TitleSection';

import * as Styled from './styles';

const HomepagePositioning: React.FC = () => (
  <>
    <section aria-label="Core thesis">
      <Container section>
        <TitleSection
          title="The core belief"
          subtitle="Security is a property to be engineered, not merely a problem to be tested."
        />
        <Styled.Copy>
          <p>
            What is the system meant to do? What must it prevent, and under which conditions?
            These questions help us define security properties and requirements before choosing controls.
            Architecture, dependencies and interactions matter. Individually secure components can still
            produce an unsafe result together, even without an attacker.
          </p>
          <p>
            Offensive security helps challenge assumptions and find counterexamples.
            It can inform design, implementation and later changes. We cannot enumerate every attack,
            and failing to find one does not establish that a system is secure.
          </p>
          <p>
            Engineering turns requirements into mechanisms the system can enforce.
            Risk helps decide where effort is justified, including how to limit damage and recover
            when a mechanism fails. As the system or its context changes, we need to revisit those decisions.
          </p>
        </Styled.Copy>
      </Container>
    </section>
    <Styled.Model aria-label="Security assurance">
      <Container section>
        <TitleSection title="What supports our confidence?" />
        <Styled.Copy>
          <p>
            If we say that only the owner can read a record, what supports that claim?
            We need to examine the access rules, their implementation and the evidence from verification
            and validation. Assurance is the confidence justified by that reasoning and evidence,
            under stated assumptions.
          </p>
          <p>
            A passing test, a formal proof within a model, or compliance with a standard cannot establish
            absolute security. We need to know what each result covers, what it leaves open, and whether
            the evidence still applies after a change.
          </p>
        </Styled.Copy>
        <Styled.RiskLens>
          For vulnerability analysis, I use{' '}
          <a href="/expertise/offensive-security/">Attack-to-Resilience</a>{' '}
          to connect an attack to assumptions, root causes and engineering changes.
          The second-order SQL injection in{' '}
          <a href="/blog/secure-by-design-hamster-wheel-of-pain/">
            Secure by Design: Escaping the Hamster Wheel of Pain
          </a>{' '}
          illustrates that narrower use.
        </Styled.RiskLens>
      </Container>
    </Styled.Model>
  </>
);

export default HomepagePositioning;
