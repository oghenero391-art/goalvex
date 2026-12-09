document.addEventListener("DOMContentLoaded", () => {
 const menu = document.querySelector(".menu-toggle");
 const nav = document.querySelector("#primary-navigation");
 const closeMenu = () => { if (!menu || !nav) return; nav.classList.remove("active"); menu.setAttribute("aria-expanded","false"); menu.setAttribute("aria-label","Open navigation menu"); };
 if (menu && nav) {
  menu.addEventListener("click", () => { const open = nav.classList.toggle("active"); menu.setAttribute("aria-expanded",String(open)); menu.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu"); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click",closeMenu));
  window.addEventListener("resize",()=>{if(window.innerWidth>640) closeMenu();});
 }
 const panel=document.querySelector("#feature-panel");
 const content={
  fixtures:{title:"Fixtures",description:"Upcoming fixtures and competition schedules will be shown here.",status:"Fixture data is not connected yet.",detail:"Connect a trusted football data source before publishing real match dates, kick-off times or fixture lists."},
  statistics:{title:"Statistics",description:"Verified club and player performance statistics will be shown here.",status:"Statistics data is not connected yet.",detail:"Goals, assists, appearances and team performance figures must come from a reliable, verifiable source."},
  clubs:{title:"Clubs & Players",description:"Club profiles, squads and player profiles will be available here.",status:"Club and player records are not connected yet.",detail:"Profiles will be populated from verified records. No fictional players, clubs or statistics are displayed."}
 };
 document.querySelectorAll("[data-feature]").forEach(button=>button.addEventListener("click",()=>{
  const item=content[button.dataset.feature]; if(!item||!panel)return;
  document.querySelector("#panel-title").textContent=item.title;
  document.querySelector("#panel-description").textContent=item.description;
  document.querySelector("#panel-status").textContent=item.status;
  document.querySelector("#panel-detail").textContent=item.detail;
  panel.hidden=false; panel.scrollIntoView({behavior:"smooth",block:"start"});
 }));
 document.querySelector("#close-panel")?.addEventListener("click",()=>{panel.hidden=true;});
 const year=document.querySelector("#current-year"); if(year)year.textContent=String(new Date().getFullYear());
});
