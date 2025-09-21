// Données JSON
const data = {
    services: [
      { title: "Examens de vue", img: "images/service1.jpg", desc: "Contrôles complets pour une vision optimale." },
      { title: "Lunettes de vue", img: "images/service2.jpg", desc: "Une large gamme adaptée à vos besoins." },
      { title: "Lentilles", img: "images/service3.jpg", desc: "Confort et précision pour tous les yeux." },
      { title: "Lunettes de soleil", img: "images/service4.jpg", desc: "Style et protection contre les UV." }
    ],
    brands: [
      { name: "Ray-Ban", img: "images/rayban.png" },
      { name: "Dior", img: "images/dior.png" },
      { name: "Gucci", img: "images/gucci.png" },
      { name: "Prada", img: "images/prada.png" }
    ]
  };
  
  // Injecter services
  const servicesContainer = document.getElementById("services-container");
  data.services.forEach(service => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${service.img}" alt="${service.title}">
      <h3>${service.title}</h3>
      <p>${service.desc}</p>
    `;
    servicesContainer.appendChild(card);
  });
  
  // Injecter marques
  const brandsContainer = document.getElementById("brands-container");
  data.brands.forEach(brand => {
    const img = document.createElement("img");
    img.src = brand.img;
    img.alt = brand.name;
    img.classList.add("brand-logo");
    brandsContainer.appendChild(img);
  });
  
  // Form validation
  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
  
    if (!name || !email || !phone || !message) {
      alert("⚠️ Veuillez remplir tous les champs.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("⚠️ Email invalide.");
      return;
    }
  
    alert("✅ Merci " + name + "! Votre message a été envoyé.");
    e.target.reset();
  });
  
  // Scroll reveal
  const elements = document.querySelectorAll(".card, .about-container, .brands-carousel, form");
  window.addEventListener("scroll", () => {
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("visible");
      }
    });
  });
  