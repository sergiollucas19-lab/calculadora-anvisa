const TACO_DB = [
    // --- LATICÍNIOS E DERIVADOS ---
    { nome: "Leite de vaca, cru, inteiro", kcal: 61, carbo: 4.7, ac_tot: 4.7, ac_adc: 0, prot: 3.2, gtot: 3.3, gsat: 2, gtrans: 0, fibras: 0, sodio: 50, porcao: 200, medida: "copo" },
    { nome: "Doce de leite", kcal: 315, carbo: 55, ac_tot: 55, ac_adc: 40, prot: 6, gtot: 8, gsat: 5, gtrans: 0, fibras: 0, sodio: 120, porcao: 20, medida: "colher de sopa" },
    { nome: "Queijo, minas, frescal", kcal: 264, carbo: 3.2, ac_tot: 3.2, ac_adc: 0, prot: 17.4, gtot: 20.2, gsat: 13, gtrans: 0, fibras: 0, sodio: 310, porcao: 30, medida: "fatia" },
    { nome: "Queijo, mozarela", kcal: 280, carbo: 3, ac_tot: 3, ac_adc: 0, prot: 22.6, gtot: 20.1, gsat: 12.5, gtrans: 0, fibras: 0, sodio: 580, porcao: 30, medida: "fatia" },
    { nome: "Queijo, prato", kcal: 360, carbo: 1.5, ac_tot: 1.5, ac_adc: 0, prot: 22.7, gtot: 29.3, gsat: 18, gtrans: 0, fibras: 0, sodio: 580, porcao: 30, medida: "fatia" },
    { nome: "Queijo, parmesão, ralado", kcal: 431, carbo: 2.9, ac_tot: 2.9, ac_adc: 0, prot: 35.6, gtot: 30, gsat: 19, gtrans: 0, fibras: 0, sodio: 1522, porcao: 10, medida: "colher de sopa" },
    { nome: "Iogurte, natural", kcal: 51, carbo: 5, ac_tot: 5, ac_adc: 0, prot: 4.1, gtot: 3, gsat: 1.8, gtrans: 0, fibras: 0, sodio: 50, porcao: 200, medida: "copo" },
    { nome: "Requeijão, cremoso", kcal: 257, carbo: 3.5, ac_tot: 3.5, ac_adc: 0, prot: 9.6, gtot: 23.4, gsat: 14.8, gtrans: 0, fibras: 0, sodio: 580, porcao: 30, medida: "colher de sopa" },
    { nome: "Manteiga, sem sal", kcal: 726, carbo: 0.1, ac_tot: 0, ac_adc: 0, prot: 0.4, gtot: 82.3, gsat: 50, gtrans: 2, fibras: 0, sodio: 5, porcao: 10, medida: "colher de sopa" },
    { nome: "Manteiga, com sal", kcal: 726, carbo: 0.1, ac_tot: 0, ac_adc: 0, prot: 0.4, gtot: 82.3, gsat: 50, gtrans: 2, fibras: 0, sodio: 576, porcao: 10, medida: "colher de sopa" },

    // --- CEREAIS E MASSAS ---
    { nome: "Arroz, tipo 1, cru", kcal: 358, carbo: 78.8, ac_tot: 0, ac_adc: 0, prot: 7.2, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 1.6, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Arroz, tipo 1, cozido", kcal: 128, carbo: 28.1, ac_tot: 0, ac_adc: 0, prot: 2.5, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.6, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Arroz, integral, cozido", kcal: 124, carbo: 25.8, ac_tot: 0, ac_adc: 0, prot: 2.6, gtot: 1, gsat: 0.3, gtrans: 0, fibras: 2.7, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Aveia em flocos, crua", kcal: 394, carbo: 66.6, ac_tot: 1, ac_adc: 0, prot: 13.9, gtot: 8.5, gsat: 1.5, gtrans: 0, fibras: 9.1, sodio: 5, porcao: 30, medida: "colher de sopa" },
    { nome: "Milho, verde, cru", kcal: 138, carbo: 28.6, ac_tot: 3, ac_adc: 0, prot: 6.6, gtot: 0.6, gsat: 0.1, gtrans: 0, fibras: 4.6, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Fubá de milho", kcal: 354, carbo: 79, ac_tot: 1, ac_adc: 0, prot: 7.2, gtot: 1.2, gsat: 0.2, gtrans: 0, fibras: 4.8, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Farinha de trigo", kcal: 360, carbo: 75.1, ac_tot: 1, ac_adc: 0, prot: 9.8, gtot: 1.4, gsat: 0.2, gtrans: 0, fibras: 2.3, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Farinha de mandioca, torrada", kcal: 361, carbo: 87.9, ac_tot: 0, ac_adc: 0, prot: 1.1, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 6.4, sodio: 1, porcao: 20, medida: "colher de sopa" },
    { nome: "Macarrão, trigo, cru", kcal: 371, carbo: 77.9, ac_tot: 1, ac_adc: 0, prot: 10, gtot: 1.3, gsat: 0.2, gtrans: 0, fibras: 2.9, sodio: 7, porcao: 80, medida: "prato raso" },
    { nome: "Macarrão, trigo, cozido", kcal: 157, carbo: 30.7, ac_tot: 0.5, ac_adc: 0, prot: 5.8, gtot: 0.9, gsat: 0.2, gtrans: 0, fibras: 1.8, sodio: 1, porcao: 80, medida: "prato raso" },
    { nome: "Pão, francês", kcal: 300, carbo: 58.6, ac_tot: 3, ac_adc: 0, prot: 8, gtot: 3.1, gsat: 0.8, gtrans: 0, fibras: 2.3, sodio: 648, porcao: 50, medida: "unidade" },
    { nome: "Pão de forma, tradicional", kcal: 253, carbo: 49.9, ac_tot: 4, ac_adc: 2, prot: 9.4, gtot: 3.7, gsat: 0.8, gtrans: 0, fibras: 2.3, sodio: 450, porcao: 50, medida: "fatia" },
    { nome: "Pão de forma, integral", kcal: 253, carbo: 49.9, ac_tot: 4, ac_adc: 2, prot: 9.4, gtot: 3.7, gsat: 0.8, gtrans: 0, fibras: 6.9, sodio: 450, porcao: 50, medida: "fatia" },
    { nome: "Pão de queijo, cru", kcal: 363, carbo: 34.2, ac_tot: 0, ac_adc: 0, prot: 3.6, gtot: 24.6, gsat: 8, gtrans: 0, fibras: 0, sodio: 540, porcao: 40, medida: "unidade" },
    { nome: "Biscoito, maisena", kcal: 443, carbo: 75.2, ac_tot: 20, ac_adc: 18, prot: 8.1, gtot: 11.4, gsat: 2.5, gtrans: 0, fibras: 2.1, sodio: 352, porcao: 30, medida: "unidade" },

    // --- LEGUMINOSAS E OLEAGINOSAS ---
    { nome: "Feijão, carioca, cru", kcal: 329, carbo: 61.2, ac_tot: 0, ac_adc: 0, prot: 20, gtot: 1.3, gsat: 0.2, gtrans: 0, fibras: 15.3, sodio: 3, porcao: 60, medida: "xícara" },
    { nome: "Feijão, carioca, cozido", kcal: 76, carbo: 13.6, ac_tot: 0, ac_adc: 0, prot: 4.8, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 8.5, sodio: 2, porcao: 60, medida: "xícara" },
    { nome: "Feijão, preto, cozido", kcal: 77, carbo: 14, ac_tot: 0, ac_adc: 0, prot: 4.5, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 8.4, sodio: 2, porcao: 60, medida: "xícara" },
    { nome: "Grão-de-bico, cozido", kcal: 116, carbo: 19.3, ac_tot: 0, ac_adc: 0, prot: 8.4, gtot: 2.3, gsat: 0.3, gtrans: 0, fibras: 5.9, sodio: 2, porcao: 60, medida: "colher de sopa" },
    { nome: "Soja, farinha", kcal: 404, carbo: 38.4, ac_tot: 5, ac_adc: 0, prot: 36, gtot: 14.6, gsat: 2.1, gtrans: 0, fibras: 20.7, sodio: 2, porcao: 50, medida: "xícara" },
    { nome: "Amendoim, torrado, sem sal", kcal: 606, carbo: 18.7, ac_tot: 4, ac_adc: 0, prot: 22.5, gtot: 54, gsat: 7.6, gtrans: 0, fibras: 8, sodio: 1, porcao: 15, medida: "colher de sopa" },
    { nome: "Castanha-do-brasil, crua", kcal: 656, carbo: 15.1, ac_tot: 2, ac_adc: 0, prot: 14.5, gtot: 63.5, gsat: 15.3, gtrans: 0, fibras: 7.9, sodio: 1, porcao: 15, medida: "unidade" },
    { nome: "Castanha-de-caju, torrada", kcal: 581, carbo: 29.1, ac_tot: 5, ac_adc: 0, prot: 18.5, gtot: 46.3, gsat: 9.2, gtrans: 0, fibras: 3.7, sodio: 16, porcao: 15, medida: "unidade" },

    // --- HORTALIÇAS E VEGETAIS ---
    { nome: "Alface, americana, crua", kcal: 9, carbo: 1.7, ac_tot: 0.5, ac_adc: 0, prot: 0.6, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1, sodio: 7, porcao: 15, medida: "folha" },
    { nome: "Alho, cru", kcal: 113, carbo: 23.9, ac_tot: 1, ac_adc: 0, prot: 7, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 4.3, sodio: 9, porcao: 5, medida: "dente" },
    { nome: "Batata, inglesa, crua", kcal: 64, carbo: 14.7, ac_tot: 1, ac_adc: 0, prot: 1.2, gtot: 0, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 2, porcao: 150, medida: "unidade" },
    { nome: "Batata, inglesa, cozida", kcal: 52, carbo: 11.9, ac_tot: 0.8, ac_adc: 0, prot: 1.2, gtot: 0, gsat: 0, gtrans: 0, fibras: 1.3, sodio: 2, porcao: 150, medida: "unidade" },
    { nome: "Batata-doce, cozida", kcal: 77, carbo: 18.4, ac_tot: 4.2, ac_adc: 0, prot: 0.6, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.2, sodio: 3, porcao: 150, medida: "unidade" },
    { nome: "Cebola, crua", kcal: 39, carbo: 8.9, ac_tot: 4.2, ac_adc: 0, prot: 1.7, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.2, sodio: 2, porcao: 20, medida: "colher de sopa" },
    { nome: "Cenoura, crua", kcal: 34, carbo: 7.7, ac_tot: 4.7, ac_adc: 0, prot: 1.3, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 3.2, sodio: 3, porcao: 50, medida: "colher de sopa" },
    { nome: "Cenoura, cozida", kcal: 19, carbo: 4.3, ac_tot: 2, ac_adc: 0, prot: 0.8, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.6, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Mandioca, crua", kcal: 125, carbo: 30.1, ac_tot: 1.7, ac_adc: 0, prot: 0.6, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 1.9, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Mandioca, cozida", kcal: 125, carbo: 30.1, ac_tot: 1.7, ac_adc: 0, prot: 0.6, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 1.9, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Tomate, com semente, cru", kcal: 15, carbo: 3.1, ac_tot: 2.6, ac_adc: 0, prot: 1.1, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 1, porcao: 50, medida: "fatia" },

    // --- FRUTAS (A - M) ---
    { nome: "Abacate, cru", kcal: 96, carbo: 6, ac_tot: 0.5, ac_adc: 0, prot: 1.2, gtot: 8.4, gsat: 1.8, gtrans: 0, fibras: 6.3, sodio: 0, porcao: 100, medida: "colher de sopa" },
    { nome: "Abacaxi, cru", kcal: 48, carbo: 12.3, ac_tot: 10, ac_adc: 0, prot: 0.9, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1, sodio: 0, porcao: 100, medida: "fatia" },
    { nome: "Acerola, crua", kcal: 33, carbo: 8, ac_tot: 4, ac_adc: 0, prot: 0.9, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.5, sodio: 0, porcao: 100, medida: "xícara" },
    { nome: "Açaí, polpa, com guaraná", kcal: 110, carbo: 21.5, ac_tot: 20, ac_adc: 15, prot: 0.7, gtot: 2, gsat: 0.5, gtrans: 0, fibras: 1.7, sodio: 11, porcao: 200, medida: "copo" },
    { nome: "Amora, crua", kcal: 43, carbo: 9.6, ac_tot: 4.8, ac_adc: 0, prot: 1.4, gtot: 0.4, gsat: 0, gtrans: 0, fibras: 5.3, sodio: 1, porcao: 100, medida: "xícara" },
    { nome: "Banana, maçã, crua", kcal: 87, carbo: 22.3, ac_tot: 12, ac_adc: 0, prot: 1.8, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.6, sodio: 0, porcao: 70, medida: "unidade" },
    { nome: "Banana, prata, crua", kcal: 98, carbo: 26, ac_tot: 12, ac_adc: 0, prot: 1.3, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2, sodio: 0, porcao: 70, medida: "unidade" },
    { nome: "Cacau, cru", kcal: 74, carbo: 19.4, ac_tot: 10, ac_adc: 0, prot: 1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.2, sodio: 0, porcao: 100, medida: "unidade" },
    { nome: "Coco, polpa, crua", kcal: 406, carbo: 10.4, ac_tot: 6, ac_adc: 0, prot: 3.7, gtot: 40.6, gsat: 34, gtrans: 0, fibras: 5.4, sodio: 14, porcao: 12, medida: "colher de chá" },
    { nome: "Goiaba, vermelha, crua", kcal: 54, carbo: 13, ac_tot: 9, ac_adc: 0, prot: 1.1, gtot: 0.4, gsat: 0.1, gtrans: 0, fibras: 6.2, sodio: 0, porcao: 100, medida: "unidade" },
    { nome: "Laranja, baía, crua", kcal: 45, carbo: 11.5, ac_tot: 9, ac_adc: 0, prot: 1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.8, sodio: 0, porcao: 130, medida: "unidade" },
    { nome: "Laranja, pera, suco", kcal: 45, carbo: 11, ac_tot: 9, ac_adc: 0, prot: 0.7, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 0.4, sodio: 1, porcao: 200, medida: "copo" },
    { nome: "Limão, tahiti, cru", kcal: 22, carbo: 7.3, ac_tot: 2, ac_adc: 0, prot: 0.9, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 1, porcao: 30, medida: "unidade" },
    { nome: "Maçã, fuji, com casca", kcal: 56, carbo: 15.2, ac_tot: 10, ac_adc: 0, prot: 0.3, gtot: 0, gsat: 0, gtrans: 0, fibras: 1.3, sodio: 0, porcao: 130, medida: "unidade" },
    { nome: "Mamão, formosa, cru", kcal: 45, carbo: 11.6, ac_tot: 8, ac_adc: 0, prot: 0.8, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 3, porcao: 150, medida: "fatia" },
    { nome: "Manga, palmer, crua", kcal: 72, carbo: 19.4, ac_tot: 14, ac_adc: 0, prot: 0.4, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.6, sodio: 1, porcao: 100, medida: "unidade" },
    { nome: "Maracujá, cru", kcal: 68, carbo: 12.3, ac_tot: 11, ac_adc: 0, prot: 2, gtot: 2.1, gsat: 0.3, gtrans: 0, fibras: 3.3, sodio: 2, porcao: 50, medida: "unidade" },
    { nome: "Melancia, crua", kcal: 33, carbo: 8.1, ac_tot: 6, ac_adc: 0, prot: 0.9, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.1, sodio: 0, porcao: 200, medida: "fatia" },
    { nome: "Morango, cru", kcal: 30, carbo: 6.8, ac_tot: 4.9, ac_adc: 0, prot: 0.9, gtot: 0.3, gsat: 0, gtrans: 0, fibras: 1.7, sodio: 1, porcao: 100, medida: "xícara" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO LOTE ANTERIOR)
    ,
    // --- CARNES (BOVINA E SUÍNA) ---
    { nome: "Carne bovina, contrafilé, grelhado", kcal: 278, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 32.4, gtot: 15.5, gsat: 7.1, gtrans: 0, fibras: 0, sodio: 55, porcao: 100, medida: "bife" },
    { nome: "Carne bovina, coxão mole, cozido", kcal: 219, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 32.4, gtot: 8.9, gsat: 3.5, gtrans: 0, fibras: 0, sodio: 58, porcao: 100, medida: "pedaço" },
    { nome: "Carne bovina, acém, moído, cozido", kcal: 212, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 26.7, gtot: 10.9, gsat: 4.5, gtrans: 0, fibras: 0, sodio: 62, porcao: 40, medida: "colher de sopa" },
    { nome: "Carne bovina, picanha, com gordura, grelhada", kcal: 289, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 28.5, gtot: 18.5, gsat: 8.5, gtrans: 0, fibras: 0, sodio: 55, porcao: 100, medida: "fatia" },
    { nome: "Carne de porco, lombo, assado", kcal: 210, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 35.7, gtot: 6.4, gsat: 2.2, gtrans: 0, fibras: 0, sodio: 50, porcao: 100, medida: "fatia" },
    { nome: "Carne de porco, pernil, assado", kcal: 262, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 32.1, gtot: 13.8, gsat: 4.8, gtrans: 0, fibras: 0, sodio: 55, porcao: 100, medida: "fatia" },
    { nome: "Bacon, defumado", kcal: 541, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 11.6, gtot: 55.4, gsat: 18.5, gtrans: 0, fibras: 0, sodio: 1050, porcao: 10, medida: "fatia" },

    // --- AVES E PESCADOS ---
    { nome: "Frango, coxa, com pele, assada", kcal: 215, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 28.5, gtot: 10.4, gsat: 3.1, gtrans: 0, fibras: 0, sodio: 50, porcao: 80, medida: "unidade" },
    { nome: "Frango, coração, grelhado", kcal: 207, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 22.3, gtot: 12.1, gsat: 3.8, gtrans: 0, fibras: 0, sodio: 65, porcao: 50, medida: "unidade" },
    { nome: "Salmão, sem pele, fresco, grelhado", kcal: 229, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 24, gtot: 14, gsat: 3.1, gtrans: 0, fibras: 0, sodio: 50, porcao: 100, medida: "filé" },
    { nome: "Sardinha, em conserva com óleo", kcal: 285, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 16, gtot: 24, gsat: 5.5, gtrans: 0, fibras: 0, sodio: 500, porcao: 60, medida: "unidade" },
    { nome: "Atum, em conserva com óleo", kcal: 166, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 26.2, gtot: 6, gsat: 1.2, gtrans: 0, fibras: 0, sodio: 350, porcao: 60, medida: "colher de sopa" },

    // --- EMBUTIDOS E FRIOS ---
    { nome: "Mortadela", kcal: 269, carbo: 4.5, ac_tot: 1, ac_adc: 0, prot: 12, gtot: 21.6, gsat: 7.2, gtrans: 0, fibras: 0, sodio: 1200, porcao: 40, medida: "fatia" },
    { nome: "Salsicha, hot dog", kcal: 284, carbo: 6.5, ac_tot: 1, ac_adc: 0, prot: 10.5, gtot: 25, gsat: 8.5, gtrans: 0, fibras: 0, sodio: 1000, porcao: 50, medida: "unidade" },
    { nome: "Linguiça, toscana, grelhada", kcal: 280, carbo: 1.5, ac_tot: 0, ac_adc: 0, prot: 16, gtot: 23, gsat: 8.1, gtrans: 0, fibras: 0, sodio: 900, porcao: 50, medida: "unidade" },
    { nome: "Peito de peru, defumado", kcal: 105, carbo: 2, ac_tot: 1, ac_adc: 0, prot: 21, gtot: 1.5, gsat: 0.5, gtrans: 0, fibras: 0, sodio: 1050, porcao: 40, medida: "fatia" },
    { nome: "Salame", kcal: 398, carbo: 2.5, ac_tot: 0.5, ac_adc: 0, prot: 22, gtot: 33, gsat: 11.5, gtrans: 0, fibras: 0, sodio: 1600, porcao: 40, medida: "fatia" },

    // --- SALGADOS E LANCHES ---
    { nome: "Coxinha de frango, frita", kcal: 283, carbo: 34, ac_tot: 1, ac_adc: 0, prot: 9.5, gtot: 12, gsat: 3.5, gtrans: 0, fibras: 2.1, sodio: 400, porcao: 100, medida: "unidade" },
    { nome: "Empada de frango", kcal: 358, carbo: 36.5, ac_tot: 1, ac_adc: 0, prot: 8.5, gtot: 19.5, gsat: 6.5, gtrans: 0, fibras: 1.5, sodio: 450, porcao: 100, medida: "unidade" },
    { nome: "Pastel de queijo, frito", kcal: 320, carbo: 33.5, ac_tot: 1.5, ac_adc: 0, prot: 9.2, gtot: 16.5, gsat: 5.2, gtrans: 0, fibras: 1.2, sodio: 520, porcao: 100, medida: "unidade" },
    { nome: "Pão de queijo, assado", kcal: 363, carbo: 34.2, ac_tot: 1.5, ac_adc: 0, prot: 5.1, gtot: 22.5, gsat: 8.5, gtrans: 0, fibras: 0.5, sodio: 600, porcao: 40, medida: "unidade" },
    { nome: "Batata frita, tipo fast food", kcal: 311, carbo: 38, ac_tot: 0.5, ac_adc: 0, prot: 3.4, gtot: 16.5, gsat: 3.2, gtrans: 1.5, fibras: 3.5, sodio: 210, porcao: 85, medida: "porção pequena" },

    // --- BEBIDAS ---
    { nome: "Refrigerante, tipo cola", kcal: 43, carbo: 10.5, ac_tot: 10.5, ac_adc: 10.5, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 5, porcao: 200, medida: "copo" },
    { nome: "Refrigerante, tipo guaraná", kcal: 39, carbo: 10, ac_tot: 10, ac_adc: 10, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 4, porcao: 200, medida: "copo" },
    { nome: "Suco de uva, integral", kcal: 58, carbo: 14.7, ac_tot: 14.7, ac_adc: 0, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.2, sodio: 2, porcao: 200, medida: "copo" },
    { nome: "Cerveja, tipo pilsen", kcal: 41, carbo: 3.3, ac_tot: 0.5, ac_adc: 0, prot: 0.3, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 2, porcao: 350, medida: "lata" },
    { nome: "Água de coco, verde", kcal: 22, carbo: 5.3, ac_tot: 4.5, ac_adc: 0, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.1, sodio: 2, porcao: 200, medida: "copo" },
    { nome: "Café, infusão (sem açúcar)", kcal: 2, carbo: 0.3, ac_tot: 0, ac_adc: 0, prot: 0.2, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 1, porcao: 50, medida: "xícara" },

    // --- ÓLEOS, GORDURAS E SEMENTES ---
    { nome: "Óleo de soja", kcal: 884, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 0, gtot: 100, gsat: 15, gtrans: 1, fibras: 0, sodio: 0, porcao: 13, medida: "colher de sopa" },
    { nome: "Azeite de oliva, extra virgem", kcal: 884, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 0, gtot: 100, gsat: 14, gtrans: 0, fibras: 0, sodio: 0, porcao: 13, medida: "colher de sopa" },
    { nome: "Margarina, com sal", kcal: 717, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 0.1, gtot: 81, gsat: 20, gtrans: 15, fibras: 0, sodio: 750, porcao: 10, medida: "colher de sopa" },
    { nome: "Semente de linhaça", kcal: 495, carbo: 43.3, ac_tot: 1.5, ac_adc: 0, prot: 14.1, gtot: 32.3, gsat: 3.2, gtrans: 0, fibras: 33.5, sodio: 30, porcao: 15, medida: "colher de sopa" },
    { nome: "Semente de chia", kcal: 486, carbo: 42.1, ac_tot: 0.8, ac_adc: 0, prot: 16.5, gtot: 30.7, gsat: 3.3, gtrans: 0, fibras: 34.4, sodio: 16, porcao: 15, medida: "colher de sopa" },
    { nome: "Noz, crua", kcal: 620, carbo: 18.5, ac_tot: 2.5, ac_adc: 0, prot: 14.3, gtot: 59.3, gsat: 5.6, gtrans: 0, fibras: 6.2, sodio: 2, porcao: 15, medida: "unidade" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO ANTERIOR)
    ,
    // --- HORTALIÇAS E VEGETAIS (PARTE 2) ---
    { nome: "Brócolis, cozido", kcal: 25, carbo: 4.4, ac_tot: 1.5, ac_adc: 0, prot: 2.1, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 3.4, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Couve-flor, cozida", kcal: 19, carbo: 3.8, ac_tot: 1.5, ac_adc: 0, prot: 1.2, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.1, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Couve, manteiga, refogada", kcal: 90, carbo: 8.7, ac_tot: 0.5, ac_adc: 0, prot: 3.3, gtot: 5.6, gsat: 0.8, gtrans: 0, fibras: 5.7, sodio: 11, porcao: 45, medida: "colher de sopa" },
    { nome: "Espinafre, refogado", kcal: 67, carbo: 4.2, ac_tot: 0.5, ac_adc: 0, prot: 2.7, gtot: 4.8, gsat: 0.7, gtrans: 0, fibras: 2.5, sodio: 62, porcao: 45, medida: "colher de sopa" },
    { nome: "Abobrinha, cozida", kcal: 15, carbo: 3, ac_tot: 1.5, ac_adc: 0, prot: 1.1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Berinjela, cozida", kcal: 19, carbo: 4.5, ac_tot: 1.5, ac_adc: 0, prot: 0.7, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.5, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Beterraba, cozida", kcal: 32, carbo: 7.2, ac_tot: 5.5, ac_adc: 0, prot: 1.3, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.9, sodio: 35, porcao: 50, medida: "colher de sopa" },
    { nome: "Chuchu, cozido", kcal: 11, carbo: 2.3, ac_tot: 1, ac_adc: 0, prot: 0.4, gtot: 0, gsat: 0, gtrans: 0, fibras: 1, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Repolho, branco, cru", kcal: 17, carbo: 3.9, ac_tot: 2, ac_adc: 0, prot: 0.9, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.9, sodio: 4, porcao: 20, medida: "colher de sopa" },
    { nome: "Pepino, cru", kcal: 10, carbo: 2, ac_tot: 1, ac_adc: 0, prot: 0.9, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.1, sodio: 1, porcao: 30, medida: "fatia" },
    { nome: "Pimentão, verde, cru", kcal: 21, carbo: 4.9, ac_tot: 2.5, ac_adc: 0, prot: 1.1, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.6, sodio: 1, porcao: 30, medida: "colher de sopa" },

    // --- FRUTAS (PARTE 2) ---
    { nome: "Ameixa, crua", kcal: 40, carbo: 9.3, ac_tot: 8, ac_adc: 0, prot: 0.7, gtot: 0.3, gsat: 0, gtrans: 0, fibras: 1.4, sodio: 0, porcao: 50, medida: "unidade" },
    { nome: "Caju, cru", kcal: 37, carbo: 8.4, ac_tot: 6, ac_adc: 0, prot: 1, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 1.7, sodio: 1, porcao: 100, medida: "unidade" },
    { nome: "Caqui, chocolate, cru", kcal: 71, carbo: 19.3, ac_tot: 15, ac_adc: 0, prot: 0.4, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 6.5, sodio: 1, porcao: 100, medida: "unidade" },
    { nome: "Figo, cru", kcal: 68, carbo: 17.6, ac_tot: 14, ac_adc: 0, prot: 1.1, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.4, sodio: 1, porcao: 50, medida: "unidade" },
    { nome: "Kiwi, cru", kcal: 51, carbo: 11.5, ac_tot: 9, ac_adc: 0, prot: 1.3, gtot: 0.6, gsat: 0.1, gtrans: 0, fibras: 2.7, sodio: 2, porcao: 76, medida: "unidade" },
    { nome: "Melão, cru", kcal: 29, carbo: 7.5, ac_tot: 6, ac_adc: 0, prot: 0.7, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.3, sodio: 8, porcao: 150, medida: "fatia" },
    { nome: "Pera, williams, crua", kcal: 53, carbo: 14, ac_tot: 10, ac_adc: 0, prot: 0.6, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 3, sodio: 0, porcao: 130, medida: "unidade" },
    { nome: "Pêssego, cru", kcal: 36, carbo: 9.3, ac_tot: 8, ac_adc: 0, prot: 0.8, gtot: 0, gsat: 0, gtrans: 0, fibras: 1.4, sodio: 0, porcao: 100, medida: "unidade" },
    { nome: "Tangerina, poncã, crua", kcal: 38, carbo: 9.6, ac_tot: 8, ac_adc: 0, prot: 0.8, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 0.9, sodio: 1, porcao: 130, medida: "unidade" },
    { nome: "Uva, rubi, crua", kcal: 49, carbo: 12.7, ac_tot: 12, ac_adc: 0, prot: 0.6, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0.9, sodio: 0, porcao: 100, medida: "cacho pequeno" },

    // --- CARNES ESPECIAIS, VÍSCERAS E PESCADOS ---
    { nome: "Bacalhau, salgado, cru", kcal: 136, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 29, gtot: 1.3, gsat: 0.3, gtrans: 0, fibras: 0, sodio: 5800, porcao: 100, medida: "posta" },
    { nome: "Camarão, cozido", kcal: 92, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 20, gtot: 1, gsat: 0.3, gtrans: 0, fibras: 0, sodio: 240, porcao: 100, medida: "porção" },
    { nome: "Carne bovina, fígado, grelhado", kcal: 225, carbo: 4.2, ac_tot: 0, ac_adc: 0, prot: 29.9, gtot: 9, gsat: 3, gtrans: 0, fibras: 0, sodio: 70, porcao: 100, medida: "bife" },
    { nome: "Carne bovina, charque, cozido", kcal: 260, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 32.5, gtot: 13.5, gsat: 5.5, gtrans: 0, fibras: 0, sodio: 1500, porcao: 40, medida: "colher de sopa" },
    { nome: "Carne bovina, carne de sol, cozida", kcal: 213, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 35, gtot: 7, gsat: 2.8, gtrans: 0, fibras: 0, sodio: 850, porcao: 50, medida: "pedaço" },
    { nome: "Peixe, pescada, frita", kcal: 223, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 23, gtot: 13.5, gsat: 2.5, gtrans: 0, fibras: 0, sodio: 90, porcao: 100, medida: "filé" },

    // --- CEREAIS, DOCES E LANCHES ---
    { nome: "Biscoito, doce, recheado com chocolate", kcal: 472, carbo: 71, ac_tot: 35, ac_adc: 32, prot: 5.7, gtot: 19.6, gsat: 8.5, gtrans: 0.5, fibras: 3, sodio: 220, porcao: 30, medida: "unidade" },
    { nome: "Bolo, pronto, chocolate", kcal: 410, carbo: 54, ac_tot: 30, ac_adc: 25, prot: 5.5, gtot: 19, gsat: 8, gtrans: 0, fibras: 2.5, sodio: 310, porcao: 60, medida: "fatia" },
    { nome: "Pão, doce, com frutas", kcal: 320, carbo: 60, ac_tot: 20, ac_adc: 15, prot: 8.5, gtot: 5, gsat: 1.5, gtrans: 0, fibras: 2.5, sodio: 350, porcao: 50, medida: "fatia" },
    { nome: "Pipoca, com óleo e sal", kcal: 448, carbo: 60, ac_tot: 1, ac_adc: 0, prot: 8, gtot: 20, gsat: 3.5, gtrans: 0, fibras: 9.5, sodio: 650, porcao: 25, medida: "xícara" },
    { nome: "Cereal matinal, flocos de milho", kcal: 370, carbo: 84, ac_tot: 10, ac_adc: 8, prot: 7, gtot: 1, gsat: 0.2, gtrans: 0, fibras: 2.5, sodio: 600, porcao: 30, medida: "xícara" },
    { nome: "Tapioca, goma", kcal: 336, carbo: 83, ac_tot: 0, ac_adc: 0, prot: 0.2, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0.5, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Chocolate, meio amargo", kcal: 520, carbo: 60, ac_tot: 48, ac_adc: 45, prot: 5, gtot: 30, gsat: 18, gtrans: 0, fibras: 6, sodio: 15, porcao: 25, medida: "quadradinho" },
    { nome: "Sorvete, creme", kcal: 207, carbo: 24, ac_tot: 20, ac_adc: 18, prot: 3.5, gtot: 11, gsat: 6.5, gtrans: 0, fibras: 0, sodio: 60, porcao: 60, medida: "bola" },
    { nome: "Pudim, leite condensado", kcal: 250, carbo: 40, ac_tot: 38, ac_adc: 30, prot: 5.5, gtot: 7.5, gsat: 4, gtrans: 0, fibras: 0, sodio: 90, porcao: 80, medida: "fatia" },
    { nome: "Pizza, mussarela", kcal: 280, carbo: 32, ac_tot: 2, ac_adc: 0, prot: 12, gtot: 11, gsat: 5.5, gtrans: 0, fibras: 2, sodio: 600, porcao: 100, medida: "fatia" },
    { nome: "Pizza, calabresa", kcal: 310, carbo: 30, ac_tot: 2, ac_adc: 0, prot: 13, gtot: 15, gsat: 6.5, gtrans: 0, fibras: 2.2, sodio: 850, porcao: 100, medida: "fatia" },

    // --- BEBIDAS (PARTE 2) ---
    { nome: "Vinho, tinto", kcal: 85, carbo: 2.5, ac_tot: 1, ac_adc: 0, prot: 0.2, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 5, porcao: 150, medida: "taça" },
    { nome: "Suco de laranja, industrializado", kcal: 45, carbo: 10.5, ac_tot: 10, ac_adc: 8, prot: 0.5, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.2, sodio: 10, porcao: 200, medida: "copo" },
    { nome: "Chá, mate, infusão", kcal: 2, carbo: 0.4, ac_tot: 0, ac_adc: 0, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 1, porcao: 200, medida: "copo" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO ANTERIOR)
    ,
    // --- RAÍZES E TUBÉRCULOS ---
    { nome: "Inhame, cru", kcal: 97, carbo: 23.2, ac_tot: 0.5, ac_adc: 0, prot: 2.1, gtot: 0.2, gsat: 0.1, gtrans: 0, fibras: 1.7, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Inhame, cozido", kcal: 85, carbo: 20.2, ac_tot: 0.5, ac_adc: 0, prot: 1.5, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.5, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Mandioquinha (Batata-baroa), crua", kcal: 101, carbo: 24, ac_tot: 1, ac_adc: 0, prot: 0.9, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 2, porcao: 150, medida: "unidade" },
    { nome: "Mandioquinha (Batata-baroa), cozida", kcal: 80, carbo: 18.9, ac_tot: 1, ac_adc: 0, prot: 0.9, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 2, porcao: 150, medida: "unidade" },
    { nome: "Cará, cru", kcal: 96, carbo: 23, ac_tot: 0.5, ac_adc: 0, prot: 2.3, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 7.3, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Cará, cozido", kcal: 78, carbo: 18.9, ac_tot: 0.5, ac_adc: 0, prot: 1.5, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.6, sodio: 1, porcao: 150, medida: "pedaço" },
    { nome: "Nabo, cru", kcal: 18, carbo: 4, ac_tot: 2, ac_adc: 0, prot: 0.9, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 16, porcao: 50, medida: "colher de sopa" },
    { nome: "Rabanete, cru", kcal: 14, carbo: 2.7, ac_tot: 1.5, ac_adc: 0, prot: 1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.2, sodio: 11, porcao: 50, medida: "colher de sopa" },

    // --- LEGUMINOSAS E SEMENTES (PARTE 2) ---
    { nome: "Lentilha, cozida", kcal: 93, carbo: 16.3, ac_tot: 1, ac_adc: 0, prot: 6.3, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 7.9, sodio: 2, porcao: 60, medida: "colher de sopa" },
    { nome: "Ervilha, em vagem, crua", kcal: 88, carbo: 14.2, ac_tot: 3, ac_adc: 0, prot: 5.4, gtot: 0.4, gsat: 0.1, gtrans: 0, fibras: 5.1, sodio: 2, porcao: 60, medida: "colher de sopa" },
    { nome: "Ervilha, em lata, drenada", kcal: 74, carbo: 13.4, ac_tot: 3, ac_adc: 0, prot: 4.6, gtot: 0.4, gsat: 0.1, gtrans: 0, fibras: 4.6, sodio: 280, porcao: 60, medida: "colher de sopa" },
    { nome: "Grão-de-bico, cru", kcal: 355, carbo: 57.8, ac_tot: 2, ac_adc: 0, prot: 21.2, gtot: 5.4, gsat: 0.6, gtrans: 0, fibras: 12.4, sodio: 5, porcao: 60, medida: "colher de sopa" },
    { nome: "Semente de abóbora, torrada", kcal: 544, carbo: 14.3, ac_tot: 1, ac_adc: 0, prot: 29.8, gtot: 46.7, gsat: 8.5, gtrans: 0, fibras: 6.5, sodio: 18, porcao: 15, medida: "colher de sopa" },
    { nome: "Semente de girassol, crua", kcal: 584, carbo: 20, ac_tot: 2.6, ac_adc: 0, prot: 20.7, gtot: 51.4, gsat: 4.5, gtrans: 0, fibras: 8.6, sodio: 9, porcao: 15, medida: "colher de sopa" },
    { nome: "Gergelim, semente", kcal: 584, carbo: 21.6, ac_tot: 0.3, ac_adc: 0, prot: 21.2, gtot: 50.4, gsat: 7.5, gtrans: 0, fibras: 11.9, sodio: 11, porcao: 15, medida: "colher de sopa" },

    // --- PÃES E BISCOITOS INDUSTRIAIS ---
    { nome: "Pão de hambúrguer", kcal: 286, carbo: 51, ac_tot: 5, ac_adc: 4, prot: 8.5, gtot: 4.5, gsat: 1.2, gtrans: 0, fibras: 2.2, sodio: 500, porcao: 50, medida: "unidade" },
    { nome: "Pão de cachorro-quente", kcal: 286, carbo: 51, ac_tot: 5, ac_adc: 4, prot: 8.5, gtot: 4.5, gsat: 1.2, gtrans: 0, fibras: 2.2, sodio: 500, porcao: 50, medida: "unidade" },
    { nome: "Pão de queijo, industrializado, cru", kcal: 310, carbo: 32, ac_tot: 1, ac_adc: 0, prot: 4, gtot: 18, gsat: 6.5, gtrans: 0, fibras: 0.5, sodio: 550, porcao: 40, medida: "unidade" },
    { nome: "Biscoito, água e sal", kcal: 432, carbo: 68.7, ac_tot: 2, ac_adc: 1, prot: 10.1, gtot: 14.3, gsat: 2.5, gtrans: 0, fibras: 2.4, sodio: 800, porcao: 30, medida: "unidade" },
    { nome: "Biscoito, cream cracker", kcal: 432, carbo: 68.7, ac_tot: 2, ac_adc: 1, prot: 10.1, gtot: 14.3, gsat: 2.5, gtrans: 0, fibras: 2.4, sodio: 800, porcao: 30, medida: "unidade" },
    { nome: "Biscoito, recheado sabor morango", kcal: 472, carbo: 70, ac_tot: 36, ac_adc: 34, prot: 4.5, gtot: 19.5, gsat: 8, gtrans: 0.5, fibras: 1.5, sodio: 200, porcao: 30, medida: "unidade" },
    { nome: "Torrada, pão francês", kcal: 377, carbo: 73.8, ac_tot: 4, ac_adc: 0, prot: 10.5, gtot: 3.5, gsat: 1, gtrans: 0, fibras: 3.5, sodio: 800, porcao: 30, medida: "unidade" },

    // --- CARNES DIVERSAS E VÍSCERAS ---
    { nome: "Carne bovina, costela, assada", kcal: 373, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 25.8, gtot: 29.1, gsat: 13.5, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "pedaço" },
    { nome: "Carne bovina, cupim, assado", kcal: 330, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 26.5, gtot: 24.1, gsat: 11.2, gtrans: 0, fibras: 0, sodio: 60, porcao: 100, medida: "pedaço" },
    { nome: "Carne bovina, maminha, grelhada", kcal: 260, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 30, gtot: 14.5, gsat: 6.5, gtrans: 0, fibras: 0, sodio: 58, porcao: 100, medida: "fatia" },
    { nome: "Carne de porco, bisteca, grelhada", kcal: 280, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 28, gtot: 18, gsat: 6.2, gtrans: 0, fibras: 0, sodio: 50, porcao: 100, medida: "unidade" },
    { nome: "Frango, fígado, cozido", kcal: 139, carbo: 1.5, ac_tot: 0, ac_adc: 0, prot: 22.8, gtot: 4.1, gsat: 1.2, gtrans: 0, fibras: 0, sodio: 75, porcao: 100, medida: "colher de sopa" },
    { nome: "Frango, moela, cozida", kcal: 120, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 23, gtot: 2.5, gsat: 0.8, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "colher de sopa" },
    { nome: "Linguiça, frango, grelhada", kcal: 245, carbo: 2, ac_tot: 0.5, ac_adc: 0, prot: 17, gtot: 18, gsat: 5.5, gtrans: 0, fibras: 0, sodio: 850, porcao: 50, medida: "unidade" },

    // --- PESCADOS E FRUTOS DO MAR (PARTE 2) ---
    { nome: "Peixe, cação, posta, cozida", kcal: 116, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 25.5, gtot: 0.9, gsat: 0.3, gtrans: 0, fibras: 0, sodio: 110, porcao: 100, medida: "posta" },
    { nome: "Peixe, corvina, cozida", kcal: 100, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 22.5, gtot: 0.6, gsat: 0.2, gtrans: 0, fibras: 0, sodio: 60, porcao: 100, medida: "filé" },
    { nome: "Peixe, dourada, cozida", kcal: 110, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 24, gtot: 1.1, gsat: 0.3, gtrans: 0, fibras: 0, sodio: 55, porcao: 100, medida: "posta" },
    { nome: "Peixe, pescada, branca, cozida", kcal: 97, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 21, gtot: 0.8, gsat: 0.2, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "filé" },
    { nome: "Camarão, Rio Grande, cru", kcal: 85, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 19, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 0, sodio: 150, porcao: 100, medida: "porção" },

    // --- FRUTAS PROCESSADAS E EM CALDA ---
    { nome: "Abacaxi, em calda, enlatado", kcal: 78, carbo: 20.5, ac_tot: 18, ac_adc: 10, prot: 0.4, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 0.8, sodio: 2, porcao: 140, medida: "fatia" },
    { nome: "Pêssego, em calda, enlatado", kcal: 74, carbo: 19.5, ac_tot: 17, ac_adc: 10, prot: 0.5, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 3, porcao: 140, medida: "metade" },
    { nome: "Goiabada, cascão", kcal: 295, carbo: 75, ac_tot: 65, ac_adc: 55, prot: 0.5, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 3.5, sodio: 10, porcao: 40, medida: "fatia" },
    { nome: "Ameixa, em calda, enlatada", kcal: 98, carbo: 25.5, ac_tot: 22, ac_adc: 12, prot: 0.6, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.5, sodio: 2, porcao: 140, medida: "unidade" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO ANTERIOR)
    ,
    // --- MOLHOS E CONDIMENTOS ---
    { nome: "Maionese, tradicional", kcal: 302, carbo: 5.8, ac_tot: 4, ac_adc: 3, prot: 0.8, gtot: 30.6, gsat: 5.2, gtrans: 0, fibras: 0, sodio: 1050, porcao: 12, medida: "colher de sopa" },
    { nome: "Ketchup", kcal: 112, carbo: 27.4, ac_tot: 22, ac_adc: 20, prot: 1.2, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0.5, sodio: 1040, porcao: 12, medida: "colher de sopa" },
    { nome: "Mostarda, molho", kcal: 66, carbo: 6.4, ac_tot: 2, ac_adc: 0, prot: 4.4, gtot: 3.4, gsat: 0.3, gtrans: 0, fibras: 2.3, sodio: 1250, porcao: 12, medida: "colher de sopa" },
    { nome: "Molho de soja (Shoyu)", kcal: 60, carbo: 8.5, ac_tot: 0.5, ac_adc: 0, prot: 3.5, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 5700, porcao: 15, medida: "colher de sopa" },
    { nome: "Molho de tomate, industrializado", kcal: 38, carbo: 7.5, ac_tot: 4, ac_adc: 2, prot: 1.2, gtot: 0.6, gsat: 0.1, gtrans: 0, fibras: 1.5, sodio: 550, porcao: 60, medida: "colher de sopa" },
    { nome: "Caldo de carne, tablete", kcal: 241, carbo: 16.5, ac_tot: 2, ac_adc: 0, prot: 11.8, gtot: 14.2, gsat: 6.5, gtrans: 0, fibras: 0, sodio: 20000, porcao: 5, medida: "meio tablete" },
    { nome: "Caldo de galinha, tablete", kcal: 250, carbo: 17, ac_tot: 2, ac_adc: 0, prot: 10.5, gtot: 15, gsat: 6.8, gtrans: 0, fibras: 0, sodio: 19500, porcao: 5, medida: "meio tablete" },

    // --- HORTALIÇAS E VEGETAIS (PARTE 3) ---
    { nome: "Abóbora, moranga, cozida", kcal: 12, carbo: 3.2, ac_tot: 1.5, ac_adc: 0, prot: 0.4, gtot: 0, gsat: 0, gtrans: 0, fibras: 1.3, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Abóbora, cabotian, cozida", kcal: 48, carbo: 10.8, ac_tot: 3, ac_adc: 0, prot: 1.4, gtot: 0.7, gsat: 0.1, gtrans: 0, fibras: 2.5, sodio: 1, porcao: 50, medida: "colher de sopa" },
    { nome: "Agrião, cru", kcal: 11, carbo: 1.7, ac_tot: 0.5, ac_adc: 0, prot: 1.3, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 10, porcao: 15, medida: "folhas" },
    { nome: "Alho-poró, cru", kcal: 32, carbo: 6.9, ac_tot: 1, ac_adc: 0, prot: 1.3, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.5, sodio: 12, porcao: 20, medida: "colher de sopa" },
    { nome: "Quiabo, cru", kcal: 33, carbo: 6.4, ac_tot: 1.5, ac_adc: 0, prot: 1.9, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 4.6, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Quiabo, cozido", kcal: 19, carbo: 4.4, ac_tot: 1.5, ac_adc: 0, prot: 1.2, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.5, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Rúcula, crua", kcal: 13, carbo: 1.8, ac_tot: 0.5, ac_adc: 0, prot: 1.8, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.1, sodio: 10, porcao: 15, medida: "folhas" },
    { nome: "Salsa, crua", kcal: 33, carbo: 5.7, ac_tot: 0.5, ac_adc: 0, prot: 3.3, gtot: 0.6, gsat: 0.1, gtrans: 0, fibras: 1.9, sodio: 2, porcao: 10, medida: "colher de sopa" },

    // --- CARNES ESPECÍFICAS ---
    { nome: "Carne bovina, alcatra, grelhada", kcal: 241, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 31.9, gtot: 11.6, gsat: 4.5, gtrans: 0, fibras: 0, sodio: 54, porcao: 100, medida: "bife" },
    { nome: "Carne bovina, fraldinha, assada", kcal: 338, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 24.2, gtot: 26, gsat: 11.5, gtrans: 0, fibras: 0, sodio: 62, porcao: 100, medida: "pedaço" },
    { nome: "Carne bovina, músculo, cozido", kcal: 194, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 31.2, gtot: 6.7, gsat: 2.5, gtrans: 0, fibras: 0, sodio: 52, porcao: 100, medida: "pedaço" },
    { nome: "Carne de porco, costela, assada", kcal: 373, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 26, gtot: 29, gsat: 11, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "pedaço" },
    { nome: "Frango, asa, com pele, assada", kcal: 268, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 23.3, gtot: 18.8, gsat: 5.5, gtrans: 0, fibras: 0, sodio: 60, porcao: 100, medida: "unidade" },
    
    // --- PEIXES ---
    { nome: "Cação, posta, crua", kcal: 83, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 17.5, gtot: 0.8, gsat: 0.2, gtrans: 0, fibras: 0, sodio: 66, porcao: 100, medida: "posta" },
    { nome: "Sardinha, inteira, crua", kcal: 114, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 21, gtot: 2.7, gsat: 0.9, gtrans: 0, fibras: 0, sodio: 75, porcao: 100, medida: "unidade" },
    { nome: "Corvina, filé, cru", kcal: 86, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 18.5, gtot: 0.8, gsat: 0.2, gtrans: 0, fibras: 0, sodio: 50, porcao: 100, medida: "filé" },
    { nome: "Merluza, filé, cru", kcal: 89, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 16.6, gtot: 2, gsat: 0.4, gtrans: 0, fibras: 0, sodio: 54, porcao: 100, medida: "filé" },

    // --- FRUTAS REGIONAIS E NOZES ---
    { nome: "Jabuticaba, crua", kcal: 58, carbo: 15.3, ac_tot: 12, ac_adc: 0, prot: 0.6, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.3, sodio: 0, porcao: 100, medida: "xícara" },
    { nome: "Jaca, crua", kcal: 88, carbo: 22.5, ac_tot: 18, ac_adc: 0, prot: 1.4, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 2.4, sodio: 2, porcao: 100, medida: "xícara" },
    { nome: "Laranja, lima, crua", kcal: 46, carbo: 11.5, ac_tot: 9, ac_adc: 0, prot: 1.1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 1, porcao: 130, medida: "unidade" },
    { nome: "Maracujá, suco concentrado", kcal: 42, carbo: 9.6, ac_tot: 8, ac_adc: 0, prot: 0.8, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0.5, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Tangerina, suco", kcal: 43, carbo: 10.4, ac_tot: 8, ac_adc: 0, prot: 0.5, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 0.2, sodio: 1, porcao: 200, medida: "copo" },
    { nome: "Amêndoa, torrada", kcal: 581, carbo: 19.5, ac_tot: 4.5, ac_adc: 0, prot: 21.1, gtot: 50.6, gsat: 3.9, gtrans: 0, fibras: 11.8, sodio: 1, porcao: 15, medida: "unidade" },
    { nome: "Noz, pecã, crua", kcal: 691, carbo: 13.9, ac_tot: 4, ac_adc: 0, prot: 9.2, gtot: 72, gsat: 6.2, gtrans: 0, fibras: 9.6, sodio: 0, porcao: 15, medida: "unidade" },
    { nome: "Pistache, torrado, salgado", kcal: 581, carbo: 27.5, ac_tot: 7.7, ac_adc: 0, prot: 20.6, gtot: 44.4, gsat: 5.4, gtrans: 0, fibras: 10.3, sodio: 400, porcao: 15, medida: "colher de sopa" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO ANTERIOR)
    ,
    // --- FARINHAS E CEREAIS DIVERSOS ---
    { nome: "Farinha de milho, amarela", kcal: 351, carbo: 79.1, ac_tot: 1.5, ac_adc: 0, prot: 7.2, gtot: 1.5, gsat: 0.2, gtrans: 0, fibras: 5.5, sodio: 1, porcao: 50, medida: "xícara" },
    { nome: "Trigo, para quibe", kcal: 345, carbo: 75.3, ac_tot: 2, ac_adc: 0, prot: 11.5, gtot: 1.5, gsat: 0.2, gtrans: 0, fibras: 9, sodio: 2, porcao: 50, medida: "xícara" },
    { nome: "Centeio, farinha integral", kcal: 336, carbo: 73.3, ac_tot: 2.5, ac_adc: 0, prot: 12.5, gtot: 1.8, gsat: 0.2, gtrans: 0, fibras: 15.5, sodio: 2, porcao: 50, medida: "xícara" },
    { nome: "Polenta, cozida", kcal: 70, carbo: 15, ac_tot: 0.5, ac_adc: 0, prot: 1.5, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.2, sodio: 1, porcao: 100, medida: "pedaço" },
    
    // --- AÇÚCARES E DOCES TRADICIONAIS ---
    { nome: "Açúcar, mascavo", kcal: 369, carbo: 94.5, ac_tot: 94.5, ac_adc: 94.5, prot: 0.8, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 11, porcao: 5, medida: "colher de chá" },
    { nome: "Rapadura", kcal: 354, carbo: 90.5, ac_tot: 90.5, ac_adc: 90.5, prot: 1, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0, sodio: 12, porcao: 25, medida: "pedaço" },
    { nome: "Melado de cana", kcal: 298, carbo: 76.4, ac_tot: 74, ac_adc: 74, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 14, porcao: 20, medida: "colher de sopa" },
    { nome: "Geleia de frutas, industrializada", kcal: 260, carbo: 66, ac_tot: 60, ac_adc: 55, prot: 0.2, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.8, sodio: 5, porcao: 20, medida: "colher de sopa" },

    // --- AVES E CARNES ESPECIAIS ---
    { nome: "Peru, peito, assado", kcal: 153, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 30, gtot: 2.2, gsat: 0.6, gtrans: 0, fibras: 0, sodio: 60, porcao: 100, medida: "fatia" },
    { nome: "Pato, assado, com pele", kcal: 337, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 19, gtot: 28.4, gsat: 9.7, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "pedaço" },
    { nome: "Codorna, inteira, assada", kcal: 235, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 25, gtot: 14.2, gsat: 4.1, gtrans: 0, fibras: 0, sodio: 55, porcao: 100, medida: "unidade" },
    { nome: "Carneiro, assado", kcal: 280, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 25.5, gtot: 19.1, gsat: 8.5, gtrans: 0, fibras: 0, sodio: 70, porcao: 100, medida: "pedaço" },
    { nome: "Frango, peito, com pele, assado", kcal: 197, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 29.8, gtot: 7.8, gsat: 2.2, gtrans: 0, fibras: 0, sodio: 63, porcao: 100, medida: "filé" },

    // --- MAIS HORTALIÇAS E FOLHAS ---
    { nome: "Acelga, crua", kcal: 14, carbo: 2.5, ac_tot: 1, ac_adc: 0, prot: 1.4, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 1.1, sodio: 15, porcao: 20, medida: "folhas" },
    { nome: "Alcachofra, cozida", kcal: 53, carbo: 11.9, ac_tot: 1, ac_adc: 0, prot: 2.9, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 8.6, sodio: 94, porcao: 50, medida: "colher de sopa" },
    { nome: "Almeirão, cru", kcal: 18, carbo: 3.3, ac_tot: 0.5, ac_adc: 0, prot: 1.8, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.6, sodio: 10, porcao: 20, medida: "folhas" },
    { nome: "Aspargo, cozido", kcal: 22, carbo: 4.1, ac_tot: 1.3, ac_adc: 0, prot: 2.4, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2, sodio: 14, porcao: 50, medida: "unidade" },
    { nome: "Broto de feijão (Moyashi), cru", kcal: 30, carbo: 5.9, ac_tot: 1.5, ac_adc: 0, prot: 3, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 1.8, sodio: 6, porcao: 50, medida: "xícara" },
    { nome: "Cebolinha, crua", kcal: 32, carbo: 7.3, ac_tot: 1, ac_adc: 0, prot: 3.2, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 2.6, sodio: 16, porcao: 10, medida: "colher de sopa" },
    { nome: "Chicória, crua", kcal: 14, carbo: 2.8, ac_tot: 0.5, ac_adc: 0, prot: 1.1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.2, sodio: 22, porcao: 20, medida: "folhas" },
    { nome: "Cogumelo, champignon, em conserva", kcal: 25, carbo: 4.5, ac_tot: 1, ac_adc: 0, prot: 2.1, gtot: 0.3, gsat: 0, gtrans: 0, fibras: 2.5, sodio: 400, porcao: 50, medida: "colher de sopa" },
    { nome: "Erva-doce (Funcho), crua", kcal: 31, carbo: 7.3, ac_tot: 1, ac_adc: 0, prot: 1.2, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 3.1, sodio: 52, porcao: 50, medida: "colher de sopa" },
    { nome: "Palmito, pupunha, em conserva", kcal: 24, carbo: 4.6, ac_tot: 1, ac_adc: 0, prot: 2.1, gtot: 0.4, gsat: 0.1, gtrans: 0, fibras: 2.2, sodio: 550, porcao: 50, medida: "unidade" },
    { nome: "Repolho, roxo, cru", kcal: 31, carbo: 7.3, ac_tot: 3.5, ac_adc: 0, prot: 1.4, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.1, sodio: 27, porcao: 20, medida: "colher de sopa" },

    // --- FRUTAS DIVERSAS E EXÓTICAS ---
    { nome: "Carambola, crua", kcal: 31, carbo: 6.7, ac_tot: 4, ac_adc: 0, prot: 1, gtot: 0.3, gsat: 0, gtrans: 0, fibras: 2.8, sodio: 2, porcao: 100, medida: "unidade" },
    { nome: "Cereja, fresca", kcal: 63, carbo: 16, ac_tot: 12.8, ac_adc: 0, prot: 1, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 2.1, sodio: 0, porcao: 100, medida: "xícara" },
    { nome: "Framboesa, crua", kcal: 52, carbo: 11.9, ac_tot: 4.4, ac_adc: 0, prot: 1.2, gtot: 0.6, gsat: 0, gtrans: 0, fibras: 6.5, sodio: 1, porcao: 100, medida: "xícara" },
    { nome: "Graviola, crua", kcal: 66, carbo: 16.8, ac_tot: 13.5, ac_adc: 0, prot: 1, gtot: 0.3, gsat: 0.1, gtrans: 0, fibras: 3.3, sodio: 14, porcao: 100, medida: "pedaço" },
    { nome: "Romã, crua", kcal: 83, carbo: 18.7, ac_tot: 13.7, ac_adc: 0, prot: 1.6, gtot: 1.1, gsat: 0.1, gtrans: 0, fibras: 4, sodio: 3, porcao: 100, medida: "unidade" },
    { nome: "Tamarindo, cru", kcal: 239, carbo: 62.5, ac_tot: 38, ac_adc: 0, prot: 2.8, gtot: 0.6, gsat: 0.2, gtrans: 0, fibras: 5.1, sodio: 28, porcao: 20, medida: "colher de sopa" },
    { nome: "Umbu, cru", kcal: 37, carbo: 9.4, ac_tot: 6, ac_adc: 0, prot: 0.8, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2, sodio: 0, porcao: 100, medida: "unidade" },
    { nome: "Pitanga, crua", kcal: 33, carbo: 7.5, ac_tot: 5, ac_adc: 0, prot: 0.8, gtot: 0.4, gsat: 0, gtrans: 0, fibras: 1.5, sodio: 3, porcao: 100, medida: "xícara" },
    { nome: "Seriguela, crua", kcal: 76, carbo: 18.9, ac_tot: 15, ac_adc: 0, prot: 1.4, gtot: 0.4, gsat: 0, gtrans: 0, fibras: 3.9, sodio: 2, porcao: 100, medida: "unidade" }
// (A VÍRGULA ACIMA LIGA ESTE LOTE AO ANTERIOR)
    ,
    // --- FRUTOS DO MAR E PESCADOS (PARTE 3) ---
    { nome: "Caranguejo, cozido", kcal: 83, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 18.5, gtot: 0.5, gsat: 0.1, gtrans: 0, fibras: 0, sodio: 290, porcao: 100, medida: "porção" },
    { nome: "Lula, crua", kcal: 78, carbo: 1.5, ac_tot: 0, ac_adc: 0, prot: 15.6, gtot: 1.2, gsat: 0.3, gtrans: 0, fibras: 0, sodio: 44, porcao: 100, medida: "porção" },
    { nome: "Ostra, crua", kcal: 81, carbo: 3.9, ac_tot: 0, ac_adc: 0, prot: 9.4, gtot: 3.1, gsat: 1.1, gtrans: 0, fibras: 0, sodio: 180, porcao: 100, medida: "unidade" },
    { nome: "Polvo, cru", kcal: 69, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 14.9, gtot: 0.8, gsat: 0.2, gtrans: 0, fibras: 0, sodio: 160, porcao: 100, medida: "porção" },
    { nome: "Pintado, filé, cru", kcal: 90, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 18.6, gtot: 1.2, gsat: 0.4, gtrans: 0, fibras: 0, sodio: 65, porcao: 100, medida: "filé" },
    
    // --- BEBIDAS ALCOÓLICAS E SUCOS (PARTE 3) ---
    { nome: "Aguardente (Cachaça)", kcal: 231, carbo: 0, ac_tot: 0, ac_adc: 0, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 1, porcao: 50, medida: "dose" },
    { nome: "Vinho, branco", kcal: 82, carbo: 2.6, ac_tot: 1, ac_adc: 0, prot: 0.1, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 5, porcao: 150, medida: "taça" },
    { nome: "Suco de caju, concentrado", kcal: 45, carbo: 10.4, ac_tot: 8, ac_adc: 0, prot: 0.5, gtot: 0.2, gsat: 0, gtrans: 0, fibras: 0.5, sodio: 2, porcao: 50, medida: "colher de sopa" },
    { nome: "Suco de maçã, industrializado", kcal: 47, carbo: 11.5, ac_tot: 11, ac_adc: 8, prot: 0.1, gtot: 0, gsat: 0, gtrans: 0, fibras: 0.2, sodio: 4, porcao: 200, medida: "copo" },
    { nome: "Isotônico, sabor limão", kcal: 24, carbo: 6, ac_tot: 6, ac_adc: 6, prot: 0, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 45, porcao: 200, medida: "copo" },

    // --- DOCES E SOBREMESAS (PARTE 2) ---
    { nome: "Doce de abóbora, em pasta", kcal: 260, carbo: 65, ac_tot: 60, ac_adc: 55, prot: 1, gtot: 0.1, gsat: 0, gtrans: 0, fibras: 2.5, sodio: 5, porcao: 40, medida: "colher de sopa" },
    { nome: "Maria-mole", kcal: 320, carbo: 78, ac_tot: 75, ac_adc: 75, prot: 4, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 35, porcao: 30, medida: "unidade" },
    { nome: "Suspiro", kcal: 380, carbo: 92, ac_tot: 90, ac_adc: 90, prot: 2, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 40, porcao: 30, medida: "unidade" },
    { nome: "Gelatina, mocotó", kcal: 110, carbo: 25, ac_tot: 20, ac_adc: 20, prot: 2.5, gtot: 0, gsat: 0, gtrans: 0, fibras: 0, sodio: 15, porcao: 120, medida: "taça" },
    { nome: "Amendoim, pé-de-moleque", kcal: 500, carbo: 55, ac_tot: 45, ac_adc: 45, prot: 12, gtot: 26, gsat: 3.5, gtrans: 0, fibras: 3.5, sodio: 20, porcao: 30, medida: "unidade" },

    // --- PRATOS PRONTOS E SALGADOS (PARTE 2) ---
    { nome: "Esfiha de carne, assada", kcal: 259, carbo: 33, ac_tot: 2, ac_adc: 0, prot: 10, gtot: 9, gsat: 2.5, gtrans: 0, fibras: 2.1, sodio: 450, porcao: 100, medida: "unidade" },
    { nome: "Quibe, frito", kcal: 295, carbo: 22, ac_tot: 1, ac_adc: 0, prot: 12, gtot: 18, gsat: 5.5, gtrans: 0, fibras: 2.5, sodio: 520, porcao: 100, medida: "unidade" },
    { nome: "Lasanha, massa com carne e queijo", kcal: 185, carbo: 15, ac_tot: 2, ac_adc: 0, prot: 9, gtot: 10, gsat: 4.5, gtrans: 0, fibras: 1.2, sodio: 400, porcao: 200, medida: "fatia" },
    { nome: "Estrogonofe de frango", kcal: 150, carbo: 4, ac_tot: 1, ac_adc: 0, prot: 11, gtot: 10, gsat: 4.5, gtrans: 0, fibras: 0.5, sodio: 350, porcao: 150, medida: "concha" },
    { nome: "Bife à milanesa (Carne bovina)", kcal: 280, carbo: 12, ac_tot: 0.5, ac_adc: 0, prot: 20, gtot: 16, gsat: 4.5, gtrans: 0.5, fibras: 0.8, sodio: 480, porcao: 100, medida: "bife" },
    { nome: "Cachorro-quente, com pão e salsicha", kcal: 260, carbo: 25, ac_tot: 3, ac_adc: 2, prot: 10, gtot: 13, gsat: 4.5, gtrans: 0, fibras: 1.5, sodio: 750, porcao: 150, medida: "unidade" },
    { nome: "Hambúrguer, carne bovina, grelhado", kcal: 258, carbo: 1, ac_tot: 0, ac_adc: 0, prot: 24, gtot: 17, gsat: 7.5, gtrans: 0, fibras: 0, sodio: 650, porcao: 100, medida: "unidade" },
    { nome: "Macarrão, com molho de tomate e carne (Bolonhesa)", kcal: 140, carbo: 18, ac_tot: 2, ac_adc: 0, prot: 7, gtot: 4.5, gsat: 1.5, gtrans: 0, fibras: 1.5, sodio: 320, porcao: 150, medida: "prato raso" }
];