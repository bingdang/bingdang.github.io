import{S as e,w as t}from"./runtime-core.esm-bundler-BmIkiPIE.js";function n(){let n=null,r=e=>e?e.split(`?`)[0].split(`#`)[0].toLowerCase().endsWith(`.gif`):!1,i=e=>{if(typeof document>`u`||e.dataset.gifPlaceholder===`1`)return;e.dataset.gifPlaceholder=`1`;let t=document.createElement(`div`);t.className=`gif-placeholder`,t.setAttribute(`role`,`button`),t.setAttribute(`tabindex`,`0`),t.setAttribute(`aria-label`,`点击加载动图`),t.innerHTML=`
      <div class="gif-placeholder-inner">
        <div class="gif-placeholder-btn" aria-hidden="true">
          <svg class="gif-play-icon" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg class="gif-loading-icon" viewBox="0 0 50 50" width="28" height="28" aria-hidden="true">
            <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="60">
              <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="0.9s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
        <div class="gif-placeholder-label">
          <span class="gif-tag">GIF</span>
          <span class="gif-hint">点击加载动图</span>
        </div>
      </div>
    `;let n=e.parentNode;if(!n)return;n.insertBefore(t,e),t.appendChild(e),e.style.display=`none`;let r=!1,i=()=>{if(r)return;r=!0,t.classList.add(`loading`);let n=e.dataset.src||``,i=()=>{e.removeEventListener(`load`,i),e.removeEventListener(`error`,a),e.classList.add(`loaded`),e.style.display=``,t.parentNode&&(t.parentNode.insertBefore(e,t),t.remove());try{document.dispatchEvent(new CustomEvent(`gif-loaded`,{detail:{img:e}}))}catch{}},a=()=>{e.removeEventListener(`load`,i),e.removeEventListener(`error`,a),t.classList.remove(`loading`),t.classList.add(`error`),r=!1};e.addEventListener(`load`,i),e.addEventListener(`error`,a),e.src=n};t.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),i()}),t.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),i())})},a=e=>{if(e.dataset.lazyStarted===`1`)return;e.dataset.lazyStarted=`1`;let t=e.dataset.src||``;t&&(e.addEventListener(`load`,()=>e.classList.add(`loaded`),{once:!0}),e.addEventListener(`error`,()=>e.classList.add(`loaded`,`load-error`),{once:!0}),e.src=t)},o=()=>{typeof window<`u`&&(n&&n.disconnect(),n=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){let t=e.target,o=t.dataset.src||``;r(o)?i(t):a(t),n&&n.unobserve(t)}})},{rootMargin:`200px`}),document.querySelectorAll(`img.lazy`).forEach(e=>{e.dataset.gifPlaceholder!==`1`&&e.dataset.lazyStarted!==`1`&&(e.classList.contains(`loaded`)||n&&n.observe(e))}))},s=()=>{n&&n.disconnect(),setTimeout(()=>{o()},100)};return t(()=>{s()}),e(()=>{n&&n.disconnect()}),{initLazyLoad:s}}function r(e){return[...e].sort((e,t)=>(Date.parse(t.date)||0)-(Date.parse(e.date)||0))}export{n,r as t};