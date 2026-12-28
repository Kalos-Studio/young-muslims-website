import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Registration } from "../src/app/e/[id]/registration";
import { registrationLink } from "../src/lib/event-registration";

const url = "https://docs.google.com/forms/d/e/example_1-2/viewform";
const event = {
  formUrl: url + "?usp=sharing",
  deadline: "2030-01-01T18:00:00-05:00",
};
const cutoff = Date.parse("2030-01-01T23:00:00Z");
test("embeds only the canonical responder link before cutoff", () => {
  const link = registrationLink(event, cutoff - 1);
  assert.deepEqual(link, { url, deadline: cutoff });
  const html = renderToStaticMarkup(createElement(Registration, { link }));
  assert.ok(html.includes(url + "?embedded=true"));
});
test("at and after cutoff the closed message replaces both links", () => {
  for (const now of [cutoff, cutoff + 1]) {
    const link = registrationLink(event, now);
    const html = renderToStaticMarkup(
      createElement(Registration, { link, message: "At capacity" }),
    );
    assert.match(html, /Registration is closed/);
    assert.match(html, /At capacity/);
    assert.doesNotMatch(html, /iframe|docs.google.com/);
  }
});
test("early closure, invalid deadlines and unsupported links fail closed", () => {
  for (const change of [
    { closed: true },
    { deadline: "" },
    { formUrl: "https://example.org" },
    { formUrl: url.replace("viewform", "edit") },
  ]) {
    assert.equal(registrationLink({ ...event, ...change }, cutoff - 1), null);
  }
});
test("a form with no deadline stays open until manually closed", () => {
  const link = registrationLink({ formUrl: url });
  assert.deepEqual(link, { url, deadline: null });
  assert.match(
    renderToStaticMarkup(createElement(Registration, { link })),
    /iframe/,
  );
  assert.equal(registrationLink({ formUrl: url, closed: true }), null);
  assert.equal(registrationLink({}), null);
});
