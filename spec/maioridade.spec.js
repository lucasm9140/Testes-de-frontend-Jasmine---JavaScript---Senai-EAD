describe("Teste de validação 1 - Maior Idade", function(){
    it("Validação Maior idade", function(){
        expect(maioridade(18)).toBe('Maior Idade');
    });
});

describe("Teste de validação 2 - Menor de Idade", function(){
    it("Validação Menor Idade", function(){
        expect(maioridade(10)).toBe("Menor Idade");
    });
});

describe("Teste de validação 3 - Menor de Idade", function(){
    it("Validação Menor Idade", function(){
        expect(maioridade(1)).toBe("Menor Idade");
    });
});

describe("Teste de validação 4 - Maior Idade", function(){
    it("Validação Maior idade", function(){
        expect(maioridade(28)).toBe('Maior Idade');
    });
});