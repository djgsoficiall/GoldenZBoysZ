console.log('Hello World!');
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GBZ | Official Store</title>
    
    <!-- Importação de Fontes Premium -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;700&family=Cinzel:wght@700&display=swap" rel="stylesheet">

    <style>
        /* CONFIGURAÇÕES GERAIS */
        :root {
            --preto: #000000;
            --dourado-gradiente: linear-gradient(135deg, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c);
            --dourado-solido: #d4af37;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-font-smoothing: antialiased;
        }

        body {
            background-color: var(--preto);
            color: #ffffff;
            font-family: 'Poppins', sans-serif;
            overflow-x: hidden;
        }

        /* EFEITO DE TEXTO DOURADO */
        .texto-dourado {
            background: var(--dourado-gradiente);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: bold;
        }

        /* LOGO EXCLUSIVA */
        .logo-gbz {
            font-family: 'Cinzel', serif;
            font-size: clamp(3rem, 10vw, 5rem);
            letter-spacing: 15px;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        /* BOTÃO PREMIUM */
        .btn-premium {
            background: var(--dourado-gradiente);
            color: #000;
            border: none;
            padding: 18px 45px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            transition: 0.4s ease;
            text-decoration: none;
            display: inline-block;
            font-size: 14px;
            border-radius: 2px;
        }

        .btn-premium:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(191, 149, 63, 0.3);
            filter: brightness(1.1);
        }

        /* --- MODO 1: FECHADO --- */
        #site-fechado {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 20px;
            background: radial-gradient(circle at center, #111 0%, #000 100%);
        }

        .container-fechado {
            max-width: 450px;
            animation: fadeIn 1.5s ease-out;
        }

        .sub-status {
            font-size: 18px;
            font-weight: 300;
            letter-spacing: 2px;
            margin-bottom: 40px;
            color: #888;
        }

        .form-cadastro input {
            width: 100%;
            padding: 15px;
            background: rgba(255,255,255,0.05);
            border: 1px solid #333;
            color: #fff;
            margin-bottom: 15px;
            outline: none;
            transition: 0.3s;
        }

        .form-cadastro input:focus {
            border-color: var(--dourado-solido);
        }

        .mensagem-sucesso {
            display: none;
            color: var(--dourado-solido);
            border: 1px solid var(--dourado-solido);
            padding: 20px;
            margin-top: 20px;
            background: rgba(212, 175, 55, 0.05);
        }

        /* --- MODO 2: ABERTO (DROP) --- */
        #site-aberto {
            display: none; /* Começa escondido */
        }

        .hero {
            height: 90vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            background: linear-gradient(to bottom, rgba(0,0,0,0.8), #000), url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070') no-repeat center center;
            background-size: cover;
        }

        .hero h2 {
            font-weight: 300;
            letter-spacing: 5px;
            margin-bottom: 30px;
        }

        /* VITRINE DE PRODUTOS */
        .vitrine {
            padding: 100px 5%;
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
        }

        .produto-card {
            background: #050505;
            padding: 20px;
            text-align: center;
            transition: 0.5s;
        }

        .produto-card img {
            width: 100%;
            height: 400px;
            object-fit: cover;
            filter: grayscale(100%);
            transition: 0.5s;
            margin-bottom: 20px;
        }

        .produto-card:hover img {
            filter: grayscale(0%);
        }

        .produto-nome {
            font-size: 18px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
        }

        .produto-preco {
            color: var(--dourado-solido);
            font-weight: bold;
            margin-bottom: 20px;
        }

        /* SEÇÃO ESCASSEZ */
        .escassez {
            padding: 80px 20px;
            text-align: center;
            background: #080808;
            border-top: 1px solid #111;
        }

        .timer {
            font-size: 40px;
            font-weight: bold;
            margin: 20px 0;
            letter-spacing: 5px;
        }

        /* RODAPÉ */
        footer {
            padding: 60px 20px;
            text-align: center;
            color: #444;
            font-size: 12px;
            letter-spacing: 1px;
        }

        footer a { color: #666; text-decoration: none; margin: 0 10px; }

        /* PAINEL DE CONTROLE (SÓ PARA VOCÊ VER) */
        .admin-btn {
            position: fixed;
            bottom: 10px;
            left: 10px;
            background: rgba(255,255,255,0.1);
            color: #fff;
            font-size: 10px;
            border: none;
            padding: 5px;
            cursor: pointer;
            z-index: 9999;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
            .logo-gbz { font-size: 3.5rem; }
            .vitrine { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>

    <!-- MODO 1: SITE FECHADO -->
    <section id="site-fechado">
        <div class="container-fechado">
            <h1 class="logo-gbz texto-dourado">GBZ</h1>
            <p class="sub-status">Drop fechado. Solicite acesso para entrar.</p>
            
            <div id="formulario-container">
                <div class="form-cadastro">
                    <input type="text" id="nome" placeholder="NOME COMPLETO" required>
                    <input type="email" id="email" placeholder="E-MAIL" required>
                    <button class="btn-premium" onclick="enviarSolicitacao()">Solicitar Acesso</button>
                </div>
            </div>

            <div id="msg-sucesso" class="mensagem-sucesso">
                <p>SEU ACESSO ESTÁ EM ANÁLISE.</p>
                <p style="font-size: 12px; margin-top: 10px; opacity: 0.7;">Você será notificado por e-mail assim que for aprovado.</p>
            </div>
        </div>
    </section>

    <!-- MODO 2: SITE ABERTO (DROP) -->
    <main id="site-aberto">
        <header class="hero">
            <h1 class="logo-gbz texto-dourado">GBZ</h1>
            <h2>EXCLUSIVIDADE NÃO É PARA TODOS.</h2>
            <a href="#produtos" class="btn-premium">Comprar Agora</a>
        </header>

        <section id="produtos" class="vitrine">
            <!-- Produto 1 -->
            <div class="produto-card">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780" alt="Produto 1">
                <p class="produto-nome">Essential Tee GBZ Black</p>
                <p class="produto-preco">R$ 119,90</p>
                <button class="btn-premium" style="padding: 10px 20px;">Comprar</button>
            </div>
            <!-- Produto 2 -->
            <div class="produto-card">
                <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887" alt="Produto 2">
                <p class="produto-nome">Premium Hoodie Gold Logo</p>
                <p class="produto-preco">R$ 229,90</p>
                <button class="btn-premium" style="padding: 10px 20px;">Comprar</button>
            </div>
        </section>

        <section class="escassez">
            <h3 class="texto-dourado">PEÇAS LIMITADAS. SEM REPOSIÇÃO.</h3>
            <div class="timer" id="timer">00:00:00</div>
            <p style="font-size: 14px; color: #666;">O drop encerra automaticamente quando o estoque esgotar.</p>
        </section>

        <footer>
            <div style="margin-bottom: 20px;">
                <a href="#">INSTAGRAM</a>
                <a href="#">SUPORTE</a>
                <a href="#">TERMOS</a>
            </div>
            <p>&copy; 2024 GBZ STREETWEAR PORTAL. TODOS OS DIREITOS RESERVADOS.</p>
        </footer>
    </main>

    <!-- BOTÃO PARA VOCÊ TESTAR OS DOIS MODOS -->
    <button class="admin-btn" onclick="alternarSite()">ALTERAR MODO (ADMIN)</button>

    <script>
        // FUNÇÃO PARA ENVIAR SOLICITAÇÃO (MODO FECHADO)
        function enviarSolicitacao() {
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;

            if(nome === "" || email === "") {
                alert("Por favor, preencha todos os campos.");
                return;
            }

            document.getElementById('formulario-container').style.display = 'none';
            document.getElementById('msg-sucesso').style.display = 'block';
        }

        // FUNÇÃO PARA ALTERNAR ENTRE MODO FECHADO E ABERTO
        // Na vida real, você faria isso no seu painel de controle.
        function alternarSite() {
            const fechado = document.getElementById('site-fechado');
            const aberto = document.getElementById('site-aberto');

            if (fechado.style.display === 'none') {
                fechado.style.display = 'flex';
                aberto.style.display = 'none';
            } else {
                fechado.style.display = 'none';
                aberto.style.display = 'block';
            }
        }

        // CONTADOR REGRESSIVO DO DROP (MODO ABERTO)
        function startTimer(duration, display) {
            var timer = duration, hours, minutes, seconds;
            setInterval(function () {
                hours = parseInt(timer / 3600, 10);
                minutes = parseInt((timer % 3600) / 60, 10);
                seconds = parseInt(timer % 60, 10);

                hours = hours < 10 ? "0" + hours : hours;
                minutes = minutes < 10 ? "0" + minutes : minutes;
                seconds = seconds < 10 ? "0" + seconds : seconds;

                display.textContent = hours + ":" + minutes + ":" + seconds;

                if (--timer < 0) {
                    timer = 0
              
                }
            }, 1000);
        }

        window.onload = function () {
            var tempo = 60 * 60 * 24; // 24 Horas
            var display = document.querySelector('#timer');
            startTimer(tempo, display);
        };
    </script>
</body>
</html>