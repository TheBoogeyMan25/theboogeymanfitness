
let slides = document.querySelectorAll('.slider .slide');
let current = 0;
let prevBtn = document.querySelectorAll('.prev');
let nextBtn = document.querySelectorAll('.next');

function showSlide(index, sliderIndex){
    let sliderSlides = document.querySelectorAll('.slider')[sliderIndex].querySelectorAll('.slide');
    sliderSlides.forEach(s => s.classList.remove('active'));
    sliderSlides[index].classList.add('active');
}

prevBtn.forEach((btn,i)=>btn.addEventListener('click',()=>{current=(current-1+slides.length)%slides.length;showSlide(current,i);}));
nextBtn.forEach((btn,i)=>btn.addEventListener('click',()=>{current=(current+1)%slides.length;showSlide(current,i);}));

function setLang(lang){
    document.querySelectorAll('[data-pl]').forEach(el=>el.textContent=el.dataset[lang]);
}
