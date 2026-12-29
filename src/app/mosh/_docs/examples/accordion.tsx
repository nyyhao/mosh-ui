'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/mosh/accordion';
import { FAQ } from '@/examples/art';
export function AccordionFaq() {
  return (
    <Accordion type="single" collapsible defaultValue={FAQ[0].q} className="mx-auto max-w-[680px]">
      {FAQ.slice(0, 5).map((item) => (
        <AccordionItem key={item.q} value={item.q}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
export function AccordionCards() {
  const questions = FAQ.slice(4, 9);
  return (
    <Accordion
      type="single"
      collapsible
      variant="cards"
      defaultValue={questions[1].q}
      className="mx-auto max-w-[680px]"
    >
      {questions.map((item) => (
        <AccordionItem key={item.q} value={item.q}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
const MODES = [
  { name: 'Posts', body: 'Lifestyle photos for the grid. Six per tap, each in a new scene and outfit.' },
  { name: 'UltraReal', body: 'Phone-camera realism that holds up when someone zooms in. On Atelier and Maison.' },
  { name: 'Video', body: 'Any photo becomes a 6 to 8 second clip, up to 4K.' },
  { name: 'Remix', body: 'Same outfit, same room, new angles. The carousel builds itself.' },
  { name: 'Edit', body: 'Change the outfit with one sentence. The rest of the photo stays.' },
];
export function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={['Posts', 'Video']} className="mx-auto max-w-[680px]">
      {MODES.map((mode) => (
        <AccordionItem key={mode.name} value={mode.name}>
          <AccordionTrigger>{mode.name}</AccordionTrigger>
          <AccordionContent>{mode.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
