/*
class Parquimetro{
    constructor(valor){
        this.valor = valor;        
        //this.valor = Number(document.getElementById("valor").value);
    }
    valorMinimo(valor){
        if(this.valor < 1){
            document.getElementById("resultado").textContent = `Seu valor de R$ ${valor} é abaixo do mínimo de R$ 1,00.`;
            document.getElementById("valor").value = "";
            return;
        }
    }

    calcTroco(valor){
        if(valor > 3){
            const troco = 0;
            troco = valor - 3;
        }else{
            troco = 0
        }
    }

    calcTempo(valor){
        const valorInserido = Number(document.getElementById("valor").value);
        const tempo = 0;
        this.valorInserido.valorMinimo(valorInserido);
        this.valorInserido.calcTroco(valorInserido);

        if(valorInserido === 1){
            tempo = 30;
            document.getElementById("resultado").textContent = `Seu tempo é de ${tempo} minutos e seu troco é no valor de R$: ${troco}.`
        } else if(valorInserido <= 1.75){
            tempo = valor * 34.29;
            document.getElementById("resultado").textContent = `Seu tempo é de ${tempo} minutos e seu troco é no valor de R$: ${troco}.`
        } else{
            const valorFinal = valor - troco;
            tempo = valorFinal * 40;
            document.getElementById("resultado").textContent = `Seu tempo é de ${tempo} minutos e seu troco é no valor de R$: ${troco}.`
        }        
    }
}
const valor = new Parquimetro();
*/
class Parquimetro {                               // Define a classe Parquimetro (modelo do sistema)

    constructor() {                               // Método executado quando a classe é instanciada
        this.valor = 0;                           // Inicializa a propriedade valor com 0
    }

    valorMinimo(valor) {                          // Método que valida se o valor mínimo foi atingido
        if (valor < 1) {                          // Verifica se o valor informado é menor que R$ 1,00
            document.getElementById("resultado").textContent = `Valor insuficiente. O mínimo é R$ 1,00.`;   // Seleciona o elemento onde o resultado será exibido
            return false;                         // Interrompe o fluxo do programa
        }
        return true;                              // Retorna true se o valor for válido
    }

    calcTroco(valor) {                            // Método responsável por calcular o troco
        if (valor > 3) {                          // Verifica se o valor ultrapassa o máximo permitido
            return valor - 3;                     // Retorna o valor excedente como troco
        }
        return 0;                                 // Retorna 0 se não houver troco
    }

    calcTempo() {                                 // Método principal que calcula o tempo
        const valorInserido = Number(document.getElementById("valor").value); // Cria uma constante para armazenar o valor digitado
        if (!this.valorMinimo(valorInserido))     // Chama a validação do valor mínimo, “Chame o método valorMinimo deste parquímetro”, seria como se fosse "parquimetro.valorMinimo(valorInserido);"
            return;                               // Encerra o método se o valor for inválido

        const troco = this.calcTroco(valorInserido); // Calcula o troco baseado no valor inserido
        let tempo = 0;                            // Inicializa a variável tempo

        if (valorInserido === 1) {                // Caso o valor seja exatamente R$ 1,00
            tempo = 30;                           // Define 30 minutos fixos
        } 
        else if (valorInserido <= 1.75) {         // Caso esteja na faixa até R$ 1,75
            tempo = valorInserido * 34.29;        // Usa a proporção ≈ 34,29 min por real
        } 
        else if (valorInserido <= 3.00) {         // Caso esteja na faixa até R$ 3,00
            tempo = valorInserido * 40;            // Usa a proporção de 40 min por real
        } 
        else {                                    // Caso ultrapasse R$ 3,00
            tempo = 120;                          // Limita o tempo ao máximo permitido
        }

        tempo = Math.floor(tempo);                // Remove casas decimais do tempo (minutos inteiros)

        document.getElementById("resultado").textContent = `Tempo: ${tempo} minutos | Troco: R$ ${troco.toFixed(2)}`; // Mostra tempo e troco formatado
    }
}

const parquimetro = new Parquimetro();             // Cria uma instância da classe Parquimetro
