// Old or mistyped links must never dead-end here: this page immediately
// redirects to the correct page. GitHub Pages serves this file (404.html)
// for every unknown path, including stale cached routes and the RSC
// ".txt" payload paths old cached bundles requested.
const redirectScript = `
(function () {
  try {
    var base = "/Portfolio";
    var path = window.location.pathname || "/";
    var hash = (window.location.hash || "").replace(/^#\\/?/, "").toLowerCase();
    var rel = path.indexOf(base) === 0 ? path.slice(base.length) : path;
    rel = decodeURIComponent(rel).toLowerCase();
    // Strip RSC payload / static-file suffixes: /work.txt -> /work
    rel = rel.replace(/\\.(txt|html?|json)$/, "").replace(/\\/_next\\/.*$/, "");
    rel = rel.replace(/\\/+$/, "");
    var probe = rel + "/" + hash;
    var target = base + "/";
    var projects = {
      "mylat": "mylat",
      "hrms": "hrms",
      "e2v": "hrms",
      "saarthi": "saarthi",
      "mantrasetu": "saarthi",
      "shopping": "shopping-plugin-ai",
      "dam": "dam-ai-guardian",
      "guardian": "dam-ai-guardian"
    };
    var slug = null;
    for (var key in projects) {
      if (probe.indexOf(key) !== -1) { slug = projects[key]; break; }
    }
    if (slug) {
      target = base + "/work/" + slug + "/";
    } else if (/(work|project|portfolio|case)/.test(probe)) {
      target = base + "/work/";
    } else if (/(about|intro|profile)/.test(probe)) {
      target = base + "/about/";
    } else if (/(journey|experience|timeline|career)/.test(probe)) {
      target = base + "/journey/";
    } else if (/(stack|skill|tech)/.test(probe)) {
      target = base + "/stack/";
    } else if (/(contact|hire|reach|mail)/.test(probe)) {
      target = base + "/contact/";
    } else if (/(resume|cv)/.test(probe)) {
      target = base + "/resume.html";
    }
    if (window.location.pathname !== target) {
      window.location.replace(target);
    }
  } catch (e) {
    window.location.replace("/Portfolio/");
  }
})();
`;

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      {/* Fallback if JavaScript is blocked: go home shortly after load. */}
      <meta httpEquiv="refresh" content="3;url=/Portfolio/" />
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand">404</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Taking you to the right page…</h1>
      <p className="mt-3 max-w-md text-ink/70">
        This link is old, so we are redirecting you automatically. If nothing happens, use a button below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/Portfolio/" className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">Go home</a>
        <a href="/Portfolio/work/" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold">See my work</a>
        <a href="/Portfolio/contact/" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold">Contact</a>
      </div>
    </main>
  );
}
