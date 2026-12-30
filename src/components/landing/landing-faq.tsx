"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqSections, type FaqItem } from "./landing-faq-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import "./landing-faq.css";

export function LandingFAQ() {
  return (
    <section id="faq" className="landing-faq" aria-labelledby="faq-title">
      <div className="landing-faq-inner">
        <Reveal>
          <SectionHeading id="faq-title" muted="Clear answers.">Good questions.</SectionHeading>
        </Reveal>

        <Accordion.Root type="single" collapsible className="landing-faq-groups">
          {faqSections.map(section => (
            <div key={section.id} className="landing-faq-group">
              <h3 className="landing-title">{section.title}</h3>
              <div className="landing-faq-items">
                {section.items.map(item => <FaqEntry key={item.id} {...item} />)}
              </div>
            </div>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

function FaqEntry({ id, question, answer }: FaqItem) {
  return (
    <Accordion.Item value={id} className="landing-faq-item">
      <Accordion.Header asChild>
        <h4 className="landing-faq-question">
          <Accordion.Trigger className="landing-faq-trigger">
            <span>{question}</span>
            <Plus className="landing-faq-plus" size={20} aria-hidden="true" />
          </Accordion.Trigger>
        </h4>
      </Accordion.Header>
      <Accordion.Content className="landing-faq-answer">
        <p className="landing-copy">{answer}</p>
      </Accordion.Content>
    </Accordion.Item>
  );
}
