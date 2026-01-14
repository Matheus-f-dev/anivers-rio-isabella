console.log('Script carregado');

const modal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");
const closeBtn = document.querySelector(".close");
const cardBtns = document.querySelectorAll(".card-btn");

console.log('Modal:', modal);
console.log('Botões encontrados:', cardBtns.length);

cardBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        console.log('Botão clicado!');
        e.preventDefault();
        const card = btn.closest('.card');
        const message = card.getAttribute('data-message');
        console.log('Mensagem:', message);
        modalMessage.innerHTML = message.replace(/&#10;/g, '<br>');
        modal.style.display = 'flex';
        console.log('Modal display:', modal.style.display);
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
