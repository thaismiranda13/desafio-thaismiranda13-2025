class Animal {
  constructor(nome, tipo, brinquedos) {
    this.nome = nome;
    this.tipo = tipo;
    this.brinquedos = brinquedos;
  }

  podeSerAdotadoPor(pessoa) {
    if (this.nome === 'Loco') {
        const jaAdotouOutro = pessoa.animais.length > 0;
      return jaAdotouOutro && pessoa.temTodos(this.brinquedos);
    }

    for (const animal of pessoa.animais) {
    const conflito = this.brinquedos.some(b => animal.brinquedos.includes(b));
    if (conflito && (this.tipo === 'gato' || animal.tipo === 'gato')) {
      return false;
    }
  }
    return pessoa.temSubsequencia(this.brinquedos);
  }
}

export { Animal };