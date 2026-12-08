
class Heroi {

    // Construtor da classe
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método responsável pelo ataque
    atacar() {

        let ataque;

        // Verifica o tipo do herói
        switch (this.tipo) {

            case "mago":
                ataque = "magia";
                break;

            case "guerreiro":
                ataque = "espada";
                break;

            case "monge":
                ataque = "artes marciais";
                break;

            case "ninja":
                ataque = "shuriken";
                break;

            default:
                console.log("Tipo de herói inválido!");
                return;
        }

        // Exibe a mensagem do ataque
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criação dos objetos
const herois = [
    new Heroi("Merlin", 80, "mago"),
    new Heroi("Arthur", 30, "guerreiro"),
    new Heroi("Lee", 25, "monge"),
    new Heroi("Naruto", 18, "ninja")
];

// Percorre os heróis e executa seus ataques
for (let heroi of herois) {
    heroi.atacar();
}
