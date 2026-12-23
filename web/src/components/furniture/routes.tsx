import { component$, useContext } from "@builder.io/qwik";

import Icon from "~/components/core/icon";
import { ChecklistContext } from "~/store/checklist-context";
import type { Section } from "~/types/PSC";
import { withBase } from "~/utils/base";
import styles from "./routes.module.css";

/** The situations people arrive in, each leading to the area that helps first. */
const ROUTES = [
  { slug: "hacked-or-scammed", ask: "I have been hacked or scammed", help: "What to do first, in order", urgent: true },
  { slug: "scams-and-fraud", ask: "I got a strange call or message", help: "Check it against the common tricks" },
  { slug: "getting-started", ask: "I have ten minutes", help: "Find out which checks matter to you" },
  { slug: "family-and-children", ask: "I want to protect my family", help: "Parents, partners and children" },
];

export default component$(() => {
  const checklists = useContext(ChecklistContext);
  return (
    <section class="mx-auto max-w-6xl w-full px-4 sm:px-6 mt-12" aria-labelledby="routes-title">
      <h2 id="routes-title" class={styles.title}>What brings you here today?</h2>
      <ul class={styles.list}>
        {ROUTES.map((route) => {
          const section = checklists.value.find((item: Section) => item.slug === route.slug);
          return (
            <li key={route.slug}>
              <a href={withBase(`/checklist/${route.slug}`)} class={[styles.route, route.urgent && styles.urgent]}>
                <Icon icon={section?.icon || "star"} width={24} height={24} />
                <strong>{route.ask}</strong>
                <span>{route.help}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <p class={styles.helpline}>
        <strong>Lost money in India?</strong> Call <a href="tel:1930">1930</a> straight away, then report it
        at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>. The
        sooner you call, the better the chance of stopping the money.
      </p>
    </section>
  );
});
