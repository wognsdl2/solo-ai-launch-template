import { content } from "./content.js";

const $ = (selector) => document.querySelector(selector);

function renderList(selector, items, renderer) {
  const root = $(selector);
  root.replaceChildren(...items.map(renderer));
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function render() {
  document.title = `${content.brand} - Landing Template`;
  $("#brand").textContent = content.brand;
  $("#eyebrow").textContent = content.eyebrow;
  $("#headline").textContent = content.headline;
  $("#subhead").textContent = content.subhead;
  $("#primary-cta").textContent = content.primaryCta;
  $("#secondary-cta").textContent = content.secondaryCta;

  renderList("#proof", content.proof, (item) => el("li", "", item));
  renderList("#metrics", content.metrics, (metric) => {
    const card = el("article", "metric-card");
    card.append(el("strong", "", metric.value), el("span", "", metric.label));
    return card;
  });

  renderList("#features", content.features, (feature) => {
    const card = el("article", "feature-card");
    card.append(el("h3", "", feature.title), el("p", "", feature.text));
    return card;
  });

  renderList("#workflow", content.workflow, (step, index) => {
    const item = el("li", "workflow-step");
    item.append(el("span", "", String(index + 1).padStart(2, "0")), el("p", "", step));
    return item;
  });

  renderList("#pricing", content.pricing, (plan) => {
    const card = el("article", "price-card");
    const list = el("ul", "");
    list.append(...plan.items.map((item) => el("li", "", item)));
    card.append(el("h3", "", plan.name), el("strong", "", plan.price), el("p", "", plan.text), list);
    return card;
  });

  renderList("#faqs", content.faqs, (faq) => {
    const details = el("details", "");
    details.append(el("summary", "", faq.q), el("p", "", faq.a));
    return details;
  });
}

function bindInteractions() {
  $("#primary-cta").addEventListener("click", () => {
    $("#pricing-section").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#secondary-cta").addEventListener("click", () => {
    $("#pricing-section").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

render();
bindInteractions();
