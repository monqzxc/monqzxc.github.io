import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { personalProjects, projects } from "../lib/projects.ts";

test("TESDA-TRACK is the sole featured lead project", () => {
  assert.equal(projects[0].id, "tesda-track");
  assert.deepEqual(
    [...projects, ...personalProjects].filter(project => project.featured === true).map(project => project.id),
    ["tesda-track"],
  );
  assert.match(projects[0].category, /training and assessment/i);
  assert.match(projects[0].summary, /English, Tagalog, or Taglish/i);
});

test("TESDA-TRACK preview has four steps and avoids placement or privacy claims", async () => {
  const path = new URL("../public/project-previews/tesda-track/index.html", import.meta.url);
  const html = await readFile(path, "utf8");
  const assignment = html.indexOf("window.WALKTHROUGH =");
  const scriptEnd = html.indexOf("</script>", assignment);
  const context = { window: {} };

  runInNewContext(html.slice(assignment, scriptEnd), context);

  assert.equal(context.window.WALKTHROUGH.steps.length, 4);
  assert.ok(html.toLowerCase().includes("does not provide job placement or guarantee employment"), "preview states the service does not provide job placement or guarantee employment");
  assert.ok(html.toLowerCase().includes("job-market demand is one signal"), "preview describes job-market demand as one signal");
  assert.match(html, /All names, scores, places and figures are sample data/i);
  assert.doesNotMatch(html, /Your goal text is never stored|locally hosted embedding model/i);
  assert.doesNotMatch(context.window.WALKTHROUGH.steps[2].html, /class="score"/);
  assert.doesNotMatch(context.window.WALKTHROUGH.steps[3].html, /<time>/);
});
