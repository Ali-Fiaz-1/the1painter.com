/* SIS preview mode: drop-in script for a template site that is shown inside the "Website preview" tool.
   One file, no dependencies. It does nothing unless the page is inside a frame AND the message comes from an
   allowed origin. It never saves anything: changes exist only in the open page and vanish on reload.

   Configure BEFORE loading this file:
   window.SIS_PREVIEW = {
     allowOrigins: ["https://www.systematicitsolutions.com"],       // who may talk to us (exact origins)
     colorVars: { primary: "--magenta", accent: "--teal" },         // CSS variables the visitor can recolour
     brand: "The Number 1 Painter",                                 // text to replace with the visitor's business name
     phone: "918-800-2714",                                         // phone text to replace (tel: links follow)
     headlineSelector: "h1"                                         // optional: element whose text becomes the headline
   };
   Protocol v1 (messages are {sis:"preview", v:1, type, ...}):
     tool -> site: hello | apply {config:{brand,phone,headline,colors:{primary,accent}}} | reset
     site -> tool: ready {features:[...]} (answer to hello) | applied */
(function () {
    "use strict";
    var C = window.SIS_PREVIEW || {};
    if (window.top === window.self) return; /* only inside a frame */
    var allow = (C.allowOrigins || []).slice(0, 10);
    var HEX = /^#[0-9a-f]{6}$/i;
    var cfg = null;                 /* active config, or null */
    var nodeOrig = new WeakMap();   /* text node -> original text */
    var attrOrig = new WeakMap();   /* element -> {attr:value} */
    var varOrig = {};               /* css var -> original inline value */
    var headOrig = null, headEl = null, timer = 0, busy = false, titleOrig = document.title;

    function features() {
        var f = [];
        if (C.colorVars) f.push("colors");
        if (C.brand) f.push("brand");
        if (C.phone) f.push("phone");
        if (C.headlineSelector) f.push("headline");
        return f;
    }
    function clean(s, n) { return typeof s === "string" ? s.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n) : ""; }
    function digits(s) { return s.replace(/[^\d+]/g, ""); }

    function setVars(colors) {
        var map = C.colorVars || {}, root = document.documentElement.style;
        Object.keys(map).forEach(function (k) {
            var v = colors && colors[k];
            if (!(map[k] in varOrig)) varOrig[map[k]] = root.getPropertyValue(map[k]);
            if (v && HEX.test(v)) root.setProperty(map[k], v);
            else if (map[k] in varOrig) { if (varOrig[map[k]]) root.setProperty(map[k], varOrig[map[k]]); else root.removeProperty(map[k]); }
        });
    }
    function apply(base, pairs) {
        var t = base;
        pairs.forEach(function (p) { if (p[1] && t.indexOf(p[0]) > -1) t = t.split(p[0]).join(p[1]); });
        return t;
    }
    function hit(base, pairs) { return pairs.some(function (p) { return base.indexOf(p[0]) > -1; }); }
    function swapText(root, pairs) {
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) {
            var p = n.parentNode && n.parentNode.nodeName;
            if (p === "SCRIPT" || p === "STYLE" || p === "NOSCRIPT") continue;
            var base = nodeOrig.has(n) ? nodeOrig.get(n) : n.nodeValue;
            if (hit(base, pairs)) list.push([n, base]);
        }
        list.forEach(function (x) {
            if (!nodeOrig.has(x[0])) nodeOrig.set(x[0], x[1]);
            var t = apply(x[1], pairs);
            if (x[0].nodeValue !== t) x[0].nodeValue = t;
        });
    }
    function swapAttrs(pairs, phoneFrom, phoneTo) {
        [].forEach.call(document.querySelectorAll("[aria-label],[title],[alt],a[href^='tel:']"), function (el) {
            var o = attrOrig.get(el) || {}, changed = false;
            ["aria-label", "title", "alt"].forEach(function (a) {
                var v = el.getAttribute(a);
                if (v == null) return;
                var base = a in o ? o[a] : v;
                if (hit(base, pairs)) { o[a] = base; changed = true; var t = apply(base, pairs); if (v !== t) el.setAttribute(a, t); }
            });
            var h = el.getAttribute("href");
            if (phoneFrom && h && (h.indexOf("tel:") === 0 || "href" in o)) {
                var hb = "href" in o ? o.href : h;
                if (digits(hb).replace("+", "").slice(-10) === digits(phoneFrom).replace("+", "").slice(-10)) {
                    o.href = hb; changed = true;
                    var nh = phoneTo ? "tel:" + digits(phoneTo) : hb;
                    if (h !== nh) el.setAttribute("href", nh);
                }
            }
            if (changed) attrOrig.set(el, o);
        });
    }
    function render() {
        if (busy) return;
        busy = true;
        try {
            var c = cfg || {}, pairs = [];
            setVars(c.colors);
            if (C.brand) pairs.push([C.brand, c.brand || ""]);
            if (C.phone) pairs.push([C.phone, c.phone || ""]);
            if (pairs.length) {
                swapText(document.body, pairs);
                swapAttrs(pairs, C.phone, c.phone || "");
                document.title = apply(titleOrig, pairs);
            }
            if (C.headlineSelector) {
                var el = document.querySelector(C.headlineSelector);
                if (el && el !== headEl) { headEl = el; headOrig = null; }
                if (headEl) {
                    if (headOrig === null) headOrig = headEl.innerHTML;
                    if (c.headline) { if (headEl.textContent !== c.headline) headEl.textContent = c.headline; }
                    else if (headEl.innerHTML !== headOrig) headEl.innerHTML = headOrig;
                }
            }
        } finally { busy = false; }
    }
    function schedule() { clearTimeout(timer); timer = setTimeout(render, 250); }
    new MutationObserver(function () { if (cfg) schedule(); }).observe(document.documentElement, { childList: true, subtree: true });

    function reply(e, type, extra) {
        try { e.source.postMessage(Object.assign({ sis: "preview", v: 1, type: type }, extra || {}), e.origin); } catch (x) { /* ignore */ }
    }
    window.addEventListener("message", function (e) {
        if (allow.indexOf(e.origin) < 0) return;
        var m = e.data;
        if (!m || m.sis !== "preview" || m.v !== 1 || typeof m.type !== "string") return;
        if (m.type === "hello") { reply(e, "ready", { features: features() }); return; }
        if (m.type === "reset") { cfg = null; render(); reply(e, "applied"); return; }
        if (m.type === "apply" && m.config && typeof m.config === "object") {
            var k = m.config, colors = {};
            ["primary", "accent"].forEach(function (n) { if (k.colors && HEX.test(k.colors[n] || "")) colors[n] = k.colors[n]; });
            cfg = { brand: clean(k.brand, 80), phone: clean(k.phone, 30), headline: clean(k.headline, 160), colors: colors };
            render();
            reply(e, "applied");
        }
    });
})();
