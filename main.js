$('#floating').slick({
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  responsive: [
    {
      breakpoint: 1024, // Dưới 1024px
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        // autoplay vẫn là true (kế thừa từ cài đặt gốc)
      }
    },
    {
      breakpoint: 768, // Dưới 768px (máy tính bảng)
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480, // Dưới 480px (điện thoại)
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    }
  ]
});



const header = document.querySelector("#header");
const answer = document.querySelector("#flowAnswer");
const newFrom = "from-[#601983]";
const newTo = "to-[#193C83]";

window.addEventListener('scroll', e => {
    if (window.scrollY > 120) {
      header.classList.add(newFrom, newTo);
    } else {
      header.classList.remove(newFrom, newTo);
    }
});

answer.addEventListener('click', e =>{
  if(!e.target.matches('i')) return;
  if(e.target.getAttribute('value') == "close"){
    e.target.classList.remove("fa-chevron-down");
    e.target.classList.add("fa-chevron-up");
    e.target.setAttribute('value', 'open');
    (e.target.parentNode.parentNode).children[1].classList.remove('hidden');
  }
  else if(e.target.getAttribute('value') == "open"){
    e.target.classList.remove("fa-chevron-up");
    e.target.classList.add("fa-chevron-down");
    e.target.setAttribute('value', 'close');
    (e.target.parentNode.parentNode).children[1].classList.add('hidden');
  }
})

const fullInput = document.querySelectorAll(".inputA");
const form = document.querySelector("form");
const submit = document.querySelector("#submit");
function checkInput(){
  const isTrue = [...fullInput].every(item =>{
    return item.value.trim() != "";
  })
  if(isTrue){
    submit.classList.remove("cursor-not-allowed");
    submit.classList.add('bg-[#A032DF]', 'text-white')
  }
  else{
    submit.classList.add("cursor-not-allowed");
    submit.classList.remove('bg-[#A032DF]', 'text-white');
  }
}
form.addEventListener('input', checkInput)
