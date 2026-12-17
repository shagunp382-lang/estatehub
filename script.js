const properties = [
  {id:1,title:"Gardenia Greens Plot",location:"Ganga Nagar, Meerut",area:"150 sq. yd.",type:"Residential Plot",price:2800000,priceLabel:"₹28 lakh",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",tag:"Featured"},
  {id:2,title:"Modipuram Corner Plot",location:"Modipuram, Meerut",area:"200 sq. yd.",type:"Residential Plot",price:4200000,priceLabel:"₹42 lakh",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",tag:"Popular"},
  {id:3,title:"Delhi Road Commercial Land",location:"Delhi Road, Meerut",area:"300 sq. yd.",type:"Commercial Plot",price:6500000,priceLabel:"₹65 lakh",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",tag:"Commercial"},
  {id:4,title:"Shastri Nagar Homesite",location:"Shastri Nagar, Meerut",area:"120 sq. yd.",type:"Residential Plot",price:1900000,priceLabel:"₹19 lakh",image:"https://images.unsplash.com/photo-1449158743715-0a90b5aefb2c?auto=format&fit=crop&w=900&q=80",tag:"Value pick"},
  {id:5,title:"Green Valley Residence",location:"Meerut",area:"180 sq. yd.",type:"House",price:5800000,priceLabel:"₹58 lakh",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",tag:"Ready to view"},
  {id:6,title:"Canal Side Plot",location:"Meerut",area:"250 sq. yd.",type:"Residential Plot",price:3500000,priceLabel:"₹35 lakh",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",tag:"New listing"}
];
const grid = document.getElementById("propertyGrid");
const saved = new Set(JSON.parse(localStorage.getItem("estatehubSaved") || "[]"));
const formatPrice = p => p >= 10000000 ? `₹${(p/10000000).toFixed(2)} Cr` : `₹${(p/100000).toFixed(0)} lakh`;

function renderProperties(items) {
  grid.innerHTML = "";
  document.getElementById("resultCount").textContent = `${items.length} ${items.length === 1 ? "property" : "properties"}`;
  document.getElementById("emptyState").classList.toggle("hidden", items.length !== 0);
  items.forEach(p => {
    const card = document.createElement("article");
    card.className = "property-card";
    card.innerHTML = `
      <div class="property-image" style="background-image:url('${p.image}')">
        <span class="tag">${p.tag}</span>
        <button class="save-btn ${saved.has(p.id) ? "saved" : ""}" data-save="${p.id}" aria-label="Save property">${saved.has(p.id) ? "♥" : "♡"}</button>
      </div>
      <div class="property-info">
        <p class="property-location">${p.location}</p>
        <h3>${p.title}</h3>
        <div class="property-meta"><span>▱ ${p.area}</span><span>⌂ ${p.type}</span></div>
        <div class="property-bottom"><span class="price">${p.priceLabel}</span><button class="details-btn" data-enquire="${p.id}">Enquire ↗</button></div>
      </div>`;
    grid.appendChild(card);
  });
}
function applyFilters() {
  const loc = document.getElementById("locationFilter").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const budget = Number(document.getElementById("budgetFilter").value || 0);
  const sort = document.getElementById("sortFilter").value;
  let result = properties.filter(p => (!loc || p.location.toLowerCase().includes(loc)) && (!type || p.type === type) && (!budget || p.price <= budget));
  if (sort === "low") result.sort((a,b) => a.price-b.price);
  if (sort === "high") result.sort((a,b) => b.price-a.price);
  renderProperties(result);
}
document.getElementById("searchBtn").addEventListener("click", applyFilters);
document.getElementById("sortFilter").addEventListener("change", applyFilters);
["locationFilter","typeFilter","budgetFilter"].forEach(id => document.getElementById(id).addEventListener("change", applyFilters));
grid.addEventListener("click", e => {
  const saveId = e.target.dataset.save;
  const enquireId = e.target.dataset.enquire;
  if (saveId) {
    const id = Number(saveId);
    saved.has(id) ? saved.delete(id) : saved.add(id);
    localStorage.setItem("estatehubSaved", JSON.stringify([...saved]));
    applyFilters();
  }
  if (enquireId) {
    const p = properties.find(x => x.id === Number(enquireId));
    const msg = encodeURIComponent(`Hi, I am interested in ${p.title} in ${p.location} (${p.area}), listed at ${p.priceLabel}. Please share more details.`);
    window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, "_blank");
  }
});
const modal = document.getElementById("authModal");
document.getElementById("loginBtn").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("closeModal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
document.getElementById("demoLoginForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("userName").value.trim();
  localStorage.setItem("estatehubDemoUser", JSON.stringify({name, email:document.getElementById("userEmail").value}));
  document.getElementById("loginMessage").textContent = `Welcome, ${name}! Demo login successful.`;
});
document.getElementById("listPropertyBtn").addEventListener("click", () => {
  alert("Property submission form will be added in the next development step.");
});
document.getElementById("menuBtn").addEventListener("click", () => {
  alert("Use the Explore, How it works and Contact sections by scrolling the page.");
});
renderProperties(properties);