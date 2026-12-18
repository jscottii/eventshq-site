/* ============================================================
   The menu under your name, top right on eventshq.online once you're signed in.
   It links to your events and the network view, and Jon and the access admins
   also get "Manage access" (the Share screen). Whether you're an admin is asked
   of the network app in a hidden frame (?view=me), which checks your Google
   sign-in itself and posts back { admin }. The answer is kept for this tab only.
   ============================================================ */
(function(){
  var APP = "https://script.google.com/a/macros/acts2.network/s/AKfycbyyvsjNiiki8OqBJmfoi-s3NfVxcgcO0BYue095Cd-pHYhYCo9KW6SKb9IrIztst0VQUA/exec";
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var get = function(k){ try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch(e){ return null; } };
  var put = function(k, v){ try { sessionStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  var css = document.createElement("style");
  css.textContent =
    ".um{position:relative;margin-left:auto}" +
    ".um-btn{display:inline-flex;align-items:center;gap:8px;font:600 14px/1 inherit;font-family:inherit;color:var(--ink,#11152a);background:var(--white,#fff);border:2px solid var(--ink,#11152a);padding:5px 10px 5px 5px;cursor:pointer;max-width:260px}" +
    ".um-btn:hover,.um-btn[aria-expanded=true]{box-shadow:3px 3px 0 var(--ink,#11152a)}" +
    ".um-av{width:26px;height:26px;flex:none;display:grid;place-items:center;background:var(--ember,#ff5a1f);color:#11152a;font:800 11px/1 inherit;border:2px solid var(--ink,#11152a);object-fit:cover}" +
    ".um-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".um-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:50;min-width:250px;background:var(--white,#fff);border:3px solid var(--ink,#11152a);box-shadow:6px 6px 0 var(--ink,#11152a);padding:6px 0}" +
    ".um-menu[hidden]{display:none}" +
    ".um-hd{padding:10px 16px 12px;border-bottom:2px solid var(--line,#d9d7cf);margin-bottom:6px}.um-hd b{display:block}.um-hd span{font-size:13px;color:var(--muted,#545b70);overflow-wrap:anywhere}" +
    ".um-menu a,.um-menu button{display:block;width:100%;text-align:left;padding:10px 16px;font:600 15px/1.2 inherit;font-family:inherit;color:var(--ink,#11152a);text-decoration:none;background:none;border:0;cursor:pointer}" +
    ".um-menu a:hover,.um-menu button:hover,.um-menu a:focus-visible,.um-menu button:focus-visible{background:var(--paper,#f1f0ec);outline:none}" +
    ".um-menu small{display:block;font-weight:400;font-size:12.5px;color:var(--muted,#545b70);margin-top:3px}" +
    ".um-sec{font:600 11px/1 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#545b70);padding:10px 16px 4px;border-top:2px solid var(--line,#d9d7cf);margin-top:6px}" +
    "@media (max-width:560px){.um-nm{display:none}.um-btn{padding:4px}}";
  document.head.appendChild(css);

  /* opts: { user: {email,name,picture}, signOut: function, token: Google ID token or "" } */
  function mount(el, opts){
    if (!el || el.dataset.um) return; el.dataset.um = "1";
    var u = opts.user || {}, email = String(u.email || "").toLowerCase();
    var name = u.name || [u.first, u.last].filter(Boolean).join(" ") || email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, function(c){ return c.toUpperCase(); });
    var ini = name.split(/\s+/).map(function(w){ return w.charAt(0); }).slice(0, 2).join("").toUpperCase();
    el.className = "um";
    el.innerHTML = '<button type="button" class="um-btn" id="umBtn" aria-haspopup="true" aria-expanded="false" aria-controls="umMenu" title="' + esc(email) + '">' +
      (u.picture ? '<img class="um-av" alt="" src="' + esc(u.picture) + '">' : '<span class="um-av">' + esc(ini) + '</span>') +
      '<span class="um-nm">' + esc(name) + '</span><span aria-hidden="true">▾</span></button>' +
      '<div class="um-menu" id="umMenu" role="menu" hidden></div>';
    var btn = el.querySelector("#umBtn"), menu = el.querySelector("#umMenu"), me = get("ehq.me");
    if (me && me.email !== email) me = null;
    function draw(){
      menu.innerHTML = '<div class="um-hd"><b>' + esc(name) + '</b><span>' + esc(email) + '</span></div>' +
        '<a role="menuitem" href="profile.html">Your profile<small>Your name, photo and access to each city</small></a>' +
        '<a role="menuitem" href="events.html">Your events</a>' +
        '<a role="menuitem" href="network.html">Network view<small>Registrations and crews for the cities shared with you</small></a>' +
        '<a role="menuitem" href="network.html?view=request">Ask for access<small>To view or edit a city</small></a>' +
        (me && (me.admin || me.manage) ? '<div class="um-sec">' + (me.superAdmin ? "Super admin" : me.admin ? "Admin" : "Event lead") + '</div><a role="menuitem" href="network.html?view=access" data-um="manage">Manage access<small>' + (me.admin ? "Who can view or edit each city, and the Team view of every city" : "Who can view or edit the events you lead") + '</small></a>' : "") +
        '<div class="um-sec">Account</div><button type="button" role="menuitem" data-um="out">Sign out</button>';
    }
    draw();
    function open(on){ menu.hidden = !on; btn.setAttribute("aria-expanded", on ? "true" : "false"); if (on){ var f = menu.querySelector("a,button"); if (f) f.focus(); } }
    btn.addEventListener("click", function(e){ e.stopPropagation(); open(menu.hidden); });
    document.addEventListener("click", function(e){ if (!el.contains(e.target)) open(false); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !menu.hidden){ open(false); btn.focus(); } });
    menu.addEventListener("click", function(e){ var b = e.target.closest("[data-um=out]"); if (b && opts.signOut) opts.signOut(); });

    /* are you an admin? ask the network app once per tab */
    if (!me && opts.token) ask(opts.token, email, false, function(d){ me = { email: email, admin: !!d.admin, manage: !!(d.admin || d.manage), superAdmin: !!d.superAdmin }; put("ehq.me", me); draw(); });
  }
  /* Ask the network app about the signed-in person, in a hidden frame: it checks the Google sign-in itself and posts
     the answer back to this page only. full: also each city's role, and for admins who leads which city. */
  function ask(token, email, full, done, fail){
    var f = document.createElement("iframe"), t = setTimeout(function(){ off(); if (fail) fail("The network app didn't answer."); }, 25000);
    f.hidden = true; f.title = "Events HQ account check"; f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
    f.style.cssText = "position:absolute;width:0;height:0;border:0";
    var src = new URL(APP); src.searchParams.set("view", "me"); src.searchParams.set("idt", token); src.searchParams.set("parent", location.origin);
    if (full) src.searchParams.set("full", "1");
    function off(){ clearTimeout(t); window.removeEventListener("message", onMsg); setTimeout(function(){ f.remove(); }, 0); }
    function onMsg(e){
      var d = e.data;
      if (!d || d.ehq !== "me" || !/(\.googleusercontent\.com|script\.google\.com)$/.test(new URL(e.origin).hostname)) return;
      if (String(d.email || "").toLowerCase() !== String(email || "").toLowerCase()) return;
      off(); done(d);
    }
    window.addEventListener("message", onMsg);
    f.src = src.toString(); document.body.appendChild(f);
  }
  /* your Google sign-in token for this tab, while it's still good */
  function token(){ try { var t = JSON.parse(sessionStorage.getItem("ehq.idt") || "null"); return t && t.t && (!t.exp || t.exp * 1000 > Date.now() + 60000) ? t.t : ""; } catch(e){ return ""; } }
  window.EHQMenu = { mount: mount, ask: ask, token: token };
})();
