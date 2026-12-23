import { component$ } from '@builder.io/qwik';
import { type DocumentHead } from "@builder.io/qwik-city";

import Hero from "~/components/furniture/hero";
import Routes from "~/components/furniture/routes";
import SectionLinkGrid from "~/components/psc/section-link-grid";
import Progress from "~/components/psc/progress";

export default component$(() => {
  return (
    <>
      <Hero />
      <Routes />
      <Progress />
      <SectionLinkGrid />
    </>
  );
});

export const head: DocumentHead = {
  title: "Zero to Secure · Practical Digital Security",
  meta: [
    {
      name: "description",
      content: "Practical digital security, one step at a time. A free, open checklist covering scams, hacked accounts, passwords, browsing, devices, family safety, AI and more.",
    },
  ],
};
