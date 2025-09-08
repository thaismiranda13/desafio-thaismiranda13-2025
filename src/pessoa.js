class Pessoa {
  constructor(id, brinquedos) {
    this.id = id; 
    this.brinquedos = brinquedos;
    this.animais = [];
  }

  get podeAdotarMais() {
    return this.animais.length < 3;
  }

  adotar(animal) {
    if (this.podeAdotarMais) {
      this.animais.push(animal);
      return true;
    }
    return false;
  }

  temSubsequencia(necessarios) {
    let i = 0;
    for (const brinquedo of this.brinquedos) {
      if (brinquedo === necessarios[i]) i++;
      if (i === necessarios.length) 
        return true;
    }
    return false;
  }

  temTodos(necessarios) {
    return necessarios.every(b => this.brinquedos.includes(b));
  }
}

export { Pessoa };