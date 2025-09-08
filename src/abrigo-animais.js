import { Pessoa } from "./pessoa.js";
import { animais } from "./animais.js";

class AbrigoAnimais {
  constructor() {
    this.animais = animais;
    this.brinquedosValidos = new Set(Object.values(animais).flatMap(a => a.brinquedos));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const primeiraPessoa = new Pessoa("pessoa 1", brinquedosPessoa1.split(",").map(s => s.trim()));
    const segundaPessoa = new Pessoa("pessoa 2", brinquedosPessoa2.split(",").map(s => s.trim()));
    const ordem = ordemAnimais.split(",").map(s => s.trim());

    if (new Set(ordem).size !== ordem.length) return { erro: "Animal inválido" };
    if (ordem.some(nome => !this.animais[nome])) return { erro: "Animal inválido" };

    if (new Set(primeiraPessoa.brinquedos).size !== primeiraPessoa.brinquedos.length ||
        new Set(segundaPessoa.brinquedos).size !== segundaPessoa.brinquedos.length) {
      return { erro: "Brinquedo inválido" };
    }
    const allBrinquedos = [...primeiraPessoa.brinquedos, ...segundaPessoa.brinquedos];
    if (allBrinquedos.some(b => !this.brinquedosValidos.has(b))) {
      return { erro: "Brinquedo inválido" };
    }

    const resultado = ordem.map(nome => {
      const animal = this.animais[nome];
      const podePrimeiraPessoa = animal.podeSerAdotadoPor(primeiraPessoa);
      const podeSegundaPessoa = animal.podeSerAdotadoPor(segundaPessoa);

      let dono = "abrigo";
      if (podePrimeiraPessoa && !podeSegundaPessoa && primeiraPessoa.podeAdotarMais) {
        primeiraPessoa.adotar(animal);
        dono = primeiraPessoa.id;
      } else if (podeSegundaPessoa && !podePrimeiraPessoa && segundaPessoa.podeAdotarMais) {
        segundaPessoa.adotar(animal);
        dono = segundaPessoa.id;
      }
      return `${nome} - ${dono}`;
    });

    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };