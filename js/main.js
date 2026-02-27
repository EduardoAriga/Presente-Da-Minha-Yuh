gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById('preloader');
    const btnEnter = document.getElementById('btn-enter');
    const loadingText = document.getElementById('loading-text');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');

    window.onload = () => {
        setTimeout(() => {
            loadingText.classList.add('hidden');
            btnEnter.classList.remove('hidden');
        }, 1500);
    };

    btnEnter.addEventListener('click', () => {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Áudio bloqueado:", e));
        preloader.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        iniciarAnimacoes();
    });

    function iniciarAnimacoes() {
        gsap.to(".glow-text", { opacity: 1, y: 0, duration: 2, ease: "power4.out" });

        const sections = document.querySelectorAll("section:not(.hero)");
        sections.forEach(sec => {
            gsap.from(sec, {
                opacity: 0, y: 50, duration: 1,
                scrollTrigger: { trigger: sec, start: "top 80%", toggleActions: "play none none reverse" }
            });
        });

        // Cole o seu texto personalizado aqui dentro, entre as crases
        const letter = `Feliz aniversário!\n\nFeliz aniversário minha princesaaaaa, hoje celebramos mais um capítulo da sua história, e eu não poderia estar mais grato por fazer parte dela, espero que Deus te abençoe muito, te oferecendo longos anos de vida, saúde, emoção junto ao meu lado kkkkk, quero que você saiba que você é a pessoa mais incrível e maravilhosa que eu já conheci em toda a minha vida e espero que a gente seja para sempre o melhor casal do mundo.\n\nSaiba que eu te amo genuinamente e admiro a forma como você cuida de quem ama, a sua resiliência e a beleza que transborda em cada gesto teu, cada detalhe teu, como o teu sorriso, as 3 marias de baixo do seu olho, as tuas risadas, os teus olhos, o teu cabelo e tua boca, saiba que são tudo oque eu sempre quis e desejei, e quero que você saiba que você sempre foi meu sonho e meu desejo nessa vida e em todas as outra, acho que sou o menino mais sortudo em ter a chance de vivenciar tudo isso ao teu lado, de te ter só para mim e pode ter certeza que eu não vou dispensar essa chance que foi concebida a mim, quero que saiba que não a ninguém mais nesse mundo que te ama ou que seja mais fã teu doque eu, cada momento, cada gesto, cada demonstração de amor são especialmente feitas para você, para mim o nosso amor é o meu lugar seguro, o meu universo particular, prometo de dedinho para ti que eu vou continuar sendo o seu apoio, o seu fã número um e aquele que segura a sua mão em cada novo momento.\n\nSei que erro muito, mas erro tentando acertar, desculpa pelo jeito a sou e pelas coisas que falo e faço, mas de verdade tenta entender também que tendo a maior tchutchukinha, gostosa, princesa, diva ao meu lado é impossível não ser tudo isso, mas já que tá tava tão ruim assim para você eu resolvi melhorar kkkkkkk, eu te amo como nunca jamais amei alguém nesse mundo todo, tem bilhões de pessoas no mundo mas eu escolhi você e você me escolheu, não sei o motivo mas sou feliz por isso, você é quem me faz eu ser eu e dar os sorrisos e ter os momentos mais felizes da minha vida, valorizo tudo que tu faz desdo mínimo detalhe e te cobro também por que quero que você melhore, temos muito caminho pela frente mas estou disposto a enfrentar qualquer desafio por nós, por eu sei que você vale a pena, e eu quero que você acredite também que por mim vale a pena também, quero construí uma família ao teu lado, ter 2 gato, 1 cachorro, o matteo e a Luanna, nossa casa top 1 do Brasil, mas tudo isso com você do meu lado, como amiga, namorada, esposa, e eternamente minha Yuh e Mimi neh kkkkkkk.\n\nQuero que você saiba o quanto é linda e quão é perfeita, sim você pode ter defeitos mas eles que te tornam única do jeitinho que é e também perfeita e maravilhosa, saiba que você também com todo o respeito do mundo, tem um corpo lindo e saiba que eu não mudaria nada nele, amo você do jeito que é, e sim sexualmente falando eu quero te ter só para mim também desse jeitinho, quero ser o único que te deixa molhada e te faz surtar, enlouquecer e o único que você não consiga ficar quietinha…\n\nMas você é linda de todas as formas, mas vai me vangloriando e valorizando também, meu colar dá um charme enorme que te deixa divaaaa demais, e também essas pintinhas que são suas marcas registradas, seus olhos castanho forte que lembram o centro do girassol, os seus cabelos pretos como a escuridão do espaço porém que lembram as ondas do mar, a tua boca que é mais macia do que marshmallows, teu sorriso colgate que é tão resplandecente é principalmente a sua alma que é pura e iluminada, cheia de vida e de alegria, a luz que me guia e me tira da escuridão, você é demais.\n\nMas hoje aproveita teu dia, que é um dia muito especial e grandioso 14 aninhos meu amor, daqui a pouco a gente vai poder realizar mais sonhos juntos e eu te desejo tudo de bom e do melhor, que Deus sempre esteja contigo, e saiba que eu sempre vou estar aqui por ti, não precisar temer nada, eu faço por ti oque é possível e impossível eu tento kkkkk, eu te amo muito, beijinhossss aproveita seu dia o máximo possível, até hoje a noite….\n\nFeliz Aniversario, Saiba que eu te amo daqui ate o infinito e também espetaculagrandiosamentedemais\n\nCom amor,\n\nEduardo`;
        
        let i = 0; let typeWriterStarted = false;
        const textTarget = document.getElementById("typewriter-text");

        function typeWriter() {
            if (i < letter.length) {
                textTarget.innerHTML += letter.charAt(i) === '\n' ? '<br>' : letter.charAt(i);
                i++; setTimeout(typeWriter, 20);
            }
        }

        ScrollTrigger.create({ trigger: ".letter-section", start: "top 60%", onEnter: () => {
            if (!typeWriterStarted) { typeWriterStarted = true; typeWriter(); }
        }});

        if(typeof updateCounter === "function") updateCounter();
        if(typeof renderQuiz === "function") renderQuiz();
    }
});