// Photo gallery for project pages. Photos: images/gallery/<project>-1.jpg to -7.jpg
(() => {
  let k = new URLSearchParams(location.search).get('p');
  if (!PROJECTS[k]) k = 'golden';
  const style = document.createElement('style');
  style.textContent = `.gallery{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:180px;gap:.8rem;margin-top:2rem}
.gallery a:first-child{grid-area:span 2/span 2}
.gallery img{width:100%;height:100%;object-fit:cover;border-radius:8px}
@media(max-width:800px){.gallery{grid-template-columns:1fr 1fr;grid-auto-rows:130px}}`;
  document.head.append(style);
  const section = document.createElement('section');
  section.className = 'band';
  section.innerHTML = `<h2>${PROJECTS[k].name} Gallery</h2><div class="gallery">` +
    [1, 2, 3, 4, 5, 6, 7].map(n => `<a href="images/gallery/${k}-${n}.jpg" target="_blank"><img src="images/gallery/${k}-${n}.jpg" alt="${PROJECTS[k].name} photo ${n}"></a>`).join('') + '</div>';
  document.querySelector('#why').closest('section').before(section);
})();
