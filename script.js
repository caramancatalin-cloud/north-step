const products = [
  {id:1,name:"Salomon",brand:"SALOMON",price:1300,sizes:["40","41","42","43","44","45"],image:"IMG_0298.jpeg"},
  {id:2,name:"ASICS",brand:"ASICS",price:1300,sizes:["40","41","42","43","44","45"],image:"IMG_0299.jpeg"},
  {id:3,name:"Nike ZoomX",brand:"NIKE",price:1450,sizes:["40","41","42","43","44","45"],image:"IMG_0300.jpeg"}
];
let cart = [];
const money = n => `${n.toLocaleString("ro-MD")} MDL`;
const grid = document.getElementById("productGrid");
grid.innerHTML = products.map(p => `
  <article class="product-card">
    <div class="product-image">
  <img src="images/${p.image}" alt="${p.name}" class="shoe-photo">
</div>
    <div class="product-image">
  <img src="images/${p.image}" alt="${p.name}" class="shoe-photo">
</div>
      <div class="product-top"><div><h3>${p.name}</h3><div class="product-meta">Încălțăminte sport</div></div><div class="price">${money(p.price)}</div></div>
      <div class="product-actions">
        <select class="size-select" id="size-${p.id}" aria-label="Alege mărimea pentru ${p.name}">
          <option value="">Mărime</option>${p.sizes.map(s=>`<option value="${s}">${s}</option>`).join("")}
        </select>
        <button class="add-btn" onclick="addToCart(${p.id})">Adaugă +</button>
      </div>
    </div>
  </article>`).join("");

function addToCart(id){
  const product=products.find(p=>p.id===id);
  const size=document.getElementById(`size-${id}`).value;
  if(!size){alert("Alege mai întâi mărimea.");return;}
  const found=cart.find(i=>i.id===id&&i.size===size);
  if(found) found.qty++; else cart.push({...product,size,qty:1});
  renderCart();
}
function removeItem(index){cart.splice(index,1);renderCart();}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const el=document.getElementById("cartItems");
  el.innerHTML=cart.length?cart.map((i,index)=>`<div class="cart-item"><div><strong>${i.name}</strong><small>Mărimea ${i.size} · Cantitate ${i.qty}</small><small>${money(i.price*i.qty)}</small></div><button class="remove-btn" onclick="removeItem(${index})">Șterge</button></div>`).join(""):'<p class="empty">Coșul este gol momentan.</p>';
}
function openCart(){document.body.classList.add("cart-open")}
function closeCart(){document.body.classList.remove("cart-open")}
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("backdrop").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){alert("Coșul este gol.");return;}
  document.getElementById("orderDialog").showModal();
});
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length){return;}
  const name=document.getElementById("customerName").value.trim();
  const phone=document.getElementById("customerPhone").value.trim();
  const address=document.getElementById("customerAddress").value.trim();
  const lines=cart.map(i=>`- ${i.name}, mărimea ${i.size}, x${i.qty} — ${money(i.price*i.qty)}`).join("\n");
  const total=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const message=`Comandă NORTH STEP\nNume: ${name}\nTelefon: ${phone}\nAdresă: ${address}\n\nProduse:\n${lines}\n\nTotal: ${total}`;
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(message).then(()=>{
      document.getElementById("orderFeedback").textContent="Detaliile comenzii au fost copiate. Magazinul trebuie să configureze numărul WhatsApp pentru trimiterea directă.";
    }).catch(()=>{document.getElementById("orderFeedback").textContent="Comanda este pregătită. Copiază detaliile și trimite-le magazinului."});
  }else{
    document.getElementById("orderFeedback").textContent="Comanda este pregătită. Contactează magazinul pentru confirmare.";
  }
});
renderCart();
