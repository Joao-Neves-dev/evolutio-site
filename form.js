const WHATSAPP_ALAN = "5511999848053";

        const form    = document.getElementById("formContato");
        const popup   = document.getElementById("popupEnviado");
        const telefone = document.getElementById("telefone");

        // Máscara do telefone: (11) 99999-9999
        telefone.addEventListener("input", () => {
            let n = telefone.value.replace(/\D/g, "").slice(0, 11);
            if (n.length > 10)      n = n.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
            else if (n.length > 6)  n = n.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
            else if (n.length > 2)  n = n.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
            else if (n.length > 0)  n = n.replace(/^(\d{0,2})/, "($1");
            telefone.value = n;
            // exige 10 ou 11 dígitos
            const digitos = n.replace(/\D/g, "").length;
            telefone.setCustomValidity(digitos >= 10 ? "" : "Digite o telefone com DDD.");
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            // garante a validação do telefone mesmo se o campo nunca foi digitado
            telefone.dispatchEvent(new Event("input"));
            if (!form.reportValidity()) return;

            const nome     = form.nome.value.trim();
            const tel      = form.telefone.value.trim();
            const email    = form.email.value.trim();
            const mensagem = form.mensagem.value.trim();

            // Monta o texto que vai pronto no WhatsApp
            let texto = `Olá, Alan! Meu nome é ${nome}.\n`;
            texto += `Telefone: ${tel}\n`;
            if (email) texto += `E-mail: ${email}\n`;
            texto += `\n${mensagem}`;

            const url = `https://wa.me/${WHATSAPP_ALAN}?text=${encodeURIComponent(texto)}`;

            // abre o WhatsApp em outra aba (precisa ser direto no clique para não ser bloqueado)
            window.open(url, "_blank", "noopener");

            // mostra o pop-up
            document.getElementById("popupNome").textContent = nome.split(" ")[0];
            document.getElementById("popupZap").href = url;
            if (typeof popup.showModal === "function") popup.showModal();
            else popup.setAttribute("open", "");
        });

        // ao fechar o pop-up, limpa o formulário
        function fecharPopup(){
            if (typeof popup.close === "function") popup.close();
            else popup.removeAttribute("open");
            form.reset();
        }
        document.getElementById("popupFechar").addEventListener("click", fecharPopup);
        popup.addEventListener("close", () => form.reset());