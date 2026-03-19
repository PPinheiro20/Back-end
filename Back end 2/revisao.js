/*
Exercicio 1 - classe simples (Pessoa)

Enunciado:
Crie uma classe que possua:
-NOME
-IDADE

crie um método apresentar() que exiba no console o nome e idade da pessoa.

class Pessoa {
    constructor(nome, idade){
        this.nome = nome
        this.idade = idade
    }

    apresentar(){
        console.log(`Nome: ${this.nome}, Idade: ${this.idade}`)
    }
}

const pessoa1 = new Pessoa("Celso", 26)
pessoa1.apresentar()
*/

/*
exercicio 2 - classe simples (produto)
enuciado:
Crie uma classe Produto com:
- nome
- preco

Crie um método mostrarPreco() que exiba o nome do produto e seu preço

class Produto{
    constructor(nome, preco){
        this.nome = nome
        this.preco = preco
    }

    mostrarPreco(){
        console.log(`Nome: ${this.nome}, Preço: ${this.preco}`)
    }
}

const produto1 = new Produto("Notebook", 15000)
    
produto1.mostrarPreco()
*/

/*Exercicio 3 - Herança (Funcionario)

Enunciado:
Crie uma classe Gerente que herda de funcionario e possui:
- setor

crie um método que exiba o nome e setor do gerente.

class Funcionarios{
    constructor (nome){
        this.nome = nome
    }
}

class Gerente extends Funcionarios {
    constructor (nome, setor){
        super(nome)
        this.setor = setor
    }

    mostrarDados(){
        console.log(`Nome: ${this.nome}, Setor: ${this.setor}`)
    }
}

const gerente1 = new Gerente ("Celso", "DP")


gerente1.mostrarDados()*/


/*Exercicio 4 - Herança (Veiculo)

Enunciado:
crie uma classe Veiculo com:
- Marca

crie uma classe carro que herda de Veiculo e possui: 
- modelo

class Veiculo{
    constructor (marca){
        this.marca = marca
    }
}

class Carro extends Veiculo{
    constructor (modelo){
        super(marca)
        this.modelo = modelo
    }

    mostrarInfo(){
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}`)
    }
}

const carro1 = new Carro("Mclaren", 911)

Carro.mostrarInfo()
*/


/*Exercicio 5 - Encapsulamento (Conta)

Enunciado:
Crie uma classe conta onde:
- o saldo seja um atributo privado
- exista um método depositar (valor)
- exista um metodo mostrarsaldo()

class Conta {
    #saldo

    constructor(){
        this.#saldo = 0
    }
    depositar(valor){
        if(valor< 0 ){
            console.log(`Valor Invalido`)
    
        }else(
            this.#saldo += valor
        )

    }
        mostarSaldo(){
            console.log(`Saldo: R$${this.#saldo.toFixed(2)}`)
    }
}



const conta1 = new Conta()
conta1.depositar(-10)

conta1.depositar(10)

conta1.mostarSaldo()
*/


/*Exercicio 6 - Encapsulamento (Aluno)

Enunciado:
crie uma classe Aluno onde:
- a nota seja um atributo privado
- exista um método definirNota (nota)
- exista um método morstrarNota()

class Aluno{
    #nota
    constructor(){
        this.#nota = 0
    }
    definirNota(nota){
        if(nota < 0 || nota > 10){
            console.log("Nota invalida")
            this.#nota = -1

        }else{
            this.#nota = nota
        }
        mostrarNota(){
            if(this.#nota = -1) {
                
            }
        }
    }
}
    */