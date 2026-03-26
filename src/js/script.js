function copiarEmail() {
  const email = "brandaocoutol@gmail.com";
  navigator.clipboard.writeText(email);
  
  // Opcional: Avisar que copiou
  const btn = document.getElementById("btn-email");
  btn.innerText = "E-mail Copiado!";

  setTimeout(() => { btn.innerText = "Email"; }, 2000);
}

window.addEventListener('scroll', function() {
  const nav = document.querySelector('nav'); // Seleciona o seu nav
  
  // Se o scroll vertical (window.scrollY) for maior que 5px (quer que demore mais só aumentar)
  if (window.scrollY > 5) {
    nav.classList.add('nav-active'); // Adiciona a classe que fixa e muda a cor
  } else {
    nav.classList.remove('nav-active'); // Remove quando voltar ao topo
  }
});