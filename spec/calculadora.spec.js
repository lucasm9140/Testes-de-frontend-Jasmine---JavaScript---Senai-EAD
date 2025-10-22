describe("Teste Calculadora", function(){
    it("Somas válidas", function(){
        expect(soma(1,2)).toBe(3);
        expect(soma(9,9)).toBe(18);
    });

    it("Subtracoes válidas", function(){
        expect(subtracao(9,9)).toBe(0);
        expect(subtracao(9,8)).toBe(1);
    });

    it("multiplicacoes válidas", function(){
        expect(multiplicacao(10,5)).toBe(50);
        expect(multiplicacao(5,100)).toBe(500);
    });

    it("divisoes válidas", function(){
        expect(divisao(2,2)).toBe(1);
        expect(divisao(15,3)).toBe(5);
    });
});