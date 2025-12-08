import{a as L,S as v,i as c}from"./assets/vendor-DvfmeZXB.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(e){if(e.ep)return;e.ep=!0;const t=n(e);fetch(e.href,t)}})();const b="53386491-b3a2590d4f5418fef9d867789",w="https://pixabay.com/api/";async function S(o,r){const n={q:o,key:b,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15,page:r};return(await L.get(w,{params:n})).data}const f=document.querySelector(".gallery"),m=document.querySelector(".loader"),y=document.querySelector(".load-more-btn"),P=new v(".gallery a");function q(o){const r=o.map(({webformatURL:n,largeImageURL:i,tags:e,likes:t,views:a,comments:g,downloads:p})=>`
        <li class="gallery-item">
          <a href="${i}">
            <img class="gallery-image" src="${n}" alt="${e}">
          </a>
          <ul class="item-info">
            <li>Likes
              <div>${t}</div>
            </li>
            <li>Views
              <div>${a}</div>
            </li>
            <li>Comments
              <div>${g}</div>
            </li>
            <li>Downloads
              <div>${p}</div>
            </li>
          </ul>
        </li>`).join("");f.insertAdjacentHTML("beforeend",r),P.refresh()}function E(){f.innerHTML=""}function M(){m.classList.remove("hidden")}function l(){m.classList.add("hidden")}function $(){y.classList.remove("hidden")}function d(){y.classList.add("hidden")}const A=document.querySelector(".form"),B=document.querySelector(".search-input"),O=document.querySelector(".load-more-btn");let u="",s=1;const I=15;A.addEventListener("submit",_);O.addEventListener("click",x);async function _(o){o.preventDefault();const r=B.value.trim();if(r===""){c.error({title:"Error",message:"Please enter what you want to search"});return}u=r,s=1,E(),d(),await h()}async function x(){s+=1,await h()}async function h(){M();try{const o=await S(u,s),{hits:r,totalHits:n}=o;if(r.length===0&&s===1){l(),c.error({title:"Error",message:`Sorry, there are no images matching your search "${u}". Please try again!`});return}if(q(r),l(),s>1){const e=document.querySelector(".gallery .gallery-item");if(e){const{height:t}=e.getBoundingClientRect();window.scrollBy({top:t*2,behavior:"smooth"})}}const i=Math.ceil(n/I);s<i?$():(d(),s>1&&c.info({title:"Info",message:"We're sorry, but you've reached the end of search results."}))}catch(o){l(),d(),c.error({title:"Error",message:`An error occurred: ${o.message}`})}}
//# sourceMappingURL=index.js.map
