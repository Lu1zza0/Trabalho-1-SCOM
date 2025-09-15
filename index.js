// --- Configurações do flatpickr (Calendario oculto) ---
flatpickr("#seletor-data", {
    "locale": "pt", 
    mode: "range",
    dateFormat: "d/m/Y", 
    conjunction: " até ",
    minDate: "today" 
});

// --- lógica para a seleção do numero de hospedes (oculto) ---

const botaoHospedes = document.getElementById('botao-hospedes');
const hospedesModal = document.getElementById('hospedes-modal');
const botaoConcluidoHospedes = document.getElementById('botao-concluido-hospedes');
const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function abrirModalHospedes() {
    hospedesModal.classList.add('ativo');
    hospedesModal.querySelector('.btn-contador').focus();

    document.addEventListener('keydown', fecharComEscape);
    hospedesModal.addEventListener('keydown', prenderFoco);
}

function fecharModalHospedes() {
    hospedesModal.classList.remove('ativo');
    botaoHospedes.focus();

    document.removeEventListener('keydown', fecharComEscape);
    hospedesModal.removeEventListener('keydown', prenderFoco);
}

function fecharComEscape(e) {
    if (e.key === 'Escape') {
        fecharModalHospedes();
    }
}

function prenderFoco(e) {
    if (e.key !== 'Tab') {
        return;
    }

    const focusableElements = hospedesModal.querySelectorAll(focusableElementsString);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) { 
        if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        }
    } else { 
        if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
}

botaoHospedes.addEventListener('click', abrirModalHospedes);
botaoConcluidoHospedes.addEventListener('click', fecharModalHospedes);

// --- contador do numero de hospedes e quartos ---

const botoesContador = document.querySelectorAll('.btn-contador');

botoesContador.forEach(botao => {
    botao.addEventListener('click', function() {
        const acao = this.dataset.action;
        const alvo = this.dataset.target;
        
        const contadorSpan = document.getElementById(alvo + '-count');
        let valorAtual = parseInt(contadorSpan.innerText);

        if (acao === 'increase') {
            valorAtual++;
        } else if (valorAtual > 0) {
            if (alvo === 'adultos' || alvo === 'quartos') {
                if (valorAtual > 1) {
                    valorAtual--;
                }
            } else {
                 valorAtual--;
            }
        }
        
        contadorSpan.innerText = valorAtual;

        atualizarDadosHospedes();
    });
});

// --- Atualiza o numero de hospedes e quartos na barra de pesquisa ---
function atualizarDadosHospedes() {
    const adultos = document.getElementById('adultos-count').innerText;
    const criancas = document.getElementById('criancas-count').innerText;
    const quartos = document.getElementById('quartos-count').innerText;

    const totalHospedes = parseInt(adultos) + parseInt(criancas);

    const textoHospedes = document.getElementById('texto-hospedes');
    textoHospedes.innerText = `${totalHospedes} hóspedes, ${quartos} quarto(s)`;

    document.getElementById('adultos-input').value = adultos;
    document.getElementById('criancas-input').value = criancas;
    document.getElementById('quartos-input').value = quartos;
}

// --- Rolagem do Carrossel de anuncios ---
const btnAnterior = document.getElementById('botao-anterior');
const btnProximo = document.getElementById('botao-proximo');
const track = document.querySelector('.carrossel-track');

// --- Efeito de rolagem dos botoes ---
btnProximo.addEventListener('click', () => {
  const scrollAmount = track.clientWidth;
  
  track.scrollBy({
    left: scrollAmount,
    behavior: 'smooth' 
  });
});

btnAnterior.addEventListener('click', () => {
  const scrollAmount = track.clientWidth;
  
  track.scrollBy({
    left: -scrollAmount, 
    behavior: 'smooth' 
  });
});