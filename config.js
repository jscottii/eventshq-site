/* ============================================================
   EventsHQ site settings: edit these, then commit.
   Used by signin.html (who someone is) and events.html (their launcher).
   ============================================================ */
window.EHQ = {
  /* OAuth client ID from Google Cloud Console (Web application,
     Authorized JavaScript origins: https://eventshq.online, https://www.eventshq.online).
     Leave empty and the sign-in button stays off. */
  googleClientId: "966279770862-8rrkisrd7i2gfr4tda61j3vockeh59qo.apps.googleusercontent.com",

  /* Where "Request access" emails go. */
  contact: "jonathan.scott@acts2.network",

  /* One entry per group. A person is matched by their Google Workspace domain (domains) or by exact address (emails).
     - redirect: send them straight to one app instead of the launcher.
     - apps, in the order they're shown:
         kind "planning"  Events Planning, where an event is planned from its type (shown first, as step 1)
         kind "hq"        one event's HQ dashboard (grouped by group), with its volunteer guide (crews);
                          gid: the event's id for the public guide (guide.html?c=<gid>)
         kind "network"   the network view (registrations by region)
       An app with no url is hidden.
     This list is public (anyone can view the page source). The real access check is each Apps Script deployment's
     "Who has access"; the network view also checks the Google sign-in against the Access tab of its workbook. */
  orgs: [
    {
      id: "acts2",
      name: "Acts2 Network",
      domains: ["acts2.network"],
      emails: [],
      redirect: "",
      apps: [
        { kind: "planning", name: "Events Planning", note: "Pick an event type: volleyball league, tournament, tournament day or a multi-day event. Planning sets up the days, roles and plan.",
          url: "https://script.google.com/a/macros/acts2.network/s/AKfycbxFbbV5mtr7F9chYlLFQIbvubybZ_PVeRZ31KBeQVT10y4ASZ0oZnu9n3S2OHA-DqxN/exec" },
        { kind: "hq", group: "Ignition 2027", name: "Atlanta", gid: "atlanta-2027", note: "Fri 2/12 – Sat 2/13",
          url: "https://script.google.com/macros/s/AKfycbwe5JpWZy48x6T1c18pEf-es-ZzSPxft1P21E3700_6LVUIZGy4TwVTD1AHiFBHTMkP/exec",
          crews: "https://script.google.com/macros/s/AKfycbyb4-vV6qsefwj-JtZHKne1XHu6Tm6-lxRHly9GB5eAFvQXQ-EtK5HkW1YnWATZ50kFbA/exec" },
        { kind: "hq", group: "Ignition 2027", name: "New York", gid: "newyork-2027", note: "Sat 2/20 – Sun 2/21",
          url: "https://script.google.com/macros/s/AKfycbzHVebkIBAPnmPZK0iva8zR7M7vDDEUaR7LS4YtFsX5_tkeRKVC2wsdQuwGLI241kgS/exec",
          crews: "https://script.google.com/macros/s/AKfycbxUDVPxzTwZG88EGXag7SJ0R6FHoPTyt7R2lkVfaXQRPfmLZ-pF_Jsrmm-I501pmzRNzA/exec" },
        { kind: "hq", group: "Ignition 2027", name: "Chicago", gid: "chicago-2027", note: "Fri 3/19 – Sat 3/20",
          url: "https://script.google.com/macros/s/AKfycbysO3woWepmPypDlQ4ru_peE3KnBuD5gQD4sb88f-HVpvm4S-9W8Oa19l8vk7br3Ezd/exec",
          crews: "https://script.google.com/macros/s/AKfycbwqs3sbHF5ouKcFM9kRnvYpSMzbieo9ws2A7aVRfjrfZ0i6k1XdUQcGTe59nEar-AV0UQ/exec" },
        { kind: "hq", group: "Ignition 2027", name: "Austin", gid: "dallas-2027", note: "Sat 4/10 · Mini-Ignition",
          url: "https://script.google.com/macros/s/AKfycbwm5HrSM7x-YxgbC1Xonnh1ijr4QSzxDyxdtqMYu6mGrG-pY2zYebbU6Jryz9zMvd2w/exec",
          crews: "https://script.google.com/macros/s/AKfycbxCWNkTTbaLzUY2GSUg4_MaFNg_AF_YaDrt1Humu7CccU-T34IV7xHyBqoBLt7O7AgH-A/exec" },
        { kind: "hq", group: "Ignition 2027", name: "Vancouver", gid: "vancouver-2027", note: "Sat 4/3",
          url: "https://script.google.com/macros/s/AKfycbx87rcT41DLHOuuvwRyOlEXAdFvKpFWriY03dEys49rc9iZTlX2uermvNLVMl9qdHk/exec",
          crews: "https://script.google.com/macros/s/AKfycbysD-mjuaee4Me-5-2ET3qTGNp7-NGnxf4a2qF6hjtB4WY3CDxrL-LsgnwFbFNIIBtj/exec" },
        { kind: "hq", group: "Ignition 2026", name: "NorCal", gid: "norcal-2026", note: "Fri 10/23 – Sat 10/24", url: "" },
        { kind: "hq", group: "Ignition 2026", name: "SoCal", gid: "socal-2026", note: "Fri 11/6 – Sat 11/7", url: "" },
        { kind: "network", name: "Events HQ · Network", note: "Every Ignition in one place, one city at a time. For city leads and the people Jon adds.", url: "network.html" }
      ]
    }
  ]
};

/* Shared by signin.html and events.html */
window.EHQ.session = {
  get: function(){ try { return JSON.parse(sessionStorage.getItem("ehq.session") || "null"); } catch(e){ return null; } },
  set: function(v){ try { sessionStorage.setItem("ehq.session", JSON.stringify(v)); } catch(e){} },
  clear: function(){ try { sessionStorage.removeItem("ehq.session"); sessionStorage.removeItem("ehq.idt"); sessionStorage.removeItem("ehq.me"); } catch(e){} }
};
window.EHQ.findOrg = function(email, hd){
  email = String(email || "").toLowerCase();
  var dom = String(hd || email.split("@")[1] || "").toLowerCase();
  return (window.EHQ.orgs || []).filter(function(o){
    return (o.emails || []).map(function(x){ return x.toLowerCase(); }).indexOf(email) >= 0 ||
           (o.domains || []).map(function(x){ return x.toLowerCase(); }).indexOf(dom) >= 0;
  })[0] || null;
};
