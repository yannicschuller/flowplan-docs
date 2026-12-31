"use client";
import { useEffect } from "react";
import { codeLanguage, track } from "@/lib/track";
import { useT } from "../i18n";
import s from "./copy-button.module.css";

// A "Copy" button on every code block of the page. The blocks come from the
// Markdown as HTML, so the buttons are added here, in the browser; without
// JavaScript the code can still be selected by hand.

const CHECK = '<svg viewBox="0 0 17 17"><path d="M3 9l4 4 7.5-8"/></svg>';

function span(parent: HTMLElement, className: string, text = "") {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text;
  parent.appendChild(el);
  return el;
}

export function CodeCopy({ slug }: { slug: string }) {
  const t = useT();
  const label = t("Kopieren", "Copy");
  const done = t("Kopiert", "Copied");
  const failed = t("Nicht kopiert", "Not copied");
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>("#inhalt .code");
    const added: HTMLButtonElement[] = [];
    for (const block of blocks) {
      if (block.querySelector(":scope > button.copy")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy";
      // What is seen (a pill with both labels, one on top of the other) and
      // what is read out.
      const pill = span(button, s.button);
      const faces = span(pill, s.faces);
      faces.setAttribute("aria-hidden", "true");
      const rest = span(faces, s.rest, label);
      span(faces, s.done, done).insertAdjacentHTML("afterbegin", CHECK);
      const spoken = span(button, "sr-only", label);
      spoken.setAttribute("aria-live", "polite");
      let reset: ReturnType<typeof setTimeout> | undefined;
      button.addEventListener("click", async () => {
        const text = block.querySelector("code")?.textContent ?? "";
        let ok = false;
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {}
        if (ok) track("copy", { page: slug, lang: codeLanguage(block.dataset.lang) });
        pill.toggleAttribute("data-copied", ok);
        rest.textContent = ok ? label : failed;
        spoken.textContent = ok ? done : failed;
        clearTimeout(reset);
        reset = setTimeout(() => {
          pill.removeAttribute("data-copied");
          rest.textContent = spoken.textContent = label;
        }, 2000);
      });
      block.appendChild(button);
      added.push(button);
    }
    return () => added.forEach((b) => b.remove());
  }, [slug, label, done, failed]);
  return null;
}
