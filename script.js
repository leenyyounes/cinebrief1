const urlParams = new URLSearchParams(window.location.search);
const lang = urlParams.get("lang");
const cat = urlParams.get("cat");

// عرض الأفلام
if(lang && cat && movies[lang] && movies[lang][cat]){
  const list = document.getElementById("movies-list");
  const title = document.getElementById("category-title");
  const catNames = {comedy:"كوميدي", action:"أكشن", horror:"رعب", drama:"دراما", kids:"أطفال"};
  title.textContent = `أفلام ${catNames[cat] || cat}`;

  movies[lang][cat].forEach((m, i) => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.style.animationDelay = `${0.2 + i*0.2}s`; // fade-slide stagger
    card.innerHTML = `
      <img src="${m.img}" alt="${m.title}">
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
    `;
    list.appendChild(card);
  });
}

// تعديل زر العودة ليرجع للصفحة التصنيف مباشرة
const backBtn = document.getElementById("back-btn");
if(backBtn){
  backBtn.href = `${lang}.html`; // عربي → arabic.html، أجنبي → foreign.html
}
