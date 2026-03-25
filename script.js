// 年表示
document.getElementById('year').textContent = new Date().getFullYear();

/* Works Modal */
(function(){
  const cards = document.querySelectorAll('.work-card');
  const modal = document.getElementById('workModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTech = document.getElementById('modalTech');
  const modalPeriod = document.getElementById('modalPeriod');
  const modalSiteLink = document.getElementById('modalSiteLink');

    // サムネイル画像設定
  document.querySelectorAll('.work-card').forEach(card => {
    const thumb = card.querySelector('.work-thumb');
    const img = card.dataset.thumb;
    if(img){
      thumb.style.backgroundImage = `url(${img})`;
    }
  });
  function openModalFromCard(card){
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalTech.textContent = "使用技術：" + card.dataset.tech;
    modalPeriod.textContent = card.dataset.period;
    modalSiteLink.href = card.dataset.url;

    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  cards.forEach(card=>{
    card.addEventListener('click', ()=> openModalFromCard(card));
  });

  modal.addEventListener('click', (e)=>{
    if(e.target.dataset.close === 'true') closeModal();
  });

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeModal();
  });

})();

window.addEventListener("pageshow", function() {
  const form = document.querySelector("form");
  if (form) form.reset();
});