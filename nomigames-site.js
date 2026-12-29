(() => {
const dialog=document.getElementById("media-dialog"), content=document.getElementById("dialog-content"), title=document.getElementById("dialog-title");
let opener=null;
document.querySelectorAll("[data-image],[data-video]").forEach(control=>control.addEventListener("click",()=>{
 opener=control;const isVideo=!!control.dataset.video, media=document.createElement(isVideo?"video":"img");
 if(isVideo){media.controls=true;media.playsInline=true;media.preload="metadata";}else{media.alt=control.dataset.title||"Game screenshot";}
 media.src=isVideo?control.dataset.video:control.dataset.image;title.textContent=control.dataset.title||"Game media";content.replaceChildren(media);dialog.showModal();
}));
dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
dialog?.addEventListener("close",()=>{content.replaceChildren();opener?.focus();});
document.querySelectorAll(".pixel-badge").forEach(a=>{const img=a.querySelector("img"),fallback=a.querySelector(".badge-fallback");function showFallback(){img.hidden=true;fallback.hidden=false;} img.addEventListener("error",showFallback);if(img.complete&&!img.naturalWidth)showFallback();});
})();
