// Carrossel simples do banner (3 imagens)
(() => {
    const INTERVALO = 5000; // tempo entre as trocas, em milissegundos (5000 = 5s)

    const carrossel = document.getElementById("carrossel");
    if (!carrossel) return;

    const slides = Array.from(carrossel.querySelectorAll(".slide"));
    const btnAnterior = carrossel.querySelector(".anterior");
    const btnProxima = carrossel.querySelector(".proxima");
    const caixaPontos = carrossel.querySelector(".pontos");
    const total = slides.length;

    // Com 1 imagem só, não precisa de controles
    if (total < 2) {
        btnAnterior.hidden = true;
        btnProxima.hidden = true;
        caixaPontos.hidden = true;
        return;
    }

    let atual = 0;
    let timer = null;
    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cria uma bolinha para cada slide
    const pontos = slides.map((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ponto";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", `Ir para a imagem ${i + 1}`);
        b.addEventListener("click", () => { irPara(i); reiniciar(); });
        caixaPontos.appendChild(b);
        return b;
    });

    function mostrar(i) {
        atual = (i + total) % total; // volta ao início/fim sem quebrar
        slides.forEach((slide, k) => {
            const ativo = k === atual;
            slide.classList.toggle("ativo", ativo);
            slide.setAttribute("aria-hidden", String(!ativo));
        });
        pontos.forEach((ponto, k) => {
            const ativo = k === atual;
            ponto.classList.toggle("ativo", ativo);
            ponto.setAttribute("aria-selected", String(ativo));
        });
    }
    const irPara = mostrar;
    const proximo = () => mostrar(atual + 1);
    const anterior = () => mostrar(atual - 1);

    // Troca automática
    function iniciar() {
        if (reduzirMovimento || timer) return; // respeita quem desativa animações
        timer = setInterval(proximo, INTERVALO);
    }
    function parar() {
        clearInterval(timer);
        timer = null;
    }
    function reiniciar() {
        parar();
        iniciar();
    }

    btnProxima.addEventListener("click", () => { proximo(); reiniciar(); });
    btnAnterior.addEventListener("click", () => { anterior(); reiniciar(); });

    // Pausa quando o mouse está em cima ou o foco está dentro do carrossel
    carrossel.addEventListener("mouseenter", parar);
    carrossel.addEventListener("mouseleave", iniciar);
    carrossel.addEventListener("focusin", parar);
    carrossel.addEventListener("focusout", iniciar);

    // Pausa quando a aba não está visível
    document.addEventListener("visibilitychange", () => {
        document.hidden ? parar() : iniciar();
    });

    // Setas do teclado
    carrossel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { proximo(); reiniciar(); }
        if (e.key === "ArrowLeft")  { anterior(); reiniciar(); }
    });

    // Arrastar o dedo no celular
    let inicioX = 0;
    let inicioY = 0;
    carrossel.addEventListener("touchstart", (e) => {
        inicioX = e.touches[0].clientX;
        inicioY = e.touches[0].clientY;
    }, { passive: true });
    carrossel.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - inicioX;
        const dy = e.changedTouches[0].clientY - inicioY;
        // só conta se foi um arrasto mais horizontal que vertical (não atrapalha a rolagem da página)
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            dx < 0 ? proximo() : anterior();
            reiniciar();
        }
    }, { passive: true });

    mostrar(0);
    iniciar();
})();