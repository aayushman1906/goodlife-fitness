// Add new photos here: [image, caption]
const photos=[["images/gallery-1.jpg","Machines"],["images/gallery-2.jpg","Free weights"],["images/gallery-3.jpg","Training floor"]];
const g=document.getElementById('gal');
g.innerHTML=photos.map(p=>`<button class="shot"><img src="${p[0]}" alt="${p[1]}">${p[1]}</button>`).join('')+'<div class="empty">More photos coming soon</div>';
g.querySelectorAll('.shot').forEach(b=>b.onclick=()=>{big.src=b.querySelector('img').src;box.showModal()});
