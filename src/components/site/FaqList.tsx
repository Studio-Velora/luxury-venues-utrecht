import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqList({ items, idPrefix = "faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border-gold/60">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`${idPrefix}-${i}`} className="border-b border-border-gold/60">
          <AccordionTrigger className="py-6 text-left font-display text-xl font-normal text-foreground hover:text-gold-dark hover:no-underline md:text-2xl [&>svg]:text-gold">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
