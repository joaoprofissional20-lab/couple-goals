(() => {
  'use strict';

  // ---------- Configuração ----------
  const ESPACOS = ['João', 'Daniela'];
  const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  const REFEICOES = ['Pequeno-almoço', 'Almoço', 'Lanche', 'Jantar'];
  const TIPOS_RECEITA = ['Pequeno-almoço', 'Almoço', 'Lanche', 'Jantar', 'Snack'];
  const EQUIPS = ['Bimby', 'Airfryer', 'Fogão', 'Sem equipamento'];
  // Receitas escritas de raiz. Macros por porção: valores aproximados, confirmar com os alimentos reais.
  const RECEITAS = [
    { id: 'panquecas-aveia', nome: 'Panquecas de aveia e banana', tipo: 'Pequeno-almoço', tempo: 15, equip: ['Bimby', 'Fogão'],
      ingredientes: ['50 g de aveia', '1 banana madura', '1 ovo', '100 ml de bebida de aveia ou leite magro', 'Canela q.b.'],
      passos: ['Bimby: tritura a aveia, a banana, o ovo e o leite, 20 segundos, velocidade 6.', 'Deixa repousar 5 minutos.', 'Cozinha colheres da massa numa frigideira antiaderente, 1 a 2 minutos de cada lado.'],
      porcao: { peso: 180, kcal: 320, p: 16, h: 48, gord: 8 } },
    { id: 'iogurte-frutos', nome: 'Iogurte grego com frutos vermelhos e granola', tipo: 'Pequeno-almoço', tempo: 5, equip: ['Sem equipamento'],
      ingredientes: ['200 g de iogurte grego 0%', '100 g de frutos vermelhos', '30 g de granola sem açúcar'],
      passos: ['Coloca o iogurte numa taça.', 'Junta os frutos e a granola por cima.'],
      porcao: { peso: 280, kcal: 290, p: 20, h: 32, gord: 9 } },
    { id: 'omelete-claras', nome: 'Omelete de claras com espinafres', tipo: 'Pequeno-almoço', tempo: 10, equip: ['Fogão'],
      ingredientes: ['4 claras', '1 ovo inteiro', '60 g de espinafres', 'Sal e pimenta q.b.'],
      passos: ['Refoga os espinafres 2 minutos.', 'Bate as claras e o ovo com sal e pimenta e junta à frigideira.', 'Cozinha em lume brando até firmar.'],
      porcao: { peso: 200, kcal: 190, p: 24, h: 4, gord: 8 } },
    { id: 'overnight-chia', nome: 'Overnight oats com chia', tipo: 'Pequeno-almoço', tempo: 5, equip: ['Sem equipamento'],
      ingredientes: ['40 g de aveia', '1 colher de sopa de chia', '150 ml de bebida vegetal', '1/2 banana'],
      passos: ['Mistura tudo num frasco.', 'Deixa repousar pelo menos 4 horas no frigorífico.'],
      porcao: { peso: 250, kcal: 340, p: 14, h: 50, gord: 10 } },

    { id: 'frango-arroz-brocolos', nome: 'Frango grelhado com arroz integral e brócolos', tipo: 'Almoço', tempo: 30, equip: ['Fogão', 'Airfryer'],
      ingredientes: ['150 g de peito de frango', '80 g de arroz integral cozido', '150 g de brócolos', 'Azeite, limão e ervas q.b.'],
      passos: ['Tempera o frango com limão, azeite e ervas.', 'Grelha 6 a 7 minutos de cada lado. Airfryer: 180 °C durante 14 minutos, a meio vira o frango.', 'Cozinha os brócolos a vapor 5 minutos e serve com o arroz.'],
      porcao: { peso: 350, kcal: 520, p: 42, h: 55, gord: 12 } },
    { id: 'salmao-forno', nome: 'Salmão no forno com batata e legumes', tipo: 'Almoço', tempo: 35, equip: ['Fogão', 'Airfryer'],
      ingredientes: ['130 g de salmão', '150 g de batata', '100 g de courgete e pimento', 'Azeite, alho e ervas q.b.'],
      passos: ['Corta a batata e os legumes e tempera com azeite e ervas.', 'Forno a 200 °C: 25 minutos com os legumes. Junta o salmão nos últimos 12 minutos.', 'Airfryer: 190 °C durante 15 minutos com a batata, depois junta o salmão e os legumes mais 10 minutos.'],
      porcao: { peso: 380, kcal: 560, p: 38, h: 40, gord: 24 } },
    { id: 'salada-atum-feijao', nome: 'Salada de atum com feijão e tomate', tipo: 'Almoço', tempo: 10, equip: ['Sem equipamento'],
      ingredientes: ['1 lata de atum em água, escorrido', '100 g de feijão cozido', '2 tomates', 'Cebola roxa, azeite e vinagre q.b.'],
      passos: ['Escorre o feijão e o atum.', 'Corta o tomate e a cebola e junta tudo.', 'Tempera com azeite e vinagre.'],
      porcao: { peso: 320, kcal: 390, p: 32, h: 30, gord: 14 } },
    { id: 'caril-grao', nome: 'Caril de grão com legumes', tipo: 'Almoço', tempo: 40, equip: ['Bimby'],
      ingredientes: ['150 g de grão cozido', '1 cebola', '1 cenoura', '100 g de abóbora', '200 ml de leite de coco light', 'Caril em pó e alho q.b.'],
      passos: ['Bimby: refoga a cebola e o alho 3 minutos, 100 °C, velocidade 1.', 'Junta os legumes cortados e o caril, 10 minutos, 100 °C, velocidade 1.', 'Acrescenta o grão e o leite de coco, 10 minutos, 100 °C, velocidade 1. Serve com arroz integral, se quiseres.'],
      porcao: { peso: 400, kcal: 430, p: 18, h: 62, gord: 11 } },

    { id: 'maca-amendoim', nome: 'Maçã com manteiga de amendoim', tipo: 'Lanche', tempo: 3, equip: ['Sem equipamento'],
      ingredientes: ['1 maçã média', '1 colher de sopa de manteiga de amendoim natural'],
      passos: ['Corta a maçã em fatias.', 'Serve com a manteiga de amendoim para barrar.'],
      porcao: { peso: 170, kcal: 230, p: 6, h: 28, gord: 11 } },
    { id: 'sandes-queijo', nome: 'Sandes de pão integral com queijo fresco e tomate', tipo: 'Lanche', tempo: 5, equip: ['Sem equipamento'],
      ingredientes: ['2 fatias de pão integral', '60 g de queijo fresco magro', '1 tomate', 'Orégãos q.b.'],
      passos: ['Barra o queijo no pão.', 'Junta o tomate em rodelas e os orégãos.'],
      porcao: { peso: 150, kcal: 260, p: 14, h: 30, gord: 8 } },
    { id: 'smoothie-cacau', nome: 'Smoothie de banana e cacau', tipo: 'Lanche', tempo: 5, equip: ['Bimby'],
      ingredientes: ['1 banana', '200 ml de bebida de aveia', '1 colher de chá de cacau em pó', 'Gelo q.b.'],
      passos: ['Bimby: junta tudo e tritura 30 segundos, velocidade 8.', 'Serve de imediato.'],
      porcao: { peso: 350, kcal: 240, p: 6, h: 40, gord: 4 } },
    { id: 'queijo-pepino', nome: 'Queijo fresco com pepino e hortelã', tipo: 'Lanche', tempo: 5, equip: ['Sem equipamento'],
      ingredientes: ['150 g de queijo fresco magro', '1/2 pepino', 'Hortelã e pimenta q.b.'],
      passos: ['Corta o pepino em tiras finas.', 'Mistura com o queijo e a hortelã picada.'],
      porcao: { peso: 200, kcal: 170, p: 18, h: 6, gord: 8 } },

    { id: 'sopa-legumes', nome: 'Sopa de legumes', tipo: 'Jantar', tempo: 30, equip: ['Bimby'],
      ingredientes: ['1 cenoura', '1 courgete', '1 batata', '1 cebola', '500 ml de água', 'Sal e ervas q.b.'],
      passos: ['Bimby: cebola 3 minutos, 100 °C, velocidade 4.', 'Junta os legumes cortados e a água, 20 minutos, 100 °C, velocidade 1.', 'Tritura 20 segundos, velocidade 6, e ajusta o sal.'],
      porcao: { peso: 400, kcal: 180, p: 8, h: 28, gord: 4 } },
    { id: 'tilapia-forno', nome: 'Tilápia no forno com legumes', tipo: 'Jantar', tempo: 30, equip: ['Fogão', 'Airfryer'],
      ingredientes: ['150 g de tilápia', '150 g de legumes variados', 'Limão, alho e ervas q.b.', '1 colher de chá de azeite'],
      passos: ['Tempera o peixe com limão, alho e ervas.', 'Forno a 200 °C: 20 minutos com os legumes.', 'Airfryer: 180 °C durante 12 minutos.'],
      porcao: { peso: 380, kcal: 380, p: 36, h: 30, gord: 12 } },
    { id: 'frango-airfryer', nome: 'Frango em tiras na airfryer com legumes', tipo: 'Jantar', tempo: 25, equip: ['Airfryer'],
      ingredientes: ['150 g de peito de frango em tiras', '150 g de pimentos e cebola', 'Paprica, alho em pó e azeite q.b.'],
      passos: ['Tempera o frango e os legumes com as especiarias e uma colher de chá de azeite.', 'Airfryer: 200 °C durante 15 minutos, agita o cesto a meio.'],
      porcao: { peso: 350, kcal: 420, p: 40, h: 22, gord: 16 } },
    { id: 'omelete-cogumelos', nome: 'Omelete de cogumelos com salada', tipo: 'Jantar', tempo: 15, equip: ['Fogão'],
      ingredientes: ['2 ovos', '80 g de cogumelos', 'Salada de alface e tomate', 'Azeite e sal q.b.'],
      passos: ['Salteia os cogumelos 4 minutos em azeite.', 'Bate os ovos com sal e junta à frigideira com os cogumelos.', 'Serve com a salada.'],
      porcao: { peso: 300, kcal: 330, p: 22, h: 8, gord: 22 } },

    { id: 'chips-grao', nome: 'Chips de grão-de-bico', tipo: 'Snack', tempo: 25, equip: ['Airfryer'],
      ingredientes: ['100 g de grão cozido', '1 colher de chá de azeite', 'Paprica e sal q.b.'],
      passos: ['Seca bem o grão com papel de cozinha.', 'Tempera com azeite, paprica e sal.', 'Airfryer: 200 °C durante 15 minutos, agita a meio.'],
      porcao: { peso: 60, kcal: 230, p: 9, h: 30, gord: 7 } },
    { id: 'bolachas-aveia', nome: 'Bolachas de aveia e banana', tipo: 'Snack', tempo: 20, equip: ['Airfryer'],
      ingredientes: ['1 banana madura', '60 g de aveia', '1 colher de sopa de pasta de amendoim'],
      passos: ['Amassa a banana e junta a aveia e a pasta de amendoim.', 'Molda 4 bolachas pequenas.', 'Airfryer: 160 °C durante 10 minutos.'],
      porcao: { peso: 60, kcal: 180, p: 4, h: 28, gord: 6 } },
    { id: 'pipocas-caseiras', nome: 'Pipocas de milho caseiras', tipo: 'Snack', tempo: 10, equip: ['Fogão'],
      ingredientes: ['30 g de milho para pipocas', '1 colher de chá de azeite', 'Sal q.b.'],
      passos: ['Aquece uma panela tapada com o azeite e o milho.', 'Abana a panela até parar de estalar e tempera com sal.'],
      porcao: { peso: 30, kcal: 110, p: 3, h: 22, gord: 1.5 } },
    { id: 'bolas-tamara', nome: 'Bolas de tâmara e amendoim', tipo: 'Snack', tempo: 10, equip: ['Bimby'],
      ingredientes: ['6 tâmaras sem caroço', '30 g de amendoins', '20 g de aveia', '1 colher de chá de cacau'],
      passos: ['Bimby: tritura tudo 20 segundos, velocidade 6.', 'Molda 2 bolas com as mãos húmidas e guarda no frigorífico.'],
      porcao: { peso: 60, kcal: 250, p: 6, h: 32, gord: 11 } }
  ];

  // Receitas adaptadas do e-book de Rui Pinheiro (uso no acompanhamento). Ingredientes e passos reescritos; macros estimados.
  const RECEITAS_EBOOK = [
    { id: 'eb-peito-estufado', nome: 'Peito de frango estufado com arroz', tipo: 'Almoço', tempo: 35, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 5',
      ingredientes: ['Peito de frango em cubos', 'Polpa de tomate', 'Cebola e alho', 'Cenoura (opcional)', 'Especiarias e sal q.b.', 'Arroz cozido'],
      passos: ['Doura o frango aos cubos num pouco de spray de azeite.', 'Junta cebola, alho, polpa de tomate e água até cobrir, com cenoura se quiseres.', 'Deixa estufar 20 a 30 minutos e serve com arroz.'],
      porcao: { peso: 350, kcal: 470, p: 40, h: 50, gord: 9 } },
    { id: 'eb-frango-salteado', nome: 'Frango salteado com legumes e arroz', tipo: 'Almoço', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 6',
      ingredientes: ['Peito de frango em tiras', 'Legumes à escolha (cenoura, pimentos, cogumelos, brócolos)', 'Cebola e alho', 'Especiarias e sal q.b.', 'Mostarda (opcional)', 'Arroz cozido'],
      passos: ['Grelha as tiras de frango com um pouco de spray, ou usa frango já grelhado.', 'Salteia os legumes com cebola e alho.', 'Junta o frango e tempera; se quiseres, acrescenta um pouco de mostarda. Serve com arroz.'],
      porcao: { peso: 380, kcal: 460, p: 40, h: 48, gord: 9 } },
    { id: 'eb-massa-natas-frango', nome: 'Massa com natas de soja e frango', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 7',
      ingredientes: ['Peito de frango em cubos ou tiras', 'Cebola e alho', 'Natas de soja light', 'Especiarias e sal q.b.', 'Massa (quantidade do plano)'],
      passos: ['Cozinha a massa e reserva um pouco da água.', 'Grelha o frango e refoga cebola e alho.', 'Junta as natas de soja, o frango e a massa, ajustando com a água da cozedura.'],
      porcao: { peso: 380, kcal: 520, p: 40, h: 55, gord: 12 } },
    { id: 'eb-massa-frango-tomate', nome: 'Massa de frango com molho de tomate', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 8',
      ingredientes: ['Peito de frango em cubos ou tiras', 'Cebola e alho', 'Polpa de tomate', 'Cenoura ralada (opcional)', 'Especiarias e sal q.b.', 'Massa'],
      passos: ['Cozinha a massa e reserva um copo da água.', 'Grelha o frango e refoga cebola e alho.', 'Junta a polpa de tomate e os legumes, depois a massa, com um pouco de água se for preciso.'],
      porcao: { peso: 380, kcal: 500, p: 40, h: 58, gord: 8 } },
    { id: 'eb-noodles-frango', nome: 'Noodles salteados com frango', tipo: 'Jantar', tempo: 20, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 9',
      ingredientes: ['Peito de frango em tiras finas', 'Noodles (mesma quantidade da massa do plano)', 'Legumes a gosto (cenoura, pimentos, cogumelos, cebola, alho)', 'Molho de soja', 'Gengibre e especiarias', 'Maizena (opcional)'],
      passos: ['Cozinha os noodles em água.', 'Grelha o frango e salteia os legumes com cebola, alho e gengibre.', 'Junta o molho de soja, os noodles e o frango. Engrossa com um pouco de maizena dissolvida, se quiseres.'],
      porcao: { peso: 380, kcal: 470, p: 36, h: 55, gord: 10 } },
    { id: 'eb-frango-recheado-mozarela', nome: 'Peito de frango recheado com mozarela', tipo: 'Jantar', tempo: 30, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 10',
      ingredientes: ['Peito de frango', '60 g de mozarela light', '1 tomate', 'Limão, tomilho, sal e pimenta', 'Cebola', 'Arroz ou batata assada'],
      passos: ['Faz três cortes no peito e recheia com mozarela e rodelas de tomate.', 'Tempera, põe uma cama de cebola e um fio de azeite por baixo.', 'Leva ao forno ou à airfryer até cozinhar e serve com arroz ou batata.'],
      porcao: { peso: 350, kcal: 430, p: 45, h: 20, gord: 16 } },
    { id: 'eb-frango-assado-batata', nome: 'Frango assado com arroz e batata assada', tipo: 'Almoço', tempo: 50, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 11',
      ingredientes: ['Peito ou perna de frango (retirar a pele antes de comer)', 'Alho em pó, gengibre, paprica doce, ervas e sal grosso', 'Batatas para assar (pesadas cruas)', 'Cebola e alho', 'Limão (opcional)', 'Arroz (metade da quantidade do plano)'],
      passos: ['Tempera o frango e as batatas e forra o tabuleiro com cebola e alho.', 'Leva ao forno ou à airfryer até ficar bem cozinhado.', 'Serve com metade do arroz e metade da batata do plano.'],
      porcao: { peso: 400, kcal: 520, p: 45, h: 40, gord: 14 } },
    { id: 'eb-bifinhos-champignon', nome: 'Bifinhos de frango à champignon', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 12',
      ingredientes: ['Bifinhos de frango', 'Cogumelos', 'Natas de soja light (50 a 60 ml)', 'Molho inglês (opcional)', 'Cebola e alho', 'Arroz ou batata frita no forno ou na airfryer'],
      passos: ['Tempera e grelha os bifinhos e reserva.', 'Refoga cebola, alho e cogumelos; junta um pouco de molho inglês.', 'Adiciona as natas no fim, junta os bifinhos e serve com arroz ou batata.'],
      porcao: { peso: 360, kcal: 430, p: 40, h: 30, gord: 13 } },
    { id: 'eb-bifinhos-legumes-arroz', nome: 'Bifinhos de frango com legumes e arroz', tipo: 'Almoço', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 13',
      ingredientes: ['Bifinhos de frango', 'Pimentos, cogumelos, cebola e outros legumes', 'Polpa de tomate ou tomate triturado', 'Especiarias q.b.', 'Arroz cozido'],
      passos: ['Tempera e grelha os bifinhos.', 'Refoga os legumes com cebola e alho, junta um pouco de polpa de tomate e tapa até cozinharem.', 'Serve o arroz com os bifinhos e os legumes por cima.'],
      porcao: { peso: 380, kcal: 460, p: 40, h: 50, gord: 8 } },
    { id: 'eb-caril-frango', nome: 'Caril de frango com arroz', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 14',
      ingredientes: ['Peito de frango em cubos', 'Leite de coco light (50 a 60 ml)', 'Pasta de tomate', 'Caril, gengibre, pimenta e sal', 'Cebola e alho', 'Legumes opcionais (cenoura, aipo)', 'Maizena (opcional)', 'Arroz'],
      passos: ['Grelha o frango e reserva.', 'Refoga cebola e alho, junta caril e pasta de tomate e depois o leite de coco.', 'Junta o frango, engrossa com um pouco de maizena se quiseres e serve com arroz.'],
      porcao: { peso: 380, kcal: 480, p: 40, h: 45, gord: 12 } },
    { id: 'eb-arroz-tomate-feijao-frango', nome: 'Arroz de tomate e feijão com bifes de frango', tipo: 'Almoço', tempo: 35, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 15',
      ingredientes: ['Bifinhos de frango', 'Arroz (mais 20 g que o plano, por ser malandro)', 'Tomate fresco em pedaços', 'Feijão encarnado cozido', 'Louro, manjericão, polpa de tomate', 'Cebola e alho', 'Especiarias q.b.'],
      passos: ['Grelha os bifinhos e reserva.', 'Refoga cebola, alho e louro, depois junta o tomate, a polpa e o manjericão e deixa apurar.', 'Junta o arroz, água e sal (cerca de 1 de arroz para 3 de água), cozinha em lume brando e acrescenta o feijão no fim. Serve com o frango.'],
      porcao: { peso: 420, kcal: 520, p: 40, h: 65, gord: 8 } },
    { id: 'eb-carbonara-frango', nome: 'Carbonara de frango', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 16',
      ingredientes: ['Peito de frango em tiras (menos 50 g do plano)', 'Cebola e alho', 'Bacon magro ou fiambre (15 g)', 'Cogumelos', '1 ovo', 'Natas de soja light (20 ml, opcional)', 'Parmesão ralado (5 g)', 'Massa'],
      passos: ['Grelha o frango e o bacon até ficar crocante.', 'Cozinha a massa e reserva um pouco da água.', 'Fora do lume, junta o ovo batido com parmesão e natas; depois massa, frango e bacon, com água da massa até ficar cremoso.'],
      porcao: { peso: 380, kcal: 520, p: 40, h: 50, gord: 14 } },
    { id: 'eb-arroz-frito-frango', nome: 'Arroz frito com frango (usar restos)', tipo: 'Almoço', tempo: 15, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 17',
      ingredientes: ['Frango grelhado de véspera (menos 40 g do plano)', 'Arroz cozido de véspera', 'Legumes picados (cenoura, aipo, pimentos, cebolinha)', 'Cebola e alho', 'Molho de soja', '1 ovo'],
      passos: ['Refoga cebola e alho e junta os legumes picados.', 'Adiciona o frango e o arroz e tempera com molho de soja.', 'Empurra para o lado, deita o ovo e mexe tudo no fim.'],
      porcao: { peso: 350, kcal: 470, p: 35, h: 50, gord: 12 } },
    { id: 'eb-bolonhesa', nome: 'Bolonhesa', tipo: 'Jantar', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 18',
      ingredientes: ['Carne de vaca magra picada (menos de 10 g de gordura por 100 g)', 'Massa', 'Polpa de tomate (50 a 60 g)', 'Cebola e alho', 'Especiarias (pimentão doce, sal, pimenta)', 'Mozarela light (10 g)'],
      passos: ['Cozinha a massa e reserva um copo da água.', 'Refoga cebola e alho, depois a carne com as especiarias até dourar.', 'Junta a polpa de tomate e um pouco de água da massa; serve com a massa e um pouco de mozarela ralada.'],
      porcao: { peso: 380, kcal: 520, p: 42, h: 55, gord: 12 } },
    { id: 'eb-bife-batata-arroz', nome: 'Bife com batata frita e arroz', tipo: 'Almoço', tempo: 25, equip: ['Airfryer'], fonte: 'E-book Rui Pinheiro, pág. 19',
      ingredientes: ['Corte de bife magro', 'Batata cortada aos palitos (pesada crua)', 'Arroz (metade da quantidade, se preferires)', 'Sal, pimenta e alho', 'Spray de azeite'],
      passos: ['Grelha o bife com sal, pimenta e alho.', 'Pesa as batatas cruas, unta com spray e leva ao forno ou à airfryer.', 'Serve com o bife e o arroz.'],
      porcao: { peso: 380, kcal: 520, p: 42, h: 45, gord: 14 } },
    { id: 'eb-chilli-vaca', nome: 'Chilli de vaca', tipo: 'Jantar', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 20',
      ingredientes: ['Carne de vaca magra picada', 'Feijão encarnado ou preto cozido', 'Polpa de tomate (50 a 60 g)', 'Cebola e alho', 'Especiarias (sal, pimenta, pimentão doce, louro)', 'Arroz'],
      passos: ['Refoga cebola e alho e depois a carne com as especiarias.', 'Junta a polpa de tomate e deixa apurar.', 'Acrescenta o feijão nos últimos dois minutos e serve com arroz.'],
      porcao: { peso: 400, kcal: 530, p: 40, h: 55, gord: 14 } },
    { id: 'eb-loaded-fries', nome: 'Loaded fries com carne picada', tipo: 'Jantar', tempo: 30, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 21',
      ingredientes: ['Carne de vaca magra picada', 'Batata aos palitos (pesada crua)', 'Polpa ou tomate triturado', 'Queijo light (10 g)', 'Cebola, alho e especiarias'],
      passos: ['Refoga cebola e alho e depois a carne com as especiarias.', 'Junta o tomate triturado e deixa apurar.', 'Cozina as batatas na airfryer ou no forno, põe a carne por cima e termina com o queijo.'],
      porcao: { peso: 380, kcal: 560, p: 38, h: 50, gord: 20 } },
    { id: 'eb-strogonoff-vaca', nome: 'Strogonoff de vaca com arroz', tipo: 'Almoço', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 22',
      ingredientes: ['Carne de vaca magra em tiras (estilo strogonoff)', 'Cogumelos', 'Natas de soja light (60 ml)', 'Mostarda, ketchup e molho inglês', 'Cebola (opcional)', 'Arroz'],
      passos: ['Grelha a carne até dourar e reserva.', 'Salteia os cogumelos com um pouco de manteiga magra ou spray.', 'Junta mostarda, ketchup, molho inglês e natas, depois a carne. Serve com arroz.'],
      porcao: { peso: 380, kcal: 500, p: 42, h: 45, gord: 12 } },
    { id: 'eb-carne-estufada', nome: 'Carne estufada com arroz', tipo: 'Almoço', tempo: 60, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 23',
      ingredientes: ['Carne de vaca magra em cubos', 'Batata (metade da quantidade do plano)', 'Cenoura', 'Cebola, alho e tomate picado', 'Louro, sal e pimenta', 'Arroz (metade da quantidade do plano)'],
      passos: ['Refoga cebola, alho, louro e tomate; junta a carne até dourar.', 'Junta polpa de tomate, água, cenoura e batata e deixa cozinhar em lume brando.', 'Serve com arroz e batata em metade das quantidades do plano.'],
      porcao: { peso: 400, kcal: 500, p: 40, h: 50, gord: 12 } },
    { id: 'eb-lombo-mostarda', nome: 'Lombo de porco com mostarda e arroz', tipo: 'Almoço', tempo: 20, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 24',
      ingredientes: ['Lombo de porco em fatias', 'Mostarda (até 10 g)', 'Sal e pimenta', 'Arroz'],
      passos: ['Tempera e grelha o lombo.', 'Serve com o arroz e um pouco de mostarda por cima do lombo.'],
      porcao: { peso: 350, kcal: 460, p: 42, h: 40, gord: 12 } },
    { id: 'eb-almondegas', nome: 'Almôndegas com massa ou arroz', tipo: 'Jantar', tempo: 35, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 25',
      ingredientes: ['Carne de vaca magra picada (ou almôndegas de talho com menos de 10 g de gordura)', 'Massa ou arroz', 'Polpa de tomate (60 g)', 'Tomate picado', 'Cebola e alho', 'Louro, sal, pimenta e ervas'],
      passos: ['Grelha as almôndegas até dourarem.', 'Refoga cebola e alho, junta tomate picado, polpa e água para fazer o molho.', 'Deixa as almôndegas cozinhar no molho em lume brando e serve com arroz ou massa.'],
      porcao: { peso: 380, kcal: 500, p: 40, h: 50, gord: 12 } },
    { id: 'eb-bacalhau-natas', nome: 'Bacalhau com natas', tipo: 'Jantar', tempo: 40, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 26',
      ingredientes: ['Bacalhau desfiado (cozido)', 'Batata em cubos', 'Natas de soja light (60 ml)', 'Cenoura desfiada', 'Cebola e alho', 'Noz-moscada, sal e pimenta', 'Mozarela light ralada (10 g)'],
      passos: ['Cozinha o bacalhau e frita a batata no forno ou na airfryer.', 'Refoga cebola, alho e cenoura, junta o bacalhau e tempera.', 'Mistura tudo com as natas, leva ao forno a gratinar com a mozarela.'],
      porcao: { peso: 400, kcal: 520, p: 35, h: 45, gord: 18 } },
    { id: 'eb-massada-camarao', nome: 'Massada de camarões', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 27',
      ingredientes: ['Miolo de camarão', 'Massa', 'Polpa de tomate (50 g)', 'Alho e cebola', 'Legumes a gosto', 'Especiarias q.b.'],
      passos: ['Cozinha a massa e reserva um pouco da água.', 'Refoga cebola, alho e polpa de tomate, depois os camarões até dourarem.', 'Junta a massa e um pouco de água da cozedura e serve.'],
      porcao: { peso: 380, kcal: 450, p: 32, h: 55, gord: 8 } },
    { id: 'eb-posta-salmao-batata', nome: 'Posta de salmão com batata', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 28',
      ingredientes: ['Posta ou lombo de salmão', 'Batata inglesa ou batata doce', 'Cenoura e brócolos', 'Sal e sumo de limão', 'Vinagre (para as batatas)'],
      passos: ['Tempera o salmão com sal e limão e grelha sem gordura.', 'Coze as batatas, a cenoura e os brócolos com sal.', 'Serve o salmão com a batata e os legumes, temperados com vinagre.'],
      porcao: { peso: 360, kcal: 480, p: 38, h: 40, gord: 16 } },
    { id: 'eb-lulas-estufadas', nome: 'Lulas estufadas com arroz', tipo: 'Almoço', tempo: 35, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 29',
      ingredientes: ['Lulas (cabeças ou pernas, limpas)', 'Cebola, alho e louro', 'Cenoura e pimento vermelho', 'Polpa de tomate (60 g)', 'Pimentão doce, sal e pimenta', 'Arroz'],
      passos: ['Refoga cebola, alho e louro, depois a polpa de tomate com água.', 'Junta as lulas, a cenoura e o pimento e deixa estufar até apurar.', 'Serve com arroz e um pouco do molho por cima.'],
      porcao: { peso: 380, kcal: 450, p: 35, h: 45, gord: 10 } },
    { id: 'eb-lulas-grelhadas', nome: 'Lulas grelhadas com batata cozida', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 30',
      ingredientes: ['Lulas (cabeças ou pernas, limpas)', 'Batata', 'Limão, sal e salsa picada', 'Cenoura e brócolos (opcional)', 'Alho', 'Vinagre'],
      passos: ['Coze a batata e os legumes.', 'Marina as lulas com limão, sal, pimenta e salsa entre 10 e 15 minutos.', 'Grelha as lulas com spray e serve com a batata e os legumes.'],
      porcao: { peso: 380, kcal: 400, p: 35, h: 35, gord: 9 } },
    { id: 'eb-bacalhau-bras-fit', nome: 'Bacalhau à brás fit', tipo: 'Jantar', tempo: 25, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 31',
      ingredientes: ['Bacalhau desfiado (cozido)', 'Batata ralada fina (quantidade do plano)', 'Cebola e alho', 'Cenoura ralada (opcional)', '1 ovo batido', 'Azeitonas e salsa para servir'],
      passos: ['Frita a batata ralada na airfryer ou no forno até ficar crocante.', 'Refoga cebola, alho e cenoura e junta o bacalhau até dourar.', 'Junta as batatas e o ovo batido, mexe até cozinhar. Serve com azeitonas e salsa.'],
      porcao: { peso: 340, kcal: 420, p: 32, h: 35, gord: 14 } },
    { id: 'eb-arroz-frito-camarao', nome: 'Arroz frito de camarão', tipo: 'Almoço', tempo: 15, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 32',
      ingredientes: ['Miolo de camarão (menos 40 g de peixe do plano)', 'Arroz cozido de véspera', 'Legumes picados (cenoura, aipo, pimentos, cebolinha)', 'Cebola e alho', 'Molho de soja', '1 ovo'],
      passos: ['Refoga cebola e alho e junta os legumes picados.', 'Junta os camarões e o arroz e tempera com molho de soja.', 'Empurra para o lado, deita o ovo, mexe tudo e serve.'],
      porcao: { peso: 350, kcal: 440, p: 30, h: 50, gord: 10 } },
    { id: 'eb-pescada-pimentos', nome: 'Pescada, tilápia ou red fish com pimentos e arroz', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 33',
      ingredientes: ['Peixe magro sem espinhas', 'Pimentos', 'Cebola e alho', 'Polpa de tomate', 'Louro, sal, pimenta, alho em pó, limão e salsa', 'Arroz'],
      passos: ['Refoga cebola, alho e pimentos com a polpa de tomate e os temperos.', 'Coloca o peixe em lume brando, tapado, e vira com cuidado até cozinhar.', 'Serve com arroz e um pouco do molho por cima.'],
      porcao: { peso: 380, kcal: 420, p: 38, h: 45, gord: 8 } },
    { id: 'eb-peixe-assado', nome: 'Peixe assado com batata e legumes', tipo: 'Almoço', tempo: 50, equip: ['Fogão', 'Airfryer'], fonte: 'E-book Rui Pinheiro, pág. 34',
      ingredientes: ['Peixe magro da lista do plano', 'Batatas para assar (pesadas cruas)', 'Cebola, alho e tomates', 'Limão', 'Legumes a gosto (cenoura, pimentos, courgete)', 'Especiarias e spray de azeite'],
      passos: ['Faz uma cama de cebola e alho, unta com spray e dispõe o peixe, as batatas e os legumes.', 'Tempera tudo, põe algumas rodelas de limão e leva ao forno até cozinhar.', 'Serve com a quantidade de peixe e de batata do plano.'],
      porcao: { peso: 420, kcal: 480, p: 40, h: 40, gord: 14 } },
    { id: 'eb-massa-atum', nome: 'Massa de atum', tipo: 'Jantar', tempo: 20, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 35',
      ingredientes: ['Atum (quantidade de peixe magro do plano)', 'Massa', 'Cebola e alho', 'Polpa de tomate (60 g)', 'Especiarias (pimentão doce, sal, pimenta)'],
      passos: ['Cozinha a massa e reserva um copo da água.', 'Refoga cebola e alho, junta o atum e a polpa de tomate até apurar.', 'Mistura com a massa e junta um pouco de água da cozedura se for preciso.'],
      porcao: { peso: 380, kcal: 460, p: 34, h: 55, gord: 8 } },
    { id: 'eb-caril-tofu', nome: 'Caril de tofu ou tempeh', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 36',
      ingredientes: ['Tofu ou tempeh', 'Cebola e alho', 'Leite de coco (60 ml)', 'Caril, gengibre, pimenta e sal', 'Legumes (cenoura, aipo, alho francês, brócolos) ou mistura chinesa', 'Arroz'],
      passos: ['Corta o tofu ou o tempeh e grelha até dourar; reserva.', 'Refoga cebola e alho, junta as especiarias e o leite de coco.', 'Junta os legumes e deixa estufar 10 minutos; no fim, o tofu para absorver o sabor. Serve com arroz.'],
      porcao: { peso: 380, kcal: 430, p: 20, h: 45, gord: 16 } },
    { id: 'eb-bolonhesa-soja', nome: 'Bolonhesa de soja', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 37',
      ingredientes: ['Soja granulada desidratada (quantidade do plano)', 'Massa', 'Cebola e alho', 'Polpa ou tomate triturado (60 g)', 'Especiarias (sal, pimenta, pimentão doce, alho)'],
      passos: ['Hidrata a soja com água durante 10 minutos e escorre bem.', 'Refoga cebola e alho, junta a soja com as especiarias e o tomate.', 'Cozinha a massa e serve com a bolonhesa por cima.'],
      porcao: { peso: 380, kcal: 440, p: 28, h: 58, gord: 8 } },
    { id: 'eb-arroz-feijao-tofu', nome: 'Arroz de feijão com tofu, tempeh ou seitã', tipo: 'Almoço', tempo: 30, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 38',
      ingredientes: ['Tofu, tempeh ou seitã', 'Arroz', 'Tomate fresco em pedaços', 'Feijão encarnado cozido', 'Louro, manjericão, cebola e alho', 'Polpa de tomate e especiarias'],
      passos: ['Tempera e doura o tofu, o tempeh ou o seitã.', 'Refoga cebola, alho e louro com tomate, polpa e manjericão; deixa apurar 5 minutos.', 'Junta o arroz, água e sal, cozinha em lume brando e acrescenta o feijão no fim.'],
      porcao: { peso: 400, kcal: 470, p: 22, h: 70, gord: 8 } },
    { id: 'eb-chilli-vegan', nome: 'Chilli vegan', tipo: 'Jantar', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 39',
      ingredientes: ['Soja granulada desidratada (quantidade do plano)', 'Feijão encarnado ou preto cozido', 'Legumes a gosto', 'Cebola e alho', 'Polpa de tomate', 'Arroz'],
      passos: ['Hidrata a soja com temperos e escorre o excesso de água.', 'Refoga cebola e alho, junta a soja e a polpa de tomate.', 'Acrescenta o feijão e os legumes, deixa apurar e serve com arroz.'],
      porcao: { peso: 380, kcal: 450, p: 28, h: 60, gord: 7 } },
    { id: 'eb-fried-rice-vegetais', nome: 'Arroz frito de vegetais', tipo: 'Almoço', tempo: 15, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 40',
      ingredientes: ['Arroz (de preferência de véspera)', 'Vegetais picados (cenoura, cebolinha, alho francês, feijão verde, ervilhas)', 'Cebola e alho', '2 ovos', 'Mistura chinesa (opcional)'],
      passos: ['Refoga cebola e alho picados e junta os vegetais.', 'Junta o arroz e salteia.', 'Empurra para o lado, deita os ovos e mexe tudo no fim.'],
      porcao: { peso: 350, kcal: 430, p: 14, h: 65, gord: 12 } },
    { id: 'eb-quiche-wrap', nome: 'Quiche com wrap', tipo: 'Lanche', tempo: 15, equip: ['Airfryer', 'Fogão'], fonte: 'E-book Rui Pinheiro, pág. 41',
      ingredientes: ['1 wrap de 40 g', '2 ovos', 'Cogumelos ou tomate', '15 g de mozarela light ralada', 'Sal, pimenta e especiarias'],
      passos: ['Coloca o wrap numa forma pequena.', 'Bate os ovos com sal, pimenta e especiarias e junta os legumes picados.', 'Deita por cima, polvilha com o queijo e leva à airfryer 10 minutos, ou tapa na frigideira até cozinhar.'],
      porcao: { peso: 160, kcal: 260, p: 18, h: 22, gord: 11 } },
    { id: 'eb-tosta-pate-atum', nome: 'Tosta de patê de atum', tipo: 'Lanche', tempo: 10, equip: ['Sem equipamento'], fonte: 'E-book Rui Pinheiro, pág. 42',
      ingredientes: ['1 lata de atum em água', '60 g de pão', '1 ovo cozido', '8 g de maionese magra ou 20 g de queijo de barrar light', 'Cebola picada, salsa e alho em pó', 'Alface e tomate (opcional)'],
      passos: ['Esmaga o atum com o ovo cozido, a maionese ou o queijo e a cebola.', 'Tempera com salsa e alho em pó.', 'Barra no pão, aquece na tosteira e junta alface e tomate se quiseres.'],
      porcao: { peso: 180, kcal: 320, p: 24, h: 28, gord: 12 } },
    { id: 'eb-pizza-calzone-wrap', nome: 'Pizza ou calzone de wrap', tipo: 'Lanche', tempo: 15, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 43',
      ingredientes: ['1 wrap de 60 g', 'Polpa de tomate', 'Especiarias (sal, pimenta, cebola e alho em pó, pimentão, orégãos)', '40 g de mozarela light ralada ou 2 fatias de queijo magro'],
      passos: ['Faz um molho com a polpa de tomate e as especiarias e espalha uniformemente no wrap.', 'Põe o queijo por cima; para calzone, põe só de um lado e fecha a meio.', 'Doura na frigideira com spray dos dois lados; se for pizza, leva ao forno 5 minutos com o queijo.'],
      porcao: { peso: 150, kcal: 340, p: 20, h: 40, gord: 10 } },
    { id: 'eb-big-mac-saudavel', nome: 'Big Mac saudável', tipo: 'Almoço', tempo: 25, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 44',
      ingredientes: ['Pão até 60 g (ou pão de hambúrguer pequeno)', '100 g de carne de vaca magra ou hambúrguer de bovino magro', 'Pickles', 'Alface e tomate (opcional)', '1/2 fatia de queijo magro', '8 g de ketchup, 6 g de mostarda e 6 g de maionese magra', 'Cebola picada'],
      passos: ['Grelha o hambúrguer com sal e pimenta, sem gordura.', 'Prepara o molho misturando ketchup, mostarda, maionese, o vinagre dos pickles e pickles picados.', 'Monta o pão com o molho, o hambúrguer com o queijo derretido, alface e tomate.'],
      porcao: { peso: 260, kcal: 470, p: 38, h: 40, gord: 16 } },
    { id: 'eb-prego-pao', nome: 'Prego no pão', tipo: 'Almoço', tempo: 15, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 45',
      ingredientes: ['Pão biju até 60 g', '80 g de bife de vaca magro ou bife de frango', 'Sal e pimenta', '1 fatia de queijo magro', '30 g de fiambre (opcional)', 'Mostarda (opcional, 6 a 8 g)'],
      passos: ['Tempera a carne e grelha com spray de azeite.', 'Põe no pão com o queijo e o fiambre.', 'Junta mostarda se quiseres.'],
      porcao: { peso: 200, kcal: 400, p: 38, h: 35, gord: 10 } },
    { id: 'eb-wrap-frango-atum', nome: 'Wrap de frango ou atum', tipo: 'Lanche', tempo: 10, equip: ['Fogão'], fonte: 'E-book Rui Pinheiro, pág. 46',
      ingredientes: ['Wrap de 60 g (de aveia, se possível)', '70 g de atum em água ou 70 g de peito de frango desfiado', 'Alface, cenoura ralada, cebola e tomate (opcional)', '8 g de maionese magra (opcional)'],
      passos: ['Aquece o wrap no micro-ondas ou na frigideira.', 'Recheia com o atum ou o frango e os legumes.', 'Se quiseres, leva à frigideira com spray até dourar dos dois lados.'],
      porcao: { peso: 200, kcal: 360, p: 30, h: 35, gord: 9 } },
    { id: 'eb-tortilha-individual', nome: 'Tortilha espanhola individual', tipo: 'Jantar', tempo: 20, equip: ['Fogão', 'Airfryer'], fonte: 'E-book Rui Pinheiro, pág. 47',
      ingredientes: ['2 ovos (com 60 g de claras, se quiseres)', 'Batata cozida ou frita aos cubos (quantidade do plano)', 'Cebola e alho', 'Vegetais a gosto (espinafres, cenoura, aipo)', 'Sal'],
      passos: ['Coze as batatas sem as desfazer, ou frita-as na airfryer.', 'Bate os ovos com sal e junta a batata, a cebola e os vegetais.', 'Doura numa frigideira antiaderente com spray, vira com a ajuda de um prato e serve.'],
      porcao: { peso: 260, kcal: 340, p: 22, h: 20, gord: 18 } }
  ];
  RECEITAS.push(...RECEITAS_EBOOK);

  // Divisão de treino: Empurrar / Pernas / Puxar / Muay Thai / Corpo inteiro / Corrida / Descanso.
  const ex = (nome, series, reps) => ({ nome, series: String(series), reps, carga: '' });
  const PLANO_PADRAO = {
    splits: ['Empurrar', 'Pernas', 'Puxar', 'Muay Thai', 'Corpo inteiro', 'Corrida', 'Descanso'],
    exercicios: [
      [ex('Supino com barra', 4, '6-8'), ex('Desenvolvimento de ombros com halteres', 3, '8-10'), ex('Supino inclinado com halteres', 3, '10-12'), ex('Elevações laterais', 3, '12-15'), ex('Extensão de tríceps na polia', 3, '10-12')],
      [ex('Agachamento com barra', 4, '6-8'), ex('Peso morto romeno', 3, '8-10'), ex('Afundos com halteres (por perna)', 3, '10'), ex('Extensão de pernas', 3, '12-15'), ex('Curl de isquiotibiais deitado', 3, '10-12'), ex('Elevação de gémeos', 4, '12-15')],
      [ex('Puxada na polia ou barra fixa', 4, '6-10'), ex('Remada curvada com barra', 4, '8'), ex('Remada unilateral com halter (por lado)', 3, '10'), ex('Face pull', 3, '12-15'), ex('Curl de bíceps com halteres', 3, '10-12')],
      [],
      [ex('Supino com halteres', 3, '10'), ex('Remada sentada na polia', 3, '10-12'), ex('Prensa de pernas', 3, '12'), ex('Puxada frontal', 3, '10-12'), ex('Prancha (segundos)', 3, '30-45')],
      [],
      []
    ]
  };
  const DESCRICOES_SPLIT = {
    'Muay Thai': 'Aula de Muay Thai. Sem pesos.',
    'Corrida': 'Corrida leve de 30 a 40 minutos, ou 6 × (1 min rápido + 1 min leve).',
    'Descanso': 'Dia de descanso e recuperação.'
  };
  // Valores aproximados por 100 g. Confirma sempre no rótulo.
  // Valores por 100 g (aproximados, de tabelas nutricionais padrão). "unidades" = peso em g de cada unidade habitual.
  const ALIMENTOS_BASE = [
    // Carne, peixe e ovos
    { id: 'frango', nome: 'Peito de frango grelhado', kcal: 165, p: 31, h: 0, g: 3.6, unidades: { un: 120 } },
    { id: 'coxa-frango', nome: 'Coxa de frango assada sem pele', kcal: 190, p: 24, h: 0, g: 10, unidades: { un: 150 } },
    { id: 'peru-fiambre', nome: 'Fiambre de peru', kcal: 104, p: 18, h: 2, g: 3, unidades: { fatia: 20 } },
    { id: 'vaca-magra', nome: 'Carne de vaca magra grelhada', kcal: 190, p: 27, h: 0, g: 9, unidades: {} },
    { id: 'bife-vaca', nome: 'Bife de vaca magro grelhado', kcal: 190, p: 27, h: 0, g: 9, unidades: {} },
    { id: 'lombo-porco', nome: 'Lombo de porco assado', kcal: 165, p: 25, h: 0, g: 7, unidades: {} },
    { id: 'bifes-porco', nome: 'Bifes de porco grelhados (lombo)', kcal: 165, p: 25, h: 0, g: 7, unidades: { un: 120 } },
    { id: 'costeleta-porco', nome: 'Costeleta de porco grelhada', kcal: 200, p: 26, h: 0, g: 10, unidades: { un: 150 } },
    { id: 'ovo', nome: 'Ovo inteiro cozido', kcal: 143, p: 12.6, h: 0.7, g: 9.5, unidades: { un: 60 } },
    { id: 'clara', nome: 'Clara de ovo', kcal: 52, p: 11, h: 0.7, g: 0.2, unidades: { un: 33 } },
    { id: 'salmao', nome: 'Salmão grelhado', kcal: 208, p: 20, h: 0, g: 13, unidades: {} },
    { id: 'pescada', nome: 'Pescada cozida', kcal: 90, p: 19, h: 0, g: 1, unidades: {} },
    { id: 'tilapia', nome: 'Tilápia grelhada', kcal: 96, p: 20, h: 0, g: 1.7, unidades: {} },
    { id: 'bacalhau', nome: 'Bacalhau cozido', kcal: 90, p: 20, h: 0, g: 1, unidades: {} },
    { id: 'robalo', nome: 'Robalo ou dourada grelhados', kcal: 120, p: 22, h: 0, g: 3, unidades: {} },
    { id: 'camarao', nome: 'Camarão cozido', kcal: 99, p: 24, h: 0.2, g: 0.3, unidades: {} },
    { id: 'lula', nome: 'Lula grelhada', kcal: 92, p: 16, h: 3, g: 1.4, unidades: {} },
    { id: 'atum', nome: 'Atum em água (escorrido)', kcal: 116, p: 26, h: 0, g: 1, unidades: { un: 120 } },
    { id: 'sardinha', nome: 'Sardinha em lata (escorrida)', kcal: 208, p: 25, h: 0, g: 11, unidades: { un: 25 } },
    // Vegetais e proteína vegetal
    { id: 'tofu', nome: 'Tofu firme', kcal: 144, p: 17, h: 3, g: 9, unidades: {} },
    { id: 'tempeh', nome: 'Tempeh', kcal: 192, p: 20, h: 8, g: 11, unidades: {} },
    { id: 'soja-granulada', nome: 'Soja granulada seca', kcal: 340, p: 50, h: 30, g: 1, unidades: {} },
    { id: 'feijao-encarnado', nome: 'Feijão encarnado cozido', kcal: 127, p: 8.7, h: 22.8, g: 0.5, unidades: { chavena: 170 } },
    { id: 'feijao-preto', nome: 'Feijão preto cozido', kcal: 132, p: 8.9, h: 23.7, g: 0.5, unidades: { chavena: 170 } },
    { id: 'grao', nome: 'Grão de bico cozido', kcal: 164, p: 8.9, h: 27.4, g: 2.6, unidades: { chavena: 160 } },
    { id: 'lentilhas', nome: 'Lentilhas cozidas', kcal: 116, p: 9, h: 20, g: 0.4, unidades: { chavena: 190 } },
    // Hidratos
    { id: 'arroz', nome: 'Arroz cozido', kcal: 130, p: 2.7, h: 28, g: 0.3, unidades: { chavena: 160 } },
    { id: 'arroz-integral', nome: 'Arroz integral cozido', kcal: 111, p: 2.6, h: 23, g: 0.9, unidades: { chavena: 160 } },
    { id: 'massa', nome: 'Massa cozida', kcal: 158, p: 5.8, h: 31, g: 0.9, unidades: { chavena: 140 } },
    { id: 'batata', nome: 'Batata cozida', kcal: 86, p: 1.7, h: 20, g: 0.1, unidades: { un: 150 } },
    { id: 'batata-doce', nome: 'Batata doce cozida', kcal: 90, p: 2, h: 21, g: 0.2, unidades: { un: 150 } },
    { id: 'pao-forma', nome: 'Pão de forma', kcal: 265, p: 9, h: 49, g: 3.2, unidades: { fatia: 30 } },
    { id: 'pao-integral', nome: 'Pão integral', kcal: 247, p: 13, h: 41, g: 3.4, unidades: { fatia: 30 } },
    { id: 'pao-carcaca', nome: 'Pão carcaça', kcal: 270, p: 9, h: 56, g: 1, unidades: { un: 60 } },
    { id: 'wrap', nome: 'Wrap de aveia', kcal: 330, p: 10, h: 55, g: 7, unidades: { un: 60 } },
    { id: 'aveia', nome: 'Aveia em flocos', kcal: 389, p: 16.9, h: 66, g: 6.9, unidades: { chavena: 80, colher_sopa: 10 } },
    { id: 'cereais', nome: 'Cereais integrais sem açúcar', kcal: 360, p: 7, h: 80, g: 1, unidades: { chavena: 30 } },
    { id: 'barra-cereais', nome: 'Barra de cereais', kcal: 400, p: 6, h: 65, g: 13, unidades: { un: 25 } },
    { id: 'bolacha-maria', nome: 'Bolacha maria', kcal: 430, p: 7, h: 74, g: 11, unidades: { un: 8 } },
    { id: 'mel', nome: 'Mel', kcal: 304, p: 0.3, h: 82, g: 0, unidades: { colher_sopa: 20, colher_cha: 7 } },
    { id: 'acucar', nome: 'Açúcar', kcal: 387, p: 0, h: 100, g: 0, unidades: { colher_cha: 4, colher_sopa: 12 } },
    // Lacticínios e substitutos
    { id: 'iogurte', nome: 'Iogurte grego 0%', kcal: 59, p: 10, h: 3.6, g: 0.4, unidades: { un: 125 } },
    { id: 'iogurte-natural', nome: 'Iogurte natural magro', kcal: 45, p: 4, h: 6, g: 1.5, unidades: { un: 125 } },
    { id: 'leite', nome: 'Leite meio-gordo', kcal: 46, p: 3.4, h: 4.8, g: 1.6, unidades: { chavena: 250 } },
    { id: 'leite-soja', nome: 'Bebida de soja', kcal: 33, p: 3, h: 1, g: 1.8, unidades: { chavena: 250 } },
    { id: 'mozarela-light', nome: 'Mozarela light', kcal: 180, p: 22, h: 1, g: 9, unidades: { fatia: 20, colher_sopa: 10 } },
    { id: 'queijo-magro', nome: 'Queijo magro fatiado', kcal: 200, p: 28, h: 1, g: 9, unidades: { fatia: 20 } },
    // Gorduras
    { id: 'azeite', nome: 'Azeite', kcal: 884, p: 0, h: 0, g: 100, unidades: { colher_sopa: 10, colher_cha: 5 } },
    { id: 'manteiga', nome: 'Manteiga', kcal: 717, p: 0.9, h: 0.1, g: 81, unidades: { colher_cha: 5, colher_sopa: 12 } },
    { id: 'manteiga-amendoim', nome: 'Manteiga de amendoim', kcal: 588, p: 25, h: 20, g: 50, unidades: { colher_sopa: 16 } },
    { id: 'abacate', nome: 'Abacate', kcal: 160, p: 2, h: 9, g: 15, unidades: { un: 150 } },
    { id: 'amendoa', nome: 'Amêndoa', kcal: 579, p: 21, h: 22, g: 50, unidades: { un: 1.2 } },
    { id: 'noz', nome: 'Noz', kcal: 654, p: 15, h: 14, g: 65, unidades: { un: 5 } },
    // Legumes
    { id: 'brocolos', nome: 'Brócolos cozidos', kcal: 35, p: 2.4, h: 7, g: 0.4, unidades: { chavena: 90 } },
    { id: 'espinafres', nome: 'Espinafres cozidos', kcal: 23, p: 2.9, h: 3.6, g: 0.3, unidades: { chavena: 90 } },
    { id: 'cogumelos', nome: 'Cogumelos', kcal: 22, p: 3.1, h: 3.3, g: 0.3, unidades: { chavena: 70 } },
    { id: 'cenoura', nome: 'Cenoura crua', kcal: 41, p: 0.9, h: 10, g: 0.2, unidades: { un: 60 } },
    { id: 'tomate', nome: 'Tomate', kcal: 18, p: 0.9, h: 3.9, g: 0.2, unidades: { un: 120 } },
    { id: 'pimento', nome: 'Pimento', kcal: 31, p: 1, h: 6, g: 0.3, unidades: { un: 150 } },
    { id: 'cebola', nome: 'Cebola', kcal: 40, p: 1.1, h: 9.3, g: 0.1, unidades: { un: 110 } },
    { id: 'alface', nome: 'Alface', kcal: 15, p: 1.4, h: 2.9, g: 0.2, unidades: { chavena: 36 } },
    { id: 'pepino', nome: 'Pepino', kcal: 15, p: 0.7, h: 3.6, g: 0.1, unidades: { un: 300 } },
    { id: 'tomate-cereja', nome: 'Tomate cereja', kcal: 18, p: 0.9, h: 3.9, g: 0.2, unidades: { chavena: 149 } },
    { id: 'rucula', nome: 'Rúcula', kcal: 25, p: 2.6, h: 3.7, g: 0.7, unidades: { chavena: 20 } },
    { id: 'agriao', nome: 'Agrião', kcal: 11, p: 2.3, h: 1.3, g: 0.1, unidades: { chavena: 34 } },
    { id: 'chicoria', nome: 'Chicória', kcal: 23, p: 1.7, h: 4.7, g: 0.3, unidades: { chavena: 50 } },
    { id: 'rabanete', nome: 'Rabanete', kcal: 16, p: 0.7, h: 3.4, g: 0.1, unidades: { un: 10 } },
    { id: 'aipo', nome: 'Aipo', kcal: 16, p: 0.7, h: 3, g: 0.2, unidades: { un: 40 } },
    { id: 'courgete', nome: 'Courgete cozida', kcal: 17, p: 1.2, h: 3.1, g: 0.3, unidades: { chavena: 180 } },
    { id: 'abobora', nome: 'Abóbora cozida', kcal: 26, p: 1, h: 6.5, g: 0.1, unidades: { chavena: 245 } },
    { id: 'beringela', nome: 'Beringela cozida', kcal: 35, p: 0.8, h: 8.7, g: 0.2, unidades: { chavena: 82 } },
    { id: 'couve-flor', nome: 'Couve-flor cozida', kcal: 23, p: 1.8, h: 4.1, g: 0.5, unidades: { chavena: 107 } },
    { id: 'couve-galega', nome: 'Couve-galega cozida', kcal: 28, p: 2.5, h: 4.3, g: 0.6, unidades: { chavena: 130 } },
    { id: 'couve-bruxelas', nome: 'Couve-de-bruxelas cozida', kcal: 36, p: 2.5, h: 7.1, g: 0.5, unidades: { chavena: 156 } },
    { id: 'repolho', nome: 'Repolho cozido', kcal: 23, p: 1.3, h: 5.8, g: 0.1, unidades: { chavena: 150 } },
    { id: 'feijao-verde', nome: 'Feijão-verde cozido', kcal: 35, p: 1.9, h: 7.9, g: 0.2, unidades: { chavena: 125 } },
    { id: 'ervilhas', nome: 'Ervilhas cozidas', kcal: 84, p: 5.4, h: 15.6, g: 0.4, unidades: { chavena: 160 } },
    { id: 'alho-frances', nome: 'Alho-francês cozido', kcal: 31, p: 2, h: 7.2, g: 0.3, unidades: { chavena: 89 } },
    { id: 'espargos', nome: 'Espargos cozidos', kcal: 22, p: 2.4, h: 4.1, g: 0.2, unidades: { chavena: 134 } },
    { id: 'nabo', nome: 'Nabo cozido', kcal: 28, p: 0.9, h: 6.4, g: 0.1, unidades: { un: 100 } },
    { id: 'beterraba', nome: 'Beterraba cozida', kcal: 44, p: 1.7, h: 10, g: 0.2, unidades: { chavena: 170 } },
    { id: 'quiabo', nome: 'Quiabo cozido', kcal: 31, p: 1.9, h: 7.1, g: 0.2, unidades: { chavena: 100 } },
    { id: 'milho-doce', nome: 'Milho doce cozido', kcal: 96, p: 3.4, h: 21, g: 1.5, unidades: { chavena: 165 } },
    // Fruta
    { id: 'banana', nome: 'Banana', kcal: 89, p: 1.1, h: 22.8, g: 0.3, unidades: { un: 120 } },
    { id: 'maca', nome: 'Maçã', kcal: 52, p: 0.3, h: 14, g: 0.2, unidades: { un: 150 } },
    { id: 'laranja', nome: 'Laranja', kcal: 47, p: 0.9, h: 12, g: 0.1, unidades: { un: 150 } },
    { id: 'pera', nome: 'Pera', kcal: 57, p: 0.4, h: 15, g: 0.1, unidades: { un: 170 } },
    { id: 'kiwi', nome: 'Kiwi', kcal: 61, p: 1.1, h: 14.7, g: 0.5, unidades: { un: 75 } },
    { id: 'morangos', nome: 'Morangos', kcal: 32, p: 0.7, h: 7.7, g: 0.3, unidades: { chavena: 150 } },
    { id: 'mirtilos', nome: 'Mirtilos', kcal: 57, p: 0.7, h: 14.5, g: 0.3, unidades: { chavena: 150 } },
    { id: 'uvas', nome: 'Uvas', kcal: 69, p: 0.7, h: 18, g: 0.2, unidades: { chavena: 150 } },
    { id: 'ananas', nome: 'Ananás', kcal: 50, p: 0.5, h: 13.1, g: 0.1, unidades: { chavena: 165 } },
    { id: 'manga', nome: 'Manga', kcal: 60, p: 0.8, h: 15, g: 0.4, unidades: { un: 200 } },
    { id: 'melancia', nome: 'Melancia', kcal: 30, p: 0.6, h: 7.6, g: 0.2, unidades: { chavena: 150 } },
    { id: 'melao', nome: 'Melão', kcal: 34, p: 0.8, h: 8.2, g: 0.2, unidades: { chavena: 160 } },
    { id: 'pessego', nome: 'Pêssego', kcal: 39, p: 0.9, h: 9.5, g: 0.3, unidades: { un: 150 } },
    { id: 'ameixa', nome: 'Ameixa', kcal: 46, p: 0.7, h: 11.4, g: 0.3, unidades: { un: 60 } },
    { id: 'damasco', nome: 'Damasco', kcal: 48, p: 1.4, h: 11.1, g: 0.4, unidades: { un: 35 } },
    { id: 'cereja', nome: 'Cereja', kcal: 63, p: 1.1, h: 16, g: 0.2, unidades: { chavena: 140 } },
    { id: 'framboesas', nome: 'Framboesas', kcal: 52, p: 1.2, h: 11.9, g: 0.7, unidades: { chavena: 123 } },
    { id: 'amoras', nome: 'Amoras', kcal: 43, p: 1.4, h: 9.6, g: 0.5, unidades: { chavena: 144 } },
    { id: 'figo', nome: 'Figo fresco', kcal: 74, p: 0.8, h: 19, g: 0.3, unidades: { un: 50 } },
    { id: 'roma', nome: 'Romã (grãos)', kcal: 83, p: 1.7, h: 18.7, g: 1.2, unidades: { chavena: 174 } },
    { id: 'papaia', nome: 'Papaia', kcal: 43, p: 0.5, h: 11, g: 0.3, unidades: { chavena: 145 } },
    { id: 'mamao-maracuja', nome: 'Maracujá (polpa)', kcal: 97, p: 2.2, h: 23.4, g: 0.7, unidades: { un: 18 } },
    { id: 'goiaba', nome: 'Goiaba', kcal: 68, p: 2.6, h: 14.3, g: 1, unidades: { un: 100 } },
    { id: 'caqui', nome: 'Caqui', kcal: 70, p: 0.6, h: 18.6, g: 0.2, unidades: { un: 170 } },
    { id: 'toranja', nome: 'Toranja', kcal: 42, p: 0.8, h: 10.7, g: 0.1, unidades: { un: 230 } },
    { id: 'tangerina', nome: 'Tangerina', kcal: 53, p: 0.8, h: 13.3, g: 0.3, unidades: { un: 80 } },
    { id: 'limao', nome: 'Limão (sumo)', kcal: 29, p: 1.1, h: 9.3, g: 0.3, unidades: { un: 60 } },
    { id: 'lichia', nome: 'Lichia', kcal: 66, p: 0.8, h: 16.5, g: 0.4, unidades: { chavena: 150 } },
    { id: 'nespera', nome: 'Nêspera', kcal: 47, p: 0.4, h: 12, g: 0.2, unidades: { un: 30 } },
    { id: 'tamara', nome: 'Tâmara seca', kcal: 277, p: 1.8, h: 75, g: 0.2, unidades: { un: 8 } },
    { id: 'figo-seco', nome: 'Figo seco', kcal: 249, p: 3.3, h: 64, g: 0.9, unidades: { un: 20 } },
    { id: 'damasco-seco', nome: 'Damasco seco', kcal: 241, p: 3.4, h: 63, g: 0.5, unidades: { un: 5 } },
    { id: 'passas', nome: 'Passas de uva', kcal: 299, p: 3.1, h: 79, g: 0.5, unidades: { colher_sopa: 9 } },
    // Outros
    { id: 'cafe', nome: 'Café expresso sem açúcar', kcal: 2, p: 0.1, h: 0, g: 0, unidades: { un: 40 } },
    { id: 'chocolate-negro', nome: 'Chocolate negro 85%', kcal: 598, p: 8, h: 46, g: 43, unidades: { un: 10 } },
    { id: 'whey', nome: 'Proteína whey (dose)', kcal: 370, p: 78, h: 8, g: 5, unidades: { un: 30 } }
  ];

  // ---------- Utilitários ----------
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  const hoje = () => new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD, hora local
  const diaIdx = (iso) => (new Date(iso + 'T12:00:00').getDay() + 6) % 7; // 0 = segunda
  const vazio = () => ({
    plano: {}, feitos: {}, refeicoes: {}, alimentos: [], compras: [],
    objetivos: { kcal: 2200, p: 150, h: 250, g: 70, pesoAtual: '', pesoAlvo: '', objetivo: '' }
  });
  // Cada receita entra como um "alimento" com macros por 100 g, para os totais do dia funcionarem sem alterações.
  const porReceita = (r) => {
    const k = 100 / r.porcao.peso;
    return { id: 'r:' + r.id, nome: r.nome, kcal: r.porcao.kcal * k, p: r.porcao.p * k, h: r.porcao.h * k, g: r.porcao.gord * k };
  };
  const todosAlimentos = () => [...ALIMENTOS_BASE, ...dados.alimentos, ...RECEITAS.map(porReceita)];

  // Ícones de linha (herdam a cor do botão)
  const svg = (corpo) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corpo}</svg>`;
  const ICONES = {
    treino: svg('<path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/>'),
    receitas: svg('<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>'),
    refeicoes: svg('<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18M17 21V3c-2 1-3 4-3 7s1 4 3 4"/>'),
    objetivos: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
    compras: svg('<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>'),
    perfil: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
    agenda: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    despesas: svg('<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>')
  };

  // Emojis em tons sóbrios (o filtro está no CSS, classe .emo)
  const emo = (e) => `<i class="emo" aria-hidden="true">${e}</i>`;
  const EMO_ABA = { treino: '🏋️', refeicoes: '🥗', compras: '🛒', agenda: '📅', despesas: '💶', perfil: '🏡' };
  const EMO_REFEICAO = { 'Pequeno-almoço': '🥣', 'Almoço': '🍽️', 'Lanche': '🍎', 'Jantar': '🌙' };

  // Avatares de cada pessoa
  // Perfis (nome a mostrar e foto), vindos do servidor e guardados no telemóvel
  let perfis = JSON.parse(localStorage.getItem('cache:perfis') || '{}');
  const nomeDe = (id) => (perfis[id] && perfis[id].nomeVisivel) || id;
  const fotoDe = (id) => (perfis[id] && perfis[id].foto) || `img/avatar-${id === 'João' ? 'joao' : 'daniela'}.png`;
  const avatar = (nome, cls = '') => `<img class="av ${cls}" src="${esc(fotoDe(nome))}" alt="${esc(nomeDe(nome))}">`;
  const ambos = (cls = '') => `<span class="avs">${avatar('João', cls)}${avatar('Daniela', cls)}</span>`;

  // Temas: duas paletas, cada uma em claro e escuro
  const TEMAS = [
    ['azul-claro', 'Azul claro', '#D4BFA7', '#0D1B2A'], ['azul-escuro', 'Azul escuro', '#0D1B2A', '#D4BFA7'],
    ['bordo-claro', 'Bordô claro', '#EACED8', '#2F0909'], ['bordo-escuro', 'Bordô escuro', '#2F0909', '#EACED8']
  ];
  function aplicarTema(t) {
    // Os valores antigos ("claro" e "escuro") passam para a paleta azul.
    const nome = t === 'escuro' ? 'azul-escuro' : (TEMAS.some((x) => x[0] === t) ? t : 'azul-claro');
    document.documentElement.dataset.tema = nome;
    localStorage.setItem('tema', nome);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = TEMAS.find((x) => x[0] === nome)[2];
    // Ícone e ecrã de arranque do tema: o servidor lê este cookie quando o telemóvel volta a pedir o manifesto.
    document.cookie = `tema=${nome}; path=/; max-age=31536000; SameSite=Lax`;
    document.querySelectorAll('link[rel="icon"]').forEach((l) => { l.href = `icons/${nome}/icon-192.png`; });
    document.querySelectorAll('link[rel="apple-touch-icon"]').forEach((l) => { l.href = `icons/${nome}/apple-touch-icon.png`; });
    document.querySelectorAll('link[rel="manifest"]').forEach((l) => { l.href = `manifest.json?tema=${nome}`; });
  }

  // Casa desenhada à mão para o ecrã de abertura (cores vêm do tema)
  const CASA = `<svg class="casa" viewBox="0 0 200 200" aria-hidden="true"><defs>
    <filter id="mao" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="3"/></filter>
    <filter id="fumo" x="-60%" y="-60%" width="220%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="11" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="8" result="d"/><feGaussianBlur in="d" stdDeviation="2.2"/></filter>
    <filter id="aguarela"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 -.04"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    </defs>
    <g filter="url(#fumo)" fill="var(--parede)"><ellipse cx="128" cy="50" rx="4" ry="3.5" opacity=".45"/><ellipse cx="131" cy="42" rx="6" ry="5" opacity=".38"/><ellipse cx="127" cy="32" rx="8" ry="6.5" opacity=".3"/><ellipse cx="133" cy="21" rx="10" ry="7.5" opacity=".2"/><ellipse cx="141" cy="10" rx="12" ry="8" opacity=".11"/></g>
    <g transform="rotate(-1 100 110)"><g filter="url(#mao)" stroke="var(--traco)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="100" cy="164" rx="66" ry="6" fill="var(--chao)" opacity=".14" stroke="none"/>
      <path d="M122 70 L122 56 L134 56 L134 80" fill="var(--parede)" stroke="var(--traco-fora)"/>
      <path d="M58 100 L142 100 L143 162 L57 162 Z" fill="var(--parede)"/>
      <path d="M46 103 L100 58 L154 103 Z" fill="var(--telhado)" stroke="var(--traco-fora)"/>
      <path d="M62 90 L138 90 M76 78 L124 78 M90 67 L110 67" stroke="var(--parede)" stroke-width="1.2" opacity=".45" fill="none"/>
      <circle cx="100" cy="86" r="7" fill="var(--vidro)"/>
      <path d="M100 89.5 L96.8 86.3 A1.9 1.9 0 0 1 100 83.8 A1.9 1.9 0 0 1 103.2 86.3 Z" fill="var(--parede)" stroke="none"/>
      <rect x="66" y="112" width="20" height="18" rx="2" fill="var(--vidro)"/><path d="M76 112 L76 130 M66 121 L86 121" fill="none"/>
      <rect x="114" y="112" width="20" height="18" rx="2" fill="var(--vidro)"/><path d="M124 112 L124 130 M114 121 L134 121" fill="none"/>
      <path d="M90 162 L90 144 A10 10 0 0 1 110 144 L110 162" fill="var(--porta)"/>
      <circle cx="106" cy="153" r="1.1" fill="var(--parede)" stroke="none"/>
      <path d="M86 162 L114 162 L113 166 L87 166 Z" fill="var(--parede)"/>
      <g stroke-width=".9" stroke="var(--traco-fora)">
        <path d="M161 154 C166 151 167.5 146 165.5 142.5 C164.5 146.5 162.5 149.5 160 151.5 Z" fill="#4a505c"/>
        <path d="M145 164 C143 156 146 150 153 149.5 C160 150 163 156 161 164 Z" fill="#4a505c"/>
        <path d="M146 164 L146.5 160 M149 164 L149.5 160.5 M156 164 L155.5 160.5 M159 164 L158.5 160" fill="none" stroke="#c4955a" stroke-width="1.4"/>
        <path d="M148.5 146 L146.5 136.5 L151 141.5 Z" fill="#b5844d"/><path d="M157.5 146 L159.5 136.5 L155 141.5 Z" fill="#b5844d"/>
        <path d="M146.5 145 C146.5 139.5 159.5 139.5 159.5 145 C159.5 150 156 152.5 153 152.5 C150 152.5 146.5 150 146.5 145 Z" fill="#c4955a"/>
        <circle cx="150.6" cy="144.6" r=".9" fill="#1b1b1b" stroke="none"/><circle cx="155.4" cy="144.6" r=".9" fill="#1b1b1b" stroke="none"/>
        <ellipse cx="153" cy="147.8" rx="1.1" ry=".8" fill="#1b1b1b" stroke="none"/>
        <path d="M151 140.2 L153 141.4 L155 140.2 L155 142.4 L153 141.4 L151 142.4 Z" fill="var(--vidro)" stroke-width=".7"/>
      </g>
      <path d="M36 162 L37 148 M37 152 L33 147" fill="none" stroke="var(--traco-fora)"/>
      <circle cx="37" cy="146" r="2.6" fill="var(--vidro)"/><circle cx="32.5" cy="145.5" r="2" fill="var(--parede)"/>
      <path d="M50 162 C50 150 52 140 56 132" fill="none" stroke="var(--traco-fora)"/>
      <path d="M54 140 C46 138 44 132 46 128 C52 130 55 134 54 140 Z" fill="var(--folha)" stroke="var(--traco-fora)"/>
      <path d="M52 150 C60 150 63 144 62 140 C56 141 52 145 52 150 Z" fill="var(--folha)"/>
    </g>
    <g filter="url(#mao)"><g filter="url(#aguarela)"><path d="M58 100 L142 100 L143 162 L57 162 Z" fill="#000"/><path d="M46 103 L100 58 L154 103 Z" fill="#000"/></g></g>
    </g></svg>`;

  function mostrarAbertura() {
    const el = document.createElement('div');
    el.className = 'abertura';
    el.innerHTML = `${CASA}<div class="frase">onde o amor vive</div><div class="nome">Couple Goals</div>`;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('sai'), 1800);
    setTimeout(() => el.remove(), 2500);
  }

  // Semana (segunda a domingo) à volta da data escolhida
  function semana() {
    const base = new Date(dataSel + 'T12:00:00');
    const seg = new Date(base);
    seg.setDate(base.getDate() - diaIdx(dataSel));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(seg);
      d.setDate(seg.getDate() + i);
      return d.toLocaleDateString('en-CA');
    });
  }

  function faixaSemana() {
    return `<div class="faixa">${semana().map((iso, i) => `
      <button class="dia-pill ${iso === dataSel ? 'on' : ''} ${iso === hoje() ? 'hoje' : ''}" data-semana="${iso}" aria-label="${DIAS[i]} ${iso}">
        <small>${DIAS[i].slice(0, 3)}</small><b>${Number(iso.slice(8))}</b>
        ${dados.feitos[iso] ? '<i class="ponto"></i>' : ''}
      </button>`).join('')}</div>`;
  }

  function saudacao() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 19) return 'Boa tarde';
    return 'Boa noite';
  }

  // ---------- Estado ----------
  let db = null;
  let unsub = null;
  let dados = vazio();
  let dataSel = hoje();
  let tab = 'treino';
  let subRef = 'diario'; // Refeições: 'diario' ou 'receitas'
  let mesDespesas = hoje().slice(0, 7); // AAAA-MM
  let agenda = { eventos: [] };
  let contas = { itens: [], acertos: [] };
  let filtroReceitas = { texto: '', tipo: '', equip: '' };
  let espaco = localStorage.getItem('token') ? localStorage.getItem('espaco') : null;

  // ---------- Entrada: PIN e impressão digital (por dispositivo) ----------
  let desbloqueado = false;
  let oferecerBio = false;
  let bioDisponivel = false;
  let pinDigitos = '';
  let pinTemp = null;
  let erroPin = '';

  const temPin = () => !!localStorage.getItem('pin');
  const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function hashPin(pin, saltB64) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: unb64(saltB64), iterations: 200000, hash: 'SHA-256' }, base, 256
    );
    return b64(bits);
  }

  async function criarPin(pin) {
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    localStorage.setItem('pin', JSON.stringify({ salt, hash: await hashPin(pin, salt) }));
    localStorage.removeItem('tentativas');
    localStorage.removeItem('bloqueio_ate');
  }

  async function verificarPin(pin) {
    const p = JSON.parse(localStorage.getItem('pin') || 'null');
    if (!p) return false;
    return (await hashPin(pin, p.salt)) === p.hash;
  }

  async function registarBiometria() {
    if (!bioDisponivel || !window.PublicKeyCredential) return toast('Impressão digital não disponível neste dispositivo.');
    try {
      const cred = await navigator.credentials.create({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)),
          rp: { name: 'Treino e Alimentação', id: location.hostname },
          user: { id: crypto.getRandomValues(new Uint8Array(16)), name: 'treino-local', displayName: 'Treino e Alimentação' },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
          timeout: 60000
        }
      });
      localStorage.setItem('bio', b64(cred.rawId));
      toast('Impressão digital ativada.');
    } catch (err) {
      toast('Não foi possível ativar a impressão digital.');
    }
  }

  async function desbloquearBiometria() {
    const id = localStorage.getItem('bio');
    if (!id) return false;
    try {
      await navigator.credentials.get({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)),
          rpId: location.hostname,
          allowCredentials: [{ type: 'public-key', id: unb64(id) }],
          userVerification: 'required',
          timeout: 60000
        }
      });
      return true;
    } catch (err) {
      return false;
    }
  }

  function entrar() {
    desbloqueado = true;
    pinDigitos = '';
    erroPin = '';
    render();
    if (espaco && token) abrirEspaco(espaco);
  }

  function bloquear() {
    if (unsub) { unsub(); unsub = null; }
    dados = vazio();
    desbloqueado = false;
    pinDigitos = '';
    erroPin = '';
    render();
  }

  async function processarPin() {
    const pin = pinDigitos;
    pinDigitos = '';

    if (!temPin()) {
      if (!pinTemp) { pinTemp = pin; erroPin = ''; return render(); }
      if (pin !== pinTemp) { pinTemp = null; erroPin = 'Os PINs não coincidem. Começa de novo.'; return render(); }
      await criarPin(pin);
      pinTemp = null;
      desbloqueado = true;
      oferecerBio = bioDisponivel;
      if (!oferecerBio) return entrar();
      return render();
    }

    const espera = Number(localStorage.getItem('bloqueio_ate') || 0) - Date.now();
    if (espera > 0) { erroPin = `Demasiadas tentativas. Espera ${Math.ceil(espera / 1000)} segundos.`; return render(); }

    if (await verificarPin(pin)) {
      localStorage.removeItem('tentativas');
      return entrar();
    }
    const n = Number(localStorage.getItem('tentativas') || 0) + 1;
    if (n >= 5) {
      localStorage.setItem('bloqueio_ate', String(Date.now() + 60000));
      localStorage.setItem('tentativas', '0');
      erroPin = 'Demasiadas tentativas. Espera 1 minuto.';
    } else {
      localStorage.setItem('tentativas', String(n));
      erroPin = `PIN errado. Restam ${5 - n} tentativas.`;
    }
    render();
  }

  function onVisibilidade() {
    if (document.hidden) { localStorage.setItem('oculta_em', String(Date.now())); return; }
    const t = Number(localStorage.getItem('oculta_em') || 0);
    const minutos = Number(localStorage.getItem('bloqueio_min') || 1);
    if (temPin() && desbloqueado && t && Date.now() - t > minutos * 60000) bloquear();
  }

  function pontos() {
    return `<div class="pontos">${[0, 1, 2, 3, 4, 5].map((i) => `<i class="${i < pinDigitos.length ? 'on' : ''}"></i>`).join('')}</div>`;
  }

  function teclado() {
    const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    return `<div class="teclado">${teclas.map((t) => {
      if (t === '') return '<span></span>';
      if (t === '⌫') return '<button class="tecla ghost" data-action="apagar" aria-label="Apagar">⌫</button>';
      return `<button class="tecla" data-action="tecla" data-v="${t}">${t}</button>`;
    }).join('')}</div>`;
  }

  function telaPin() {
    const titulo = pinTemp ? 'Confirma o PIN' : 'Cria um PIN de 6 dígitos';
    return `<section class="gate"><h1>${titulo}</h1>
      <p class="muted">Protege a app neste dispositivo. Cada vez que abrires a app, pedimos o PIN ou a impressão digital.</p>
      ${pontos()}${erroPin ? `<p class="erro">${esc(erroPin)}</p>` : ''}${teclado()}</section>`;
  }

  function telaBloqueio() {
    const bio = localStorage.getItem('bio');
    return `<section class="gate"><h1>Desbloquear</h1>
      ${bio ? '<button class="big" data-action="bio">Usar impressão digital</button><p class="muted centro">ou introduz o PIN</p>' : '<p class="muted">Introduz o PIN.</p>'}
      ${pontos()}${erroPin ? `<p class="erro">${esc(erroPin)}</p>` : ''}${teclado()}</section>`;
  }

  function telaOfertaBio() {
    return `<section class="gate"><h1>Impressão digital</h1>
      <p class="muted">Queres usar a impressão digital neste dispositivo para entrar mais depressa? O PIN continua a funcionar.</p>
      <button class="big" data-action="ativar-bio">Ativar impressão digital</button>
      <button class="big ghost" data-action="sem-bio">Agora não</button></section>`;
  }

  // ---------- Instalação: botão no Samsung/Android e instruções no iPhone ----------
  let instalar = null; // evento "beforeinstallprompt" guardado
  const emModoApp = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ehIphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

  function cardInstalar() {
    if (emModoApp()) return '';
    if (instalar) {
      return `<section class="card"><h2>Instalar a app</h2>
        <p class="muted">Usa a Couple Goals no ecrã inicial, em ecrã inteiro e também sem internet.</p>
        <button data-action="instalar">Instalar app</button></section>`;
    }
    if (ehIphone()) {
      return `<section class="card"><h2>Instalar a app</h2>
        <p class="muted">No iPhone, abre este link no Safari, toca em <b>Partilhar</b> e escolhe <b>Adicionar ao ecrã principal</b>.</p></section>`;
    }
    return `<section class="card"><h2>Instalar a app</h2>
      <p class="muted">No Samsung, abre o menu ⋮ do Chrome e escolhe <b>Instalar app</b> ou <b>Adicionar ao ecrã principal</b>.</p></section>`;
  }

  function cardSeguranca() {
    const bio = !!localStorage.getItem('bio');
    return `<section class="card"><h2>Segurança neste dispositivo</h2>
      <p class="muted">PIN ativo. Impressão digital: ${bio ? 'ativa' : 'não ativa'}.</p>
      <div class="row">
        ${bio
          ? '<button class="ghost" data-action="desativar-bio">Desativar impressão digital</button>'
          : (bioDisponivel
            ? '<button data-action="ativar-bio">Ativar impressão digital</button>'
            : '<span class="muted">Este dispositivo não tem impressão digital disponível.</span>')}
        <button class="ghost" data-action="bloquear">Bloquear agora</button>
      </div></section>`;
  }

  // ---------- Dados (Cloudflare Worker + D1, com cópia no telemóvel) ----------
  const API = '/api/dados/';
  // Sessão do perfil (dada pelo servidor depois da palavra-passe). Vai em todos os pedidos.
  let token = localStorage.getItem('token') || '';
  function api(url, opcoes = {}) {
    const headers = { ...(opcoes.headers || {}) };
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch(url, { cache: 'no-store', ...opcoes, headers }).then((r) => {
      // Sessão já não é válida: volta ao ecrã de entrada do perfil.
      if (r.status === 401 && token && !url.startsWith('/api/perfil/')) sessaoPerdida();
      return r;
    });
  }
  function sessaoPerdida() {
    token = ''; localStorage.removeItem('token');
    perfilEscolhido = espaco; espaco = null; localStorage.removeItem('espaco');
    render();
  }
  async function lerPerfis() {
    try {
      const r = await api('/api/perfis');
      if (!r.ok) return false;
      const lista = await r.json();
      const novo = {};
      lista.forEach((p) => { novo[p.nome] = p; });
      const mudou = JSON.stringify(novo) !== JSON.stringify(perfis);
      perfis = novo;
      localStorage.setItem('cache:perfis', JSON.stringify(perfis));
      return mudou;
    } catch (e) { return false; }
  }
  const pendentes = new Set(); // documentos alterados que ainda não chegaram ao servidor
  const chaveLocal = (nome) => 'cache:' + nome;

  async function lerRemoto(nome) {
    try {
      const r = await api(API + encodeURIComponent(nome));
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      localStorage.setItem(chaveLocal(nome), JSON.stringify(j));
      return j;
    } catch (e) {
      return JSON.parse(localStorage.getItem(chaveLocal(nome)) || 'null');
    }
  }

  async function gravarRemoto(nome, conteudo) {
    localStorage.setItem(chaveLocal(nome), JSON.stringify(conteudo));
    try {
      const r = await api(API + encodeURIComponent(nome), {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(conteudo)
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      pendentes.delete(nome);
    } catch (e) {
      pendentes.add(nome);
      toast('Sem ligação. Guardado neste telemóvel; envio quando voltar a ligar.');
    }
  }

  // Puxa as alterações da outra pessoa. Só volta a desenhar o ecrã se algo mudou, para não perder o que estás a escrever.
  async function atualizarTudo() {
    if (!espaco) return;
    const antes = JSON.stringify([dados, partilhado, agenda, contas]);
    for (const nome of [...pendentes]) {
      await gravarRemoto(nome, JSON.parse(localStorage.getItem(chaveLocal(nome)) || 'null'));
    }
    const chaveEspaco = 'espaco:' + espaco;
    if (!pendentes.has(chaveEspaco)) { const d = await lerRemoto(chaveEspaco); if (d) dados = { ...vazio(), ...d }; }
    if (!pendentes.has('compras')) { const c = await lerRemoto('compras'); if (c) partilhado = { ...vazioPartilhado(), ...c }; }
    if (!pendentes.has('agenda')) { const a = await lerRemoto('agenda'); if (a) agenda = { eventos: [], ...a }; }
    if (!pendentes.has('despesas')) { const x = await lerRemoto('despesas'); if (x) contas = { itens: [], acertos: [], ...x }; }
    const perfisMudaram = await lerPerfis();
    if (perfisMudaram || JSON.stringify([dados, partilhado, agenda, contas]) !== antes) render();
  }

  function abrirEspaco(nome) {
    espaco = nome;
    localStorage.setItem('espaco', nome);
    dados = { ...vazio(), ...JSON.parse(localStorage.getItem(chaveLocal('espaco:' + nome)) || localStorage.getItem('dados:' + nome) || '{}') };
    render();
    atualizarTudo();
  }

  function guardar() {
    gravarRemoto('espaco:' + espaco, dados);
  }

  function mudar() { guardar(); render(); }

  // ---------- Compras partilhadas (lista e promoções, iguais nos dois perfis) ----------
  const DOC_PARTILHADO = 'compras';
  const vazioPartilhado = () => ({ compras: [], promocoes: [] });
  let partilhado = vazioPartilhado();

  function ligarPartilhado() {
    partilhado = { ...vazioPartilhado(), ...JSON.parse(localStorage.getItem(chaveLocal(DOC_PARTILHADO)) || localStorage.getItem('partilhado') || '{}') };
  }

  function mudarPartilhado() {
    gravarRemoto(DOC_PARTILHADO, partilhado);
    render();
  }

  // Dados partilhados (agenda e despesas): um documento por tipo, como as compras.
  function ligarDoc(nome, padrao, aplicar) {
    aplicar({ ...padrao, ...JSON.parse(localStorage.getItem(chaveLocal(nome)) || '{}') });
  }

  function gravarDoc(nome, conteudo) {
    gravarRemoto(nome, conteudo);
    render();
  }

  // ---------- Cálculos ----------
  function totaisDia(dia) {
    const t = { kcal: 0, p: 0, h: 0, g: 0 };
    const lista = todosAlimentos();
    Object.values(dia || {}).forEach((itens) => (itens || []).forEach((it) => {
      const f = lista.find((a) => a.id === it.id);
      if (!f) return;
      const k = it.g / 100;
      t.kcal += f.kcal * k; t.p += f.p * k; t.h += f.h * k; t.g += f.g * k;
    }));
    return t;
  }

  // ---------- Vistas ----------
  function telaCodigo() {
    return `<section class="gate"><h1>Entrar</h1>
      <form data-form="codigo" class="stack">
        <input type="password" name="codigo" placeholder="Código da app" autocomplete="off" required>
        <button>Entrar</button>
      </form></section>`;
  }

  // Entrada do perfil: escolher quem és e confirmar com a palavra-passe desse perfil.
  let perfilEscolhido = localStorage.getItem('espaco') && !localStorage.getItem('token') ? localStorage.getItem('espaco') : '';
  let registados = {};
  let erroPerfil = '';
  function telaEspaco() {
    if (!perfilEscolhido) {
      return `<section class="gate"><h1>Quem és?</h1>
        ${ESPACOS.map((s) => `<button class="big" data-action="escolher" data-nome="${esc(s)}" style="display:flex;align-items:center;justify-content:center;gap:12px">${avatar(s)}${esc(nomeDe(s))}</button>`).join('')}
      </section>`;
    }
    const novo = registados[perfilEscolhido] === false;
    return `<section class="gate">${avatar(perfilEscolhido, 'gd')}
      <h1>${esc(nomeDe(perfilEscolhido))}</h1>
      <p class="muted">${novo ? 'Cria a palavra-passe deste perfil. Só quem a souber consegue entrar como ' + esc(perfilEscolhido) + '.' : 'Escreve a palavra-passe do teu perfil.'}</p>
      <form data-form="perfil-entrar" class="stack" style="text-align:left">
        <input type="password" name="senha" placeholder="Palavra-passe" autocomplete="${novo ? 'new-password' : 'current-password'}" minlength="6" required>
        ${novo ? '<input type="password" name="senha2" placeholder="Repete a palavra-passe" autocomplete="new-password" minlength="6" required>' : ''}
        <p class="erro">${esc(erroPerfil)}</p>
        <button>${novo ? 'Criar e entrar' : 'Entrar'}</button>
        <button type="button" class="ghost" data-action="voltar-perfis">Não sou ${esc(nomeDe(perfilEscolhido))}</button>
      </form></section>`;
  }
  async function verRegistados() {
    try {
      const r = await fetch('/api/perfis', { cache: 'no-store' });
      if (!r.ok) return;
      (await r.json()).forEach((p) => { registados[p.nome] = p.registado; });
      render();
    } catch (e) { /* sem ligação: tenta entrar e o servidor responde */ }
  }


  // Anel de progresso (como no esboço)
  function anel(pct, centro, titulo, linhas) {
    const v = Math.max(0, Math.min(100, Math.round(pct)));
    return `<section class="card anel"><div class="anel-c" style="--p:${v}"><div>${centro}</div></div>
      <div class="anel-t"><div class="anel-titulo">${titulo}</div>${linhas}</div></section>`;
  }
  // Barra fina com rótulo
  const barraFina = (nome, valor, meta, un) => {
    const pct = meta > 0 ? Math.min(100, Math.round((valor / meta) * 100)) : 0;
    return `<div class="fina"><small>${nome} ${Math.round(valor)} / ${meta} ${un}</small><div class="trilho"><i style="width:${pct}%"></i></div></div>`;
  };
  // Controlo segmentado (Diário/Receitas, Despesas/Conta conjunta)
  const segmentado = (acao, atual, opcoes) => `<div class="seg">${opcoes.map(([k, l]) =>
    `<button type="button" data-action="${acao}" data-v="${k}" class="${atual === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;

  function barra(nome, valor, meta, un) {
    const pct = meta > 0 ? Math.min(100, Math.round((valor / meta) * 100)) : 0;
    return `<div class="barra"><div><span>${nome}</span><span>${Math.round(valor)} / ${meta} ${un}</span></div>
      <div class="trilho"><i style="width:${pct}%"></i></div></div>`;
  }

  // ---------- Receitas (iguais para os dois perfis; filtro sem recarregar, para não perder o foco) ----------
  function receitaOculta(r) {
    const t = filtroReceitas.texto.trim().toLowerCase();
    if (t && !(r.nome + ' ' + r.ingredientes.join(' ')).toLowerCase().includes(t)) return true;
    if (filtroReceitas.tipo && r.tipo !== filtroReceitas.tipo) return true;
    if (filtroReceitas.equip && !r.equip.includes(filtroReceitas.equip)) return true;
    return false;
  }

  function aplicarFiltroReceitas() {
    document.querySelectorAll('[data-receita]').forEach((el) => {
      const r = RECEITAS.find((x) => x.id === el.dataset.receita);
      el.hidden = !r || receitaOculta(r);
    });
  }

  function onFiltro(e) {
    const t = e.target;
    if (t && t.matches && t.matches('[data-pesquisa]')) return onPesquisa(t);
    if (!t || !t.matches || !t.matches('[data-filtro]')) return;
    filtroReceitas[t.dataset.filtro] = t.value;
    aplicarFiltroReceitas();
  }

  // Receitas sem foto: ilustração com emojis, nas cores do tema
  const ILUS_RECEITA = {
    'panquecas-aveia': '🥞🍌', 'iogurte-frutos': '🥣🫐', 'omelete-claras': '🍳🥬', 'overnight-chia': '🫙🍓',
    'frango-arroz-brocolos': '🍗🍚🥦', 'salmao-forno': '🐟🥔', 'salada-atum-feijao': '🥗🐟', 'caril-grao': '🍛',
    'maca-amendoim': '🍎🥜', 'sandes-queijo': '🥪🍅', 'smoothie-cacau': '🥤🍌', 'queijo-pepino': '🧀🥒',
    'sopa-legumes': '🍲🥕', 'tilapia-forno': '🐟🫑', 'frango-airfryer': '🍗🥕', 'omelete-cogumelos': '🍳🍄',
    'chips-grao': '🫘', 'bolachas-aveia': '🍪🍌', 'pipocas-caseiras': '🍿', 'bolas-tamara': '🍫🥜'
  };

  function vReceitas() {
    const f = filtroReceitas;
    return `<section class="card"><h2>Pesquisar receitas</h2>
      <div class="stack">
        <input data-filtro="texto" placeholder="Nome ou ingrediente" value="${esc(f.texto)}">
        <div class="row">
          <select data-filtro="tipo"><option value="">Todos os tipos</option>${TIPOS_RECEITA.map((t) => `<option ${f.tipo === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
          <select data-filtro="equip"><option value="">Qualquer equipamento</option>${EQUIPS.map((e) => `<option ${f.equip === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
        </div>
      </div></section>
      ${RECEITAS.map((r) => {
        const p = r.porcao;
        return `<section class="card" data-receita="${esc(r.id)}" ${receitaOculta(r) ? 'hidden' : ''}>
          ${r.id.startsWith('eb-') ? `<img class="rec-foto" src="img/receitas/${esc(r.id)}.jpg" alt="" loading="lazy">`
            : `<div class="rec-foto rec-ilus" aria-hidden="true">${emo(ILUS_RECEITA[r.id] || '🍽️')}</div>`}
          <h2 class="titulo">${esc(r.nome)}</h2>
          <p class="muted">${emo(EMO_REFEICAO[r.tipo] || '🍴')} ${esc(r.tipo)} · ${emo('⏱️')} ${r.tempo} min · ${esc(r.equip.join(', '))}</p>
          <p class="muted">Por porção (${p.peso} g): ${p.kcal} kcal · P ${p.p} g · H ${p.h} g · G ${p.gord} g</p>
          ${r.fonte ? `<p class="muted">Fonte: ${esc(r.fonte)}</p>` : ''}
          <details><summary><b>Ingredientes e preparação</b></summary>
            <ul class="lista">${r.ingredientes.map((i) => `<li><span>${esc(i)}</span></li>`).join('')}</ul>
            <ol class="passos">${r.passos.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          </details>
          <form data-form="receita" data-id="${esc(r.id)}" class="row">
            <select name="refeicao">${REFEICOES.map((x) => `<option>${esc(x)}</option>`).join('')}</select>
            <input name="porcoes" inputmode="decimal" value="1" placeholder="Porções">
            <button>Usar nas refeições</button>
          </form>
        </section>`;
      }).join('')}`;
  }

  // Plano-padrão do treino (usado enquanto não guardares um plano próprio).
  const semanaDe = (iso) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() - diaIdx(iso)); return d.toLocaleDateString('en-CA'); };
  const nomeSplit = (i) => (dados.splits && dados.splits[i]) || PLANO_PADRAO.splits[i];
  const temPlano = () => Object.keys(dados.plano || {}).length > 0;
  const exerciciosDe = (i) => (temPlano() ? (dados.plano[i] || []) : PLANO_PADRAO.exercicios[i]);
  // Dia da semana cujo plano se aplica (com a troca desta semana, se existir).
  const idxPlano = (idx, iso) => { const m = (dados.trocas || {})[semanaDe(iso)] || {}; return m[idx] !== undefined ? Number(m[idx]) : idx; };

  const EMO_SPLIT = { 'Empurrar': '🏋️', 'Pernas': '🦵', 'Puxar': '💪', 'Muay Thai': '🥊', 'Corpo inteiro': '🤸', 'Corrida': '🏃', 'Descanso': '😴' };
  // Treinos seguidos: conta para trás a partir de hoje, salta os dias de descanso, para no primeiro treino falhado.
  function sequencia() {
    const d = new Date(hoje() + 'T12:00:00');
    if (!dados.feitos[hoje()]) d.setDate(d.getDate() - 1);
    let n = 0;
    for (let i = 0; i < 120; i++) {
      const iso = d.toLocaleDateString('en-CA');
      if (dados.feitos[iso]) n++;
      else if (nomeSplit(idxPlano(diaIdx(iso), iso)) !== 'Descanso') break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  // Grelha das últimas 4 semanas (segunda a domingo): cheio = feito, meio = começado, vazio = nada.
  function cartaoConsistencia() {
    const seg = new Date(semana()[0] + 'T12:00:00');
    seg.setDate(seg.getDate() - 21);
    const quad = [];
    for (let i = 0; i < 28; i++) {
      const iso = seg.toLocaleDateString('en-CA');
      const checks = Object.values((dados.checks || {})[iso] || {}).filter(Boolean).length;
      const nivel = dados.feitos[iso] ? 'f3' : checks ? 'f1' : '';
      const fut = iso > hoje() ? ' fut' : '';
      quad.push(`<i class="q ${nivel}${fut}${iso === hoje() ? ' hoje' : ''}" title="${iso}"></i>`);
      seg.setDate(seg.getDate() + 1);
    }
    return `<section class="card"><h2>${emo('🔥')} Consistência · 4 semanas</h2>
      <div class="grelha-dias">${DIAS.map((d) => `<small>${d.slice(0, 1)}</small>`).join('')}${quad.join('')}</div></section>`;
  }

  function vTreino() {
    const idx = diaIdx(dataSel);
    const origem = idxPlano(idx, dataSel);
    const nome = nomeSplit(origem);
    const exercicios = exerciciosDe(origem);
    const feito = dados.feitos[dataSel];
    const marcados = (dados.checks || {})[dataSel] || {};
    const trocas = (dados.trocas || {})[semanaDe(dataSel)] || {};
    const recentes = Object.keys(dados.feitos).sort().reverse().slice(0, 7);
    // Semana atual: treinos planeados (dias sem descanso) e feitos
    const dias = semana();
    const planeados = dias.filter((d) => nomeSplit(idxPlano(diaIdx(d), d)) !== 'Descanso');
    const feitosSemana = planeados.filter((d) => dados.feitos[d]).length;
    return `
      ${faixaSemana()}
      ${anel(planeados.length ? feitosSemana / planeados.length * 100 : 0, `${feitosSemana}/${planeados.length}`,
        `${emo('🏆')} Esta semana`, `<div>${feitosSemana} de ${planeados.length} treinos feitos</div><small class="muted">${emo('⚡')} Sequência: ${sequencia()} treinos seguidos</small>`)}
      ${cartaoConsistencia()}
      <div class="row"><label>Data <input type="date" data-date value="${dataSel}"></label>
        <span class="pill">${DIAS[idx]}</span></div>
      <section class="card">
        <h2>${emo(EMO_SPLIT[nome] || '🏋️')} Hoje · ${esc(nome)}</h2>
        ${origem !== idx ? `<p class="muted">Esta semana, ${DIAS[idx].toLowerCase()} segue o plano de ${DIAS[origem].toLowerCase()}.</p>` : ''}
        ${exercicios.length
          ? `<ul class="lista checklist">${exercicios.map((e, i) => `<li><label>
              <input type="checkbox" data-ex="${i}" ${marcados[i] ? 'checked' : ''}>
              <span><b>${esc(e.nome)}</b> <small>${esc(e.series)}×${esc(e.reps)}${e.carga ? ' · ' + esc(e.carga) : ''}</small></span></label></li>`).join('')}</ul>`
          : `<p class="muted">${esc(DESCRICOES_SPLIT[nome] || 'Sem exercícios planeados para este dia.')}</p>`}
        ${feito
          ? `<p class="ok">✓ Treino feito${feito.notas ? ' · ' + esc(feito.notas) : ''}</p>
             <button class="ghost" data-action="desmarcar-treino">Desmarcar</button>`
          : `<form data-form="feito" class="row"><input name="notas" placeholder="Notas (opcional)">
             <button>Marcar treino feito</button></form>`}
      </section>
      <section class="card"><h2>Trocar dias desta semana</h2>
        <form data-form="trocar" class="row">
          <label>Dia <select name="a">${DIAS.map((d, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          <label>com <select name="b">${DIAS.map((d, i) => `<option value="${i}" ${i === (idx + 1) % 7 ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          <button>Trocar</button>
        </form>
        ${Object.keys(trocas).length ? '<button class="ghost" data-action="repor-trocas">Repor plano normal desta semana</button>' : ''}
      </section>
      ${recentes.length ? `<section class="card"><h2>Últimos treinos feitos</h2>
        <ul class="lista">${recentes.map((d) => `<li><span>${d}</span><span>✓</span></li>`).join('')}</ul></section>` : ''}
      <details class="card"><summary><b>Editar plano semanal</b></summary>
        <form data-form="plano">
          ${DIAS.map((d, i) => `<label class="dia">${d}
            <input name="s${i}" value="${esc(nomeSplit(i))}" placeholder="Nome do treino">
            <textarea name="d${i}" rows="3" placeholder="Exercício; séries; reps; carga">${esc(exerciciosDe(i)
              .map((e) => [e.nome, e.series, e.reps, e.carga].join('; ')).join('\n'))}</textarea></label>`).join('')}
          <button>Guardar plano</button>
        </form>
      </details>`;
  }

  // Unidades de quantidade nas refeições. Com g e kg o cálculo é direto; com as outras é preciso o peso de uma unidade.
  const UNIDADES = { g: 'g', kg: 'kg', un: 'unidade', colher_sopa: 'colher de sopa', colher_cha: 'colher de chá', chavena: 'chávena', fatia: 'fatia', outra: 'outra' };
  const semAcento = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const rotuloUnidade = (it) => (it.un === 'outra' ? (it.unNome || 'outra') : (UNIDADES[it.un] || 'g'));
  const chaveUnidade = (id, un, nomeOutra) => id + '|' + (un === 'outra' ? nomeOutra : un);

  function resultadosAlimentos(termo) {
    const t = semAcento(termo);
    if (!t) return { html: '', n: 0 };
    const lista = todosAlimentos().filter((a) => semAcento(a.nome).includes(t)).slice(0, 30);
    const html = lista.map((a) => `<button type="button" class="ghost resultado" data-action="escolher-alimento" data-id="${esc(a.id)}">${esc(a.nome)}</button>`).join('');
    return { html, n: lista.length };
  }

  function atualizarUnidade(form) {
    const un = form.querySelector('[name=unidade]').value;
    const porUn = form.querySelector('.por-un');
    const nomeUn = form.querySelector('.nome-un');
    porUn.hidden = un === 'g' || un === 'kg';
    nomeUn.hidden = un !== 'outra';
    const id = form.querySelector('[name=alimento]').value;
    if (id && !porUn.hidden && un !== 'outra') {
      const f = todosAlimentos().find((x) => x.id === id);
      const guardado = (dados.porUnidade || {})[chaveUnidade(id, un, '')] || (f && f.unidades && f.unidades[un]) || '';
      form.querySelector('[name=g_por_un]').value = guardado;
    }
  }

  function onPesquisa(t) {
    const form = t.closest('form');
    const termo = t.value.trim();
    const res = resultadosAlimentos(termo);
    form.querySelector('.resultados').innerHTML = res.html;
    form.querySelector('[name=alimento]').value = '';
    form.querySelector('.escolhido').hidden = true;
    form.querySelector('.novo-alimento').hidden = !(termo && res.n === 0);
    form.querySelector('[name=nome_novo]').value = termo;
    atualizarUnidade(form);
  }

  function escolherAlimento(b) {
    const form = b.closest('form');
    const f = todosAlimentos().find((x) => x.id === b.dataset.id);
    form.querySelector('[name=alimento]').value = b.dataset.id;
    const e = form.querySelector('.escolhido');
    e.textContent = 'Escolhido: ' + (f ? f.nome : '');
    e.hidden = false;
    form.querySelector('.novo-alimento').hidden = true;
    atualizarUnidade(form);
  }

  function vRefeicoes() {
    const dia = dados.refeicoes[dataSel] || {};
    const tot = totaisDia(dia);
    const o = dados.objetivos;
    const lista = todosAlimentos();
    return `
      <div class="row"><label>Data <input type="date" data-date value="${dataSel}"></label></div>
      ${anel(o.kcal ? tot.kcal / o.kcal * 100 : 0, Math.round(tot.kcal), `${emo('🔥')} de ${o.kcal} kcal`,
        barraFina(emo('💪') + ' Proteína', tot.p, o.p, 'g') + barraFina(emo('🍚') + ' Hidratos', tot.h, o.h, 'g') + barraFina(emo('🥑') + ' Gordura', tot.g, o.g, 'g'))}
      ${REFEICOES.map((r) => `
        <section class="card"><h2>${emo(EMO_REFEICAO[r] || '🍴')} ${esc(r)}</h2>
          <ul class="lista">${(dia[r] || []).map((it, i) => {
            const f = lista.find((a) => a.id === it.id);
            const kcal = f ? Math.round((f.kcal * it.g) / 100) : 0;
            const quant = it.un && it.un !== 'g' && it.un !== 'kg' ? `${it.qtd} ${rotuloUnidade(it)} (${it.g} g)` : (it.un === 'kg' ? `${it.qtd} kg` : `${it.g} g`);
            return `<li><span>${esc(f ? f.nome : it.id)} · ${quant} · ${kcal} kcal</span>
              <button class="x" data-action="rem-comida" data-refeicao="${esc(r)}" data-i="${i}" aria-label="Remover">×</button></li>`;
          }).join('') || '<li class="muted">Vazio</li>'}</ul>
          <form data-form="comida" data-refeicao="${esc(r)}" class="stack">
            <input type="search" data-pesquisa placeholder="Pesquisar alimento" autocomplete="off">
            <div class="resultados"></div>
            <p class="escolhido muted" hidden></p>
            <input type="hidden" name="alimento" value="">
            <div class="novo-alimento stack" hidden>
              <p class="muted">Alimento novo: fica guardado na base. Valores por 100 g.</p>
              <input name="nome_novo" placeholder="Nome do alimento">
              <div class="grid4">
                <input name="kcal_novo" placeholder="kcal" inputmode="decimal">
                <input name="p_novo" placeholder="Prot" inputmode="decimal">
                <input name="h_novo" placeholder="Hidr" inputmode="decimal">
                <input name="g_novo" placeholder="Gord" inputmode="decimal">
              </div>
            </div>
            <div class="row">
              <input name="qtd" inputmode="decimal" placeholder="quantidade" value="100">
              <select name="unidade" data-unidade>${Object.entries(UNIDADES).map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>
            </div>
            <div class="row por-un" hidden>
              <input name="g_por_un" inputmode="decimal" placeholder="gramas por unidade">
            </div>
            <div class="row nome-un" hidden>
              <input name="nome_unidade" placeholder="Nome da unidade (ex.: scoop)">
            </div>
            <button>Adicionar</button>
          </form>
        </section>`).join('')}
      <details class="card"><summary><b>Novo alimento (valores por 100 g)</b></summary>
        <form data-form="alimento" class="stack">
          <input name="nome" placeholder="Nome" required>
          <div class="grid4">
            <input name="kcal" placeholder="kcal" inputmode="decimal">
            <input name="p" placeholder="Prot" inputmode="decimal">
            <input name="h" placeholder="Hidr" inputmode="decimal">
            <input name="g" placeholder="Gord" inputmode="decimal">
          </div>
          <button>Guardar alimento</button>
        </form>
      </details>`;
  }

  function vObjetivos() {
    const o = dados.objetivos;
    return `<section class="card"><h2>Objetivos diários</h2>
      <form data-form="objetivos" class="stack">
        <label>Calorias (kcal)<input name="kcal" inputmode="decimal" value="${esc(o.kcal)}"></label>
        <label>Proteína (g)<input name="p" inputmode="decimal" value="${esc(o.p)}"></label>
        <label>Hidratos (g)<input name="h" inputmode="decimal" value="${esc(o.h)}"></label>
        <label>Gordura (g)<input name="g" inputmode="decimal" value="${esc(o.g)}"></label>
        <button>Guardar objetivos</button>
      </form></section>`;
  }

  function vCompras() {
    const porComprar = partilhado.compras.filter((c) => !c.feito).length;
    return `<section class="card"><h2>${emo('📝')} Lista de compras · ${porComprar} por comprar</h2>
      <form data-form="compra" class="row"><input name="item" placeholder="Ex.: frango, aveia, banana" required>
        <button>Adicionar</button></form>
      <ul class="lista">${partilhado.compras.map((c, i) => `<li>
        <label class="check"><input type="checkbox" data-check="${i}" ${c.feito ? 'checked' : ''}>
        <span class="${c.feito ? 'riscado' : ''}">${esc(c.nome)}</span></label>
        <button class="x" data-action="rem-compra" data-i="${i}" aria-label="Remover">×</button></li>`).join('')
        || '<li class="muted">Lista vazia</li>'}</ul>
      <div class="chips">
        ${partilhado.compras.length ? `<button type="button" data-action="copiar-compras">${emo('📋')} Copiar lista</button>` : ''}
        ${partilhado.compras.some((c) => c.feito) ? `<button type="button" data-action="limpar-compras">${emo('🧹')} Limpar comprados</button>` : ''}
      </div>
    </section>
    <section class="card"><h2>${emo('🏪')} Lojas</h2>
      <div class="chips">
        <a class="chip-link" href="https://www.continente.pt" target="_blank" rel="noopener">Continente</a>
        <a class="chip-link" href="https://www.pingodoce.pt" target="_blank" rel="noopener">Pingo Doce</a>
        <a class="chip-link" href="https://www.auchan.pt" target="_blank" rel="noopener">Auchan</a>
      </div>
    </section>`;
  }

  // Ícones de linha para as listas de definições
  const IC = {
    pessoa: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
    cadeado: svg('<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
    paleta: svg('<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'),
    casa: svg('<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    sino: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
    relogio: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    alvo: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
    peso: svg('<path d="M6 20h12l-2-12H8z"/><circle cx="12" cy="5" r="2"/>'),
    guardar: svg('<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>'),
    telemovel: svg('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    sair: svg('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>')
  };
  const VERSAO = 'v31';
  // Ecrãs de definições e para onde volta a seta
  const DEF_ECRAS = {
    definicoes: { titulo: 'Definições', volta: 'perfil' },
    'def-perfil': { titulo: 'Foto e nome', volta: 'definicoes' },
    'def-conta': { titulo: 'Conta e segurança', volta: 'definicoes' },
    'def-objetivos': { titulo: 'Objetivos diários', volta: 'definicoes' },
    'def-instalar': { titulo: 'Instalar a app', volta: 'definicoes' }
  };
  // Uma linha da lista: ícone, texto (e subtítulo), valor à direita e seta ou interruptor
  function linhaDef({ ic, texto, sub = '', valor = '', acao = '', dados = '', interruptor = null, extra = '', classe = '' }) {
    const direita = interruptor !== null
      ? `<span class="interruptor ${interruptor ? 'on' : ''}" aria-hidden="true"><i></i></span>`
      : `${extra}${valor ? `<span class="def-valor">${valor}</span>` : ''}${acao ? '<span class="def-seta">›</span>' : ''}`;
    return `<button type="button" class="def-linha-l ${classe}" ${acao ? `data-action="${acao}" ${dados}` : 'disabled'} ${interruptor !== null ? `aria-pressed="${interruptor}"` : ''}>
      <span class="def-ic">${ic}</span><span class="def-txt">${texto}${sub ? `<small>${sub}</small>` : ''}</span>${direita}</button>`;
  }
  const grupoDef = (rotulo, linhas) => `${rotulo ? `<p class="def-grupo">${rotulo}</p>` : ''}<section class="def-cartao">${linhas.join('')}</section>`;

  // Perfil (abre ao tocar no avatar): quem és e os teus objetivos; as definições estão no ⚙️
  function vPerfil() {
    const o = dados.objetivos;
    return `
      <section class="card perfil-topo">
        ${avatar(espaco, 'gd')}
        <h2 class="titulo">${esc(nomeDe(espaco))}</h2>
        <button type="button" class="ghost" data-action="ir" data-t="def-perfil">${emo('✏️')} Editar foto e nome</button>
      </section>
      <section class="card"><h2>${emo('🎯')} Corpo e objetivo</h2>
        <form data-form="perfil" class="stack">
          <label>Peso atual (kg)<input name="pesoAtual" inputmode="decimal" value="${esc(o.pesoAtual)}"></label>
          <label>Peso-alvo (kg)<input name="pesoAlvo" inputmode="decimal" value="${esc(o.pesoAlvo)}"></label>
          <label>Objetivo<textarea name="objetivo" rows="3">${esc(o.objetivo)}</textarea></label>
          <button>Guardar</button>
        </form>
      </section>
      ${vObjetivos()}`;
  }

  // Definições: lista agrupada, no estilo de uma app de definições
  function vDefinicoes() {
    const atual = document.documentElement.dataset.tema;
    const notif = localStorage.getItem('notif') === '1';
    const abertura = localStorage.getItem('abertura') !== '0';
    const bloqueio = localStorage.getItem('bloqueio_min') || '1';
    const bio = !!localStorage.getItem('bio');
    const o = dados.objetivos;
    const outro = espaco === 'João' ? 'Daniela' : 'João';
    return `
      ${grupoDef('Conta', [
        linhaDef({ ic: IC.pessoa, texto: 'Foto e nome', acao: 'ir', dados: 'data-t="def-perfil"', extra: avatar(espaco, 'pq'), valor: esc(nomeDe(espaco)) }),
        linhaDef({ ic: IC.cadeado, texto: 'Conta e segurança', acao: 'ir', dados: 'data-t="def-conta"', valor: bio ? 'PIN, impressão digital' : 'Palavra-passe, PIN' })
      ])}
      ${grupoDef('Aspeto', [
        `<div class="def-linha-l"><span class="def-ic">${IC.paleta}</span><span class="def-txt">Tema</span>
          <span class="bolas-tema">${TEMAS.map(([k, l, f, a]) => `<button type="button" data-action="tema" data-t="${k}" class="${atual === k ? 'on' : ''}" aria-label="${l}" style="background:linear-gradient(135deg, ${f} 50%, ${a} 50%)"></button>`).join('')}</span></div>`,
        linhaDef({ ic: IC.casa, texto: 'Ecrã de abertura', sub: 'A casa e "onde o amor vive" ao abrir', acao: 'definicao', dados: `data-k="abertura" data-v="${abertura ? '0' : '1'}"`, interruptor: abertura })
      ])}
      ${grupoDef('Treino e refeições', [
        linhaDef({ ic: IC.alvo, texto: 'Objetivos diários', acao: 'ir', dados: 'data-t="def-objetivos"', valor: `${o.kcal} kcal` }),
        linhaDef({ ic: IC.peso, texto: 'Corpo e objetivo', acao: 'ir', dados: 'data-t="perfil"', valor: o.pesoAtual ? `${esc(o.pesoAtual)} kg` : '' })
      ])}
      ${grupoDef('Notificações', [
        linhaDef({ ic: IC.sino, texto: 'Mensagens do chat', sub: `Quando ${esc(nomeDe(outro))} te escreve, com a app aberta ou em segundo plano`, acao: 'notificacoes', interruptor: notif })
      ])}
      ${grupoDef('Segurança', [
        linhaDef({ ic: IC.relogio, texto: 'Bloquear a app depois de', acao: 'ciclo-bloqueio', valor: `${bloqueio} min` })
      ])}
      ${grupoDef('Dados', [
        linhaDef({ ic: IC.guardar, texto: 'Cópia para guardar', sub: 'Um ficheiro com tudo o que é teu', acao: 'exportar' }),
        linhaDef({ ic: IC.telemovel, texto: 'Instalar a app', acao: 'ir', dados: 'data-t="def-instalar"' }),
        linhaDef({ ic: IC.info, texto: 'Versão', valor: VERSAO })
      ])}
      ${grupoDef('', [linhaDef({ ic: IC.sair, texto: 'Terminar sessão', acao: 'trocar', classe: 'perigo' })])}`;
  }

  function vDefPerfil() {
    const temFoto = !!(perfis[espaco] && perfis[espaco].foto);
    return `<section class="card perfil-topo">${avatar(espaco, 'gd')}<h2 class="titulo">${esc(nomeDe(espaco))}</h2></section>
      <section class="card">
        <form data-form="editar-perfil" class="stack">
          <label>Foto de perfil <input type="file" name="foto" accept="image/*"></label>
          ${temFoto ? '<button type="button" class="ghost" data-action="remover-foto">Voltar ao avatar ilustrado</button>' : ''}
          <label>Nome a mostrar <input name="nomeVisivel" maxlength="40" placeholder="${esc(espaco)}" value="${esc((perfis[espaco] && perfis[espaco].nomeVisivel) || '')}"></label>
          <button>Guardar</button>
        </form>
        <p class="muted" style="font-size:13px">A foto e o nome também aparecem no telemóvel de ${esc(nomeDe(espaco === 'João' ? 'Daniela' : 'João'))}.</p>
      </section>`;
  }

  function vDefConta() {
    return `<section class="card"><h2>${emo('🔑')} Palavra-passe do perfil</h2>
        <form data-form="mudar-senha" class="stack">
          <input type="password" name="senhaAtual" placeholder="Palavra-passe atual" autocomplete="current-password" required>
          <input type="password" name="senhaNova" placeholder="Nova palavra-passe (mín. 6)" autocomplete="new-password" minlength="6" required>
          <input type="password" name="senhaNova2" placeholder="Repete a nova" autocomplete="new-password" minlength="6" required>
          <button>Mudar palavra-passe</button>
        </form>
      </section>
      ${cardSeguranca()}`;
  }

  // ---------- Agenda partilhada ----------
  // Rubricas das despesas. Fixas: casa, ginásio, carro. Variáveis: as restantes.
  // "chaves" são palavras da descrição que escolhem a rubrica automaticamente.
  const RUBRICAS_BASE = [
    { nome: 'Casa', emo: '🏠', tipo: 'fixa', chaves: ['luz', 'agua', 'gas', 'renda', 'meo', 'internet', 'condominio', 'edp', 'epal', 'nos', 'vodafone'] },
    { nome: 'Ginásio', emo: '💪', tipo: 'fixa', chaves: ['gym', 'ginasio', 'fitness', 'muay'] },
    { nome: 'Carro', emo: '🚗', tipo: 'fixa', chaves: ['combustivel', 'gasolina', 'gasoleo', 'via verde', 'portagem', 'seguro', 'oficina', 'estacionamento', 'galp', 'repsol', 'carro'] },
    { nome: 'Supermercado', emo: '🛒', tipo: 'variavel', chaves: ['supermercado', 'continente', 'pingo doce', 'auchan', 'lidl', 'aldi', 'minipreco', 'mercadona', 'comida', 'mercearia', 'talho', 'fruta'] },
    { nome: 'Refeições', emo: '🍽️', tipo: 'variavel', chaves: ['coverflex', 'restaurante', 'jantar', 'almoco', 'uber eats', 'glovo', 'bolt food', 'take away'] },
    { nome: 'Café', emo: '☕', tipo: 'variavel', chaves: ['nespresso', 'cafe', 'pastelaria'] },
    { nome: 'Compras', emo: '🛍️', tipo: 'variavel', chaves: ['compras', 'zara', 'amazon', 'roupa', 'ikea', 'worten', 'fnac', 'primark', 'decathlon'] },
    { nome: 'Saúde', emo: '🩺', tipo: 'variavel', chaves: ['farmacia', 'medico', 'consulta', 'dentista', 'analises'] },
    { nome: 'Lazer', emo: '🎬', tipo: 'variavel', chaves: ['cinema', 'netflix', 'spotify', 'viagem', 'hotel', 'concerto', 'bilhete'] },
    { nome: 'Outros', emo: '🧾', tipo: 'variavel', chaves: [] }
  ];
  // Rubricas da app mais as que criarem (guardadas nas despesas partilhadas). "Outros" fica sempre no fim.
  const rubricas = () => {
    const extra = (contas.categorias || []).filter((c) => c && c.nome && !RUBRICAS_BASE.some((b) => b.nome === c.nome));
    return [...RUBRICAS_BASE.slice(0, -1), ...extra.map((c) => ({ ...c, chaves: [] })), RUBRICAS_BASE[RUBRICAS_BASE.length - 1]];
  };
  const rubrica = (nome) => rubricas().find((r) => r.nome === nome) || RUBRICAS_BASE[RUBRICAS_BASE.length - 1];
  // Despesas antigas, gravadas com as categorias anteriores, passam para a rubrica equivalente.
  const ANTIGAS = { 'Alimentação': 'Supermercado', 'Comida': 'Supermercado', 'Transportes': 'Carro', 'Subscrições e serviços': 'Casa', 'Telecomunicações': 'Casa' };
  const rubricaDe = (x) => rubrica(ANTIGAS[x.categoria] || x.categoria).nome;
  // Escolhe a rubrica pela descrição: primeiro o que já usaram antes para a mesma descrição, depois as palavras-chave.
  function autoRubrica(descricao) {
    const d = semAcento(descricao);
    if (!d) return '';
    const aprendida = (contas.aprendidas || {})[d];
    if (aprendida && rubricas().some((r) => r.nome === aprendida)) return aprendida;
    const r = rubricas().find((x) => x.chaves.some((k) => d.includes(k)) || semAcento(x.nome) === d);
    return r ? r.nome : '';
  }
  const DESPESAS_FREQUENTES = ['Supermercado', 'Coverflex', 'Nespresso', 'Meo', 'Luz', 'Água', 'Gás', 'Ginásio', 'Combustível', 'Via Verde'];
  let filtroRubrica = '';
  let subDesp = 'despesas'; // 'despesas' ou 'conjunta'
  let maisAberto = false;              // folha do botão +
  let agMes = hoje().slice(0, 7);      // mês do calendário da agenda
  let agDia = '';                      // dia escolhido no calendário
  let chat = JSON.parse(localStorage.getItem('cache:chat') || '[]');
  const eur = (v) => (Math.round((Number(v) || 0) * 100) / 100).toFixed(2).replace('.', ',') + ' €';

  function segRefeicoes() {
    return segmentado('sub-ref', subRef, [['diario', emo('📓') + ' Diário'], ['receitas', emo('👩‍🍳') + ' Receitas']]);
  }

  const NOMES_MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  // Calendário do mês: um ponto nos dias com eventos; tocar num dia mostra o que está marcado.
  function calendario(ev) {
    const [a, m] = agMes.split('-').map(Number);
    const inicio = (new Date(a, m - 1, 1).getDay() + 6) % 7;
    const nDias = new Date(a, m, 0).getDate();
    const conta = {};
    ev.forEach((e) => { conta[e.data] = (conta[e.data] || 0) + 1; });
    let cel = '<span></span>'.repeat(inicio);
    for (let d = 1; d <= nDias; d++) {
      const iso = `${agMes}-${String(d).padStart(2, '0')}`;
      cel += `<button type="button" data-action="ag-dia" data-d="${iso}" class="dia-cal ${iso === hoje() ? 'hoje' : ''} ${iso === agDia ? 'sel' : ''}">${d}${conta[iso] ? '<i></i>' : ''}</button>`;
    }
    return `<section class="card"><div class="cal-topo">
        <button type="button" class="x" data-action="ag-mes" data-d="-1" aria-label="Mês anterior">‹</button>
        <b>${NOMES_MES[m - 1]} ${a}</b>
        <button type="button" class="x" data-action="ag-mes" data-d="1" aria-label="Mês seguinte">›</button></div>
      <div class="cal">${DIAS.map((x) => `<small>${x.slice(0, 1)}</small>`).join('')}${cel}</div></section>`;
  }

  // ---------- Chat interno ----------
  const lidoAte = () => Number(localStorage.getItem('chatLido:' + espaco) || 0);
  const naoLidas = () => chat.filter((m) => m.id > lidoAte() && m.de !== espaco).length;
  function marcarLido() { if (chat.length) localStorage.setItem('chatLido:' + espaco, chat[chat.length - 1].id); }
  async function lerChat() {
    try {
      const ult = chat.length ? chat[chat.length - 1].id : 0;
      const r = await api('/api/chat?depois=' + ult);
      if (!r.ok) return false;
      const novas = await r.json();
      if (!Array.isArray(novas) || !novas.length) return false;
      const primeira = !chat.length;
      chat = [...chat, ...novas].slice(-300);
      localStorage.setItem('cache:chat', JSON.stringify(chat));
      const doOutro = novas.filter((m) => m.de !== espaco && m.id > lidoAte());
      if (!primeira && doOutro.length) avisar(doOutro);
      return true;
    } catch (e) { return false; }
  }
  // Atualiza só a lista de mensagens e o contador, sem redesenhar o ecrã (não perde o que estás a escrever).
  async function atualizarChat() {
    if (!(await lerChat())) return;
    const l = $('#chat-lista');
    if (tab === 'chat' && l) { l.innerHTML = bolhas(); l.scrollTop = l.scrollHeight; marcarLido(); }
    const b = $('#chat-badge');
    if (b) { const n = tab === 'chat' ? 0 : naoLidas(); b.textContent = n; b.hidden = !n; }
  }
  function bolhas() {
    let dia = '';
    return chat.map((m) => {
      const d = new Date(m.criado);
      const iso = d.toLocaleDateString('en-CA');
      const sep = iso !== dia ? `<div class="chat-dia">${iso === hoje() ? 'Hoje' : `${d.getDate()} ${NOMES_MES[d.getMonth()].slice(0, 3).toLowerCase()}`}</div>` : '';
      dia = iso;
      const eu = m.de === espaco;
      return `${sep}<div class="bolha ${eu ? 'eu' : ''}">${eu ? '' : avatar(m.de, 'pq')}<div><p>${esc(m.texto)}</p><small>${d.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}</small></div></div>`;
    }).join('');
  }
  function vChat() {
    return `<section class="card chat">
        <div id="chat-lista" class="chat-lista">${bolhas() || `<p class="muted centro">${emo('💌')} Ainda sem mensagens. Escreve a primeira!</p>`}</div>
        <form data-form="chat" class="chat-form"><input name="texto" placeholder="Escreve uma mensagem" autocomplete="off" maxlength="2000">
          <button aria-label="Enviar">➤</button></form>
      </section>`;
  }

  // ---------- Perfil: foto, nome, palavra-passe ----------
  // Reduz a foto para 256×256 (recorte ao centro), para ficar leve e sincronizar depressa.
  function reduzirFoto(ficheiro) {
    return new Promise((ok, falha) => {
      const img = new Image();
      const url = URL.createObjectURL(ficheiro);
      img.onload = () => {
        const lado = Math.min(img.width, img.height);
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 256, 256);
        URL.revokeObjectURL(url);
        ok(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => { URL.revokeObjectURL(url); falha(new Error('imagem')); };
      img.src = url;
    });
  }
  function guardarPerfil(campos, msg) {
    api('/api/perfil', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(campos) })
      .then(async (r) => {
        const j = await r.json().catch(() => ({}));
        if (!r.ok) return toast(j.erro || 'Não foi possível guardar.');
        await lerPerfis();
        render();
        toast(msg);
      })
      .catch(() => toast('Sem ligação. Tenta outra vez quando tiveres internet.'));
  }

  // ---------- Notificações (mensagens novas, enquanto a app está aberta ou em segundo plano) ----------
  async function ativarNotificacoes() {
    if (localStorage.getItem('notif') === '1') { localStorage.setItem('notif', '0'); render(); return toast('Avisos desligados.'); }
    if (!('Notification' in window)) return toast('Este telemóvel não permite avisos nesta app.');
    const p = await Notification.requestPermission();
    if (p !== 'granted') return toast('Os avisos foram recusados nas definições do telemóvel.');
    localStorage.setItem('notif', '1');
    render();
    toast('Avisos ligados.');
  }
  function avisar(msgs) {
    if (localStorage.getItem('notif') !== '1' || !('Notification' in window) || Notification.permission !== 'granted') return;
    if (!document.hidden && tab === 'chat') return;
    const ultima = msgs[msgs.length - 1];
    const titulo = msgs.length > 1 ? `${msgs.length} mensagens de ${nomeDe(ultima.de)}` : `Mensagem de ${nomeDe(ultima.de)}`;
    navigator.serviceWorker && navigator.serviceWorker.ready
      .then((reg) => reg.showNotification(titulo, { body: ultima.texto.slice(0, 120), icon: `icons/${document.documentElement.dataset.tema || 'azul-claro'}/icon-192.png`, tag: 'chat' }))
      .catch(() => {});
  }

  // ---------- Botão + (adicionar rapidamente) ----------
  const OPCOES_MAIS = [
    ['despesa', '💶', 'Despesa', 'despesas', '[data-form="despesa"] [name=descricao]'],
    ['compra', '🛒', 'Compras', 'compras', '[data-form="compra"] [name=item]'],
    ['evento', '📅', 'Evento', 'agenda', '[data-form="evento"] [name=titulo]'],
    ['alimento', '🍽️', 'Refeição', 'refeicoes', '[data-pesquisa]'],
    ['treino', '✅', 'Treino feito', 'treino', '[data-form="feito"] [name=notas]'],
    ['mensagem', '💬', 'Mensagem', 'chat', '[data-form="chat"] [name=texto]']
  ];
  function folhaMais() {
    return `<div class="folha-fundo" data-action="fechar-mais"></div>
      <div class="folha" role="dialog" aria-label="Adicionar"><div class="folha-pega"></div>
        <h2>O que queres adicionar?</h2>
        <div class="folha-grelha">${OPCOES_MAIS.map(([k, e, l]) => `<button type="button" data-action="mais-ir" data-o="${k}">${emo(e)}<span>${l}</span></button>`).join('')}</div>
      </div>`;
  }

  function vAgenda() {
    const hojeIso = hoje();
    const ev = (agenda.eventos || []).slice().sort((a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || '')));
    const futuros = ev.filter((e) => e.data >= hojeIso);
    const passados = ev.filter((e) => e.data < hojeIso).reverse();
    const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const quemAv = (q) => q === 'Ambos' ? ambos('pq') : avatar(q, 'pq');
    const item = (e) => `<li class="evento"><div class="ev-hora"><b>${Number(String(e.data).slice(8))} ${MESES[Number(String(e.data).slice(5, 7)) - 1] || ''}</b><small>${esc(e.hora || '')}</small></div>
      <div class="ev-card"><div><b>${esc(e.titulo)}</b>${e.local ? `<br><small class="muted">${emo('📍')} ${esc(e.local)}</small>` : ''}${e.notas ? `<br><small class="muted">${esc(e.notas)}</small>` : ''}</div>
        <span class="rubrica">${quemAv(e.quem)}<button class="x" data-action="rem-evento" data-id="${esc(e.id)}" aria-label="Remover">×</button></span></div></li>`;
    const doDia = agDia ? ev.filter((e) => e.data === agDia) : [];
    return `${calendario(ev)}
      ${agDia ? `<section class="card"><h2>${emo('📌')} ${Number(agDia.slice(8))} ${MESES[Number(agDia.slice(5, 7)) - 1]}</h2>
        <ul class="linha-tempo">${doDia.map(item).join('') || '<li class="muted">Nada marcado neste dia. Usa o formulário em baixo para adicionar.</li>'}</ul></section>` : ''}
      <section class="card"><h2>${emo('🗓️')} Próximos</h2>
        <ul class="linha-tempo">${futuros.map(item).join('') || '<li class="muted">Sem eventos marcados</li>'}</ul></section>
      ${passados.length ? `<details class="card"><summary><b>Passados</b></summary><ul class="linha-tempo">${passados.map(item).join('')}</ul></details>` : ''}
      <section class="card"><h2>${emo('➕')} Nova entrada</h2>
      <form data-form="evento" class="stack">
        <input name="titulo" placeholder="Título" required>
        <div class="row"><input name="data" type="date" value="${agDia || hojeIso}" required><input name="hora" type="time"></div>
        <div class="row"><input name="local" placeholder="Local (opcional)"><select name="quem"><option>Ambos</option><option value="João">${esc(nomeDe('João'))}</option><option value="Daniela">${esc(nomeDe('Daniela'))}</option></select></div>
        <textarea name="notas" rows="2" placeholder="Notas (opcional)"></textarea>
        <button>Adicionar à agenda</button>
      </form></section>`;
  }

  // ---------- Despesas partilhadas ----------
  const CONJUNTA = 'Conta conjunta';
  // Saldo positivo: Daniela deve a João. Negativo: João deve a Daniela.
  // Só contam as despesas pagas por um e divididas pelos 2. As pagas pela conta conjunta não mexem no saldo.
  function saldoContas(itens, acertos) {
    let s = 0;
    (itens || []).forEach((x) => {
      if (!x.dividir || x.pagou === CONJUNTA) return;
      const metade = num(x.valor) / 2;
      s += x.pagou === 'João' ? metade : -metade;
    });
    (acertos || []).forEach((a) => { s += a.de === 'Daniela' ? -num(a.valor) : num(a.valor); });
    return s;
  }

  function segDespesas() {
    return segmentado('sub-desp', subDesp, [['despesas', emo('🧾') + ' Despesas'], ['conjunta', emo('🏦') + ' Conta conjunta']]);
  }

  function vDespesas() {
    const itens = contas.itens || [];
    const doMes = itens.filter((x) => String(x.data).slice(0, 7) === mesDespesas).sort((a, b) => String(b.data).localeCompare(String(a.data)));
    const total = doMes.reduce((s, x) => s + num(x.valor), 0);
    const porCat = rubricas().map((r) => [r, doMes.filter((x) => rubricaDe(x) === r.nome).reduce((s, x) => s + num(x.valor), 0)])
      .filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const fixas = porCat.filter(([r]) => r.tipo === 'fixa');
    const variaveis = porCat.filter(([r]) => r.tipo !== 'fixa');
    const soma = (l) => l.reduce((s, [, v]) => s + v, 0);
    if (filtroRubrica && !porCat.some(([r]) => r.nome === filtroRubrica)) filtroRubrica = '';
    const visiveis = doMes.filter((x) => !filtroRubrica || rubricaDe(x) === filtroRubrica);
    const s = saldoContas(itens, contas.acertos);
    const emDia = Math.abs(s) < 0.005;
    const saldoTxt = emDia ? 'Estão em dia.' : s > 0 ? `${esc(nomeDe('Daniela'))} deve ${eur(s)} a ${esc(nomeDe('João'))}.` : `${esc(nomeDe('João'))} deve ${eur(-s)} a ${esc(nomeDe('Daniela'))}.`;
    const devedor = s > 0 ? 'Daniela' : 'João';
    const linhas = (l) => l.map(([r, v]) => `<li><span class="rubrica">${emo(r.emo)}<span>${esc(r.nome)}</span></span><span>${eur(v)} · ${Math.round(v / total * 100)}%</span></li>`).join('');
    const extra = (contas.categorias || []);
    const divisao = (x) => x.pagou === CONJUNTA ? 'conta conjunta' : (x.dividir ? 'dividida pelos 2' : `só ${esc(nomeDe(x.pagou))}`);
    return `
      <div class="row"><label>Mês <input type="month" data-mes value="${esc(mesDespesas)}"></label></div>
      <section class="card"><h2>${emo('📊')} Gasto este mês</h2>
        <p class="valor-grande">${eur(total)}</p>
        ${total > 0 ? `<div class="pilha">${porCat.map(([, v], i) => `<span style="width:${(v / total * 100).toFixed(1)}%;opacity:${Math.max(0.25, 1 - i * 0.12).toFixed(2)}"></span>`).join('')}</div>` : ''}
        ${porCat.length ? `
          <div class="row" style="margin:6px 0"><b>${emo('📌')} Fixas</b><b>${eur(soma(fixas))}</b></div>
          <ul class="lista">${linhas(fixas) || '<li class="muted">Sem despesas fixas neste mês</li>'}</ul>
          <div class="row" style="margin:6px 0"><b>${emo('🔄')} Variáveis</b><b>${eur(soma(variaveis))}</b></div>
          <ul class="lista">${linhas(variaveis) || '<li class="muted">Sem despesas variáveis neste mês</li>'}</ul>`
          : '<p class="muted">Sem despesas neste mês.</p>'}
      </section>
      <section class="card"><h2>${emo('⚖️')} Saldo entre os dois</h2>
        <p><b>${saldoTxt}</b></p>
        ${emDia ? '' : `<button data-action="acertar" data-de="${devedor}" data-valor="${Math.abs(s).toFixed(2)}">Registar acerto de ${eur(Math.abs(s))}</button>`}
      </section>
      <section class="card"><h2>${emo('➕')} Nova despesa</h2>
        <div class="chips">${DESPESAS_FREQUENTES.map((d) => `<button type="button" data-action="frequente" data-d="${esc(d)}">${esc(d)}</button>`).join('')}</div>
        <form data-form="despesa" class="stack">
          <input name="descricao" placeholder="Descrição (ex.: Continente, Luz, Ginásio)" required autocomplete="off">
          <div class="row"><input name="valor" inputmode="decimal" placeholder="Valor (€)" required><input name="data" type="date" value="${hoje()}" required></div>
          <label>Rubrica <small class="muted">(escolhida pela descrição, podes mudar)</small>
            <select name="categoria">${rubricas().map((r) => `<option value="${esc(r.nome)}">${r.emo} ${esc(r.nome)} · ${r.tipo === 'fixa' ? 'fixa' : 'variável'}</option>`).join('')}</select></label>
          <label>Quem pagou <select name="pagou"><option value="João">${esc(nomeDe('João'))}</option><option value="Daniela">${esc(nomeDe('Daniela'))}</option><option>${CONJUNTA}</option></select></label>
          <div class="chips">
            <label class="check"><input type="radio" name="divisao" value="dividir" checked> Dividida pelos 2</label>
            <label class="check"><input type="radio" name="divisao" value="so"> Só de quem pagou</label>
          </div>
          <button>Adicionar despesa</button>
        </form>
      </section>
      <section class="card"><h2>${emo('🧾')} Lista do mês</h2>
        ${porCat.length > 1 ? `<div class="chips"><button type="button" data-action="filtro-rubrica" data-r="" class="${filtroRubrica ? '' : 'on'}">Todas</button>${porCat.map(([r]) => `<button type="button" data-action="filtro-rubrica" data-r="${esc(r.nome)}" class="${filtroRubrica === r.nome ? 'on' : ''}">${emo(r.emo)} ${esc(r.nome)}</button>`).join('')}</div>` : ''}
        <ul class="lista">${visiveis.map((x) => `<li><span class="rubrica">${emo(rubrica(rubricaDe(x)).emo)}<span><b>${esc(x.descricao)}</b><br><small>${esc(x.data)} · ${esc(rubricaDe(x))} · ${divisao(x)}</small></span></span>
          <span class="rubrica">${x.pagou === CONJUNTA ? emo('🏦') : avatar(x.pagou, 'pq')} ${eur(x.valor)} <button class="x" data-action="rem-despesa" data-id="${esc(x.id)}" aria-label="Remover">×</button></span></li>`).join('') || '<li class="muted">Sem despesas neste mês</li>'}</ul>
      </section>
      <details class="card"><summary>${emo('🏷️')} Rubricas</summary>
        <p class="muted">Fixas: ${RUBRICAS_BASE.filter((r) => r.tipo === 'fixa').map((r) => r.nome).join(', ')}${extra.filter((c) => c.tipo === 'fixa').map((c) => ', ' + esc(c.nome)).join('')}. As restantes são variáveis.</p>
        ${extra.length ? `<ul class="lista">${extra.map((c, i) => `<li><span class="rubrica">${emo(c.emo || '🏷️')}<span>${esc(c.nome)} · ${c.tipo === 'fixa' ? 'fixa' : 'variável'}</span></span>
          <button class="x" data-action="rem-rubrica" data-i="${i}" aria-label="Remover">×</button></li>`).join('')}</ul>` : ''}
        <form data-form="rubrica" class="stack">
          <div class="row"><input name="emo" placeholder="Emoji" maxlength="4" style="max-width:90px"><input name="nome" placeholder="Nova rubrica (ex.: Casamento)" required></div>
          <select name="tipo"><option value="variavel">Variável</option><option value="fixa">Fixa</option></select>
          <button>Adicionar rubrica</button>
        </form>
      </details>`;
  }

  // Conta conjunta: depósitos dos dois, pagamentos, despesas pagas pela conta e poupança.
  function vConjunta() {
    const c = contas.conjunta || {};
    const mov = (c.movimentos || []).slice().sort((a, b) => String(b.data).localeCompare(String(a.data)));
    const somaTipo = (t, quem) => mov.filter((m) => m.tipo === t && (!quem || m.quem === quem)).reduce((s, m) => s + num(m.valor), 0);
    const pagasPelaConta = (contas.itens || []).filter((x) => x.pagou === CONJUNTA).reduce((s, x) => s + num(x.valor), 0);
    const poupanca = somaTipo('para-poupanca') - somaTipo('da-poupanca');
    const saldo = somaTipo('deposito') - somaTipo('pagamento') - poupanca - pagasPelaConta;
    const p = c.poupanca || {};
    const objetivo = num(p.objetivo);
    const pct = objetivo ? Math.min(100, Math.round(poupanca / objetivo * 100)) : 0;
    const NOMES = { deposito: 'Depósito', pagamento: 'Pagamento', 'para-poupanca': 'Para a poupança', 'da-poupanca': 'Da poupança' };
    const EMOS = { deposito: '⬇️', pagamento: '⬆️', 'para-poupanca': '🐷', 'da-poupanca': '↩️' };
    return `
      <section class="card"><h2>${emo('🏦')} Conta conjunta</h2>
        <p class="muted">Saldo disponível</p>
        <p class="valor-grande">${eur(saldo)}</p>
        <div class="row" style="margin:6px 0">
          <span class="rubrica">${avatar('João', 'pq')} <small class="muted">${esc(nomeDe('João'))} depositou ${eur(somaTipo('deposito', 'João'))}</small></span>
          <span class="rubrica">${avatar('Daniela', 'pq')} <small class="muted">${esc(nomeDe('Daniela'))} depositou ${eur(somaTipo('deposito', 'Daniela'))}</small></span>
        </div>
        ${pagasPelaConta ? `<p class="muted">Despesas pagas pela conta: ${eur(pagasPelaConta)}</p>` : ''}
      </section>
      <section class="card"><h2>${emo('🐷')} Poupança${p.nome ? ': ' + esc(p.nome) : ''}</h2>
        <p class="valor-grande" style="font-size:28px">${eur(poupanca)}${objetivo ? ` <small class="muted" style="font-size:15px;font-family:Fraunces, serif">de ${eur(objetivo)}</small>` : ''}</p>
        ${objetivo ? `<div class="trilho"><i style="width:${pct}%"></i></div><p class="muted">${pct}% do objetivo</p>` : ''}
        <details><summary><b>Definir objetivo</b></summary>
          <form data-form="poupanca" class="stack" style="margin-top:10px">
            <input name="nome" placeholder="Para quê? (ex.: Viagem, Casa)" value="${esc(p.nome || '')}">
            <input name="objetivo" inputmode="decimal" placeholder="Objetivo (€)" value="${objetivo || ''}">
            <button>Guardar objetivo</button>
          </form>
        </details>
      </section>
      <section class="card"><h2>${emo('➕')} Novo movimento</h2>
        <form data-form="movimento" class="stack">
          <select name="tipo">${Object.entries(NOMES).map(([k, l]) => `<option value="${k}">${EMOS[k]} ${l}</option>`).join('')}</select>
          <div class="row"><input name="valor" inputmode="decimal" placeholder="Valor (€)" required><input name="data" type="date" value="${hoje()}" required></div>
          <div class="row"><input name="descricao" placeholder="Descrição (opcional)"><select name="quem"><option value="João">${esc(nomeDe('João'))}</option><option value="Daniela">${esc(nomeDe('Daniela'))}</option></select></div>
          <button>Adicionar movimento</button>
        </form>
        <p class="muted">Para uma despesa paga pela conta, usa "Quem pagou: Conta conjunta" em Despesas.</p>
      </section>
      <section class="card"><h2>${emo('🧾')} Movimentos</h2>
        <ul class="lista">${mov.map((m) => `<li><span class="rubrica">${emo(EMOS[m.tipo] || '•')}<span><b>${esc(NOMES[m.tipo] || m.tipo)}${m.descricao ? ' · ' + esc(m.descricao) : ''}</b><br><small>${esc(m.data)}${m.tipo === 'deposito' ? ' · ' + esc(nomeDe(m.quem)) : ''}</small></span></span>
          <span>${eur(m.valor)} <button class="x" data-action="rem-movimento" data-id="${esc(m.id)}" aria-label="Remover">×</button></span></li>`).join('') || '<li class="muted">Ainda sem movimentos. Quando abrirem a conta, registem aqui os depósitos.</li>'}</ul>
      </section>`;
  }

  function conteudo() {
    if (tab === 'treino') return vTreino();
    if (tab === 'refeicoes') return segRefeicoes() + (subRef === 'receitas' ? vReceitas() : vRefeicoes());
    if (tab === 'agenda') return vAgenda();
    if (tab === 'despesas') return segDespesas() + (subDesp === 'conjunta' ? vConjunta() : vDespesas());
    if (tab === 'perfil') return vPerfil();
    if (tab === 'definicoes') return vDefinicoes();
    if (tab === 'def-perfil') return vDefPerfil();
    if (tab === 'def-conta') return vDefConta();
    if (tab === 'def-objetivos') return vObjetivos();
    if (tab === 'def-instalar') return cardInstalar();
    if (tab === 'chat') return vChat();
    return vCompras();
  }

  function render() {
    const root = $('#root');
    if (!temPin()) { root.innerHTML = localStorage.getItem('acesso') !== '1' ? telaCodigo() : telaPin(); return; }
    if (!desbloqueado) { root.innerHTML = telaBloqueio(); return; }
    if (oferecerBio) { root.innerHTML = telaOfertaBio(); return; }
    if (!espaco) { root.innerHTML = telaEspaco(); return; }
    const abas = [['treino', 'Treino'], ['refeicoes', 'Refeições'], ['compras', 'Compras'], ['agenda', 'Agenda'], ['despesas', 'Despesas']];
    const botaoAba = ([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}" aria-label="${l}">${ICONES[k]}<span>${l}</span></button>`;
    const n = tab === 'chat' ? 0 : naoLidas();
    // Guarda o que estava a ser escrito no chat, para não se perder quando o ecrã é redesenhado.
    const campo = $('[data-form="chat"] [name=texto]');
    const textoChat = campo ? campo.value : '';
    const TITULOS = { chat: 'Mensagens', perfil: 'Perfil' };
    const titulo = TITULOS[tab] || (abas.find(([k]) => k === tab) || [, ''])[1];
    // Ecrãs de definições: título grande com seta para voltar (como numa app de definições)
    const def = DEF_ECRAS[tab];
    root.innerHTML = `
      ${def ? `<header class="topo topo-def"><button type="button" class="voltar" data-action="ir" data-t="${def.volta}" aria-label="Voltar">‹</button><h1>${def.titulo}</h1></header>` : `
      <header class="topo"><div><small>${saudacao()}, ${esc(nomeDe(espaco))} ${emo('👋')}</small><h1>${titulo}</h1></div>
        <div class="topo-dir">
          <button type="button" class="chat-btn ${tab === 'chat' ? 'on' : ''}" data-action="abrir-chat" aria-label="Mensagens">${emo('💬')}<span id="chat-badge" class="badge" ${n ? '' : 'hidden'}>${n}</span></button>
          ${tab === 'perfil'
            ? `<button type="button" class="chat-btn" data-action="ir" data-t="definicoes" aria-label="Definições">${emo('⚙️')}</button>`
            : `<button type="button" class="botao-avatar" data-action="ir" data-t="perfil" aria-label="Abrir o meu perfil">${avatar(espaco)}</button>`}
        </div>
      </header>`}
      <main>${conteudo()}</main>
      <nav class="tabs">${abas.slice(0, 3).map(botaoAba).join('')}<button type="button" class="mais ${maisAberto ? 'on' : ''}" data-action="mais" aria-label="Adicionar">+</button>${abas.slice(3).map(botaoAba).join('')}</nav>
      ${maisAberto ? folhaMais() : ''}`;
    if (textoChat) { const i = $('[data-form="chat"] [name=texto]'); if (i) i.value = textoChat; }
    if (tab === 'chat') { const l = $('#chat-lista'); if (l) l.scrollTop = l.scrollHeight; marcarLido(); }
  }

  // ---------- Eventos ----------
  async function onClick(e) {
    const t = e.target.closest('[data-tab]');
    if (t) { tab = t.dataset.tab; return render(); }
    const s = e.target.closest('[data-semana]');
    if (s) { dataSel = s.dataset.semana; return render(); }
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.dataset.action;
    if (a === 'escolher') { perfilEscolhido = b.dataset.nome; erroPerfil = ''; render(); return verRegistados(); }
    if (a === 'voltar-perfis') { perfilEscolhido = ''; erroPerfil = ''; return render(); }
    if (a === 'definicao') { localStorage.setItem(b.dataset.k, b.dataset.v); render(); return toast('Definição guardada.'); }
    if (a === 'notificacoes') return ativarNotificacoes();
    if (a === 'remover-foto') return guardarPerfil({ foto: '' }, 'Foto removida.');
    if (a === 'escolher-alimento') return escolherAlimento(b);
    if (a === 'sub-ref') { subRef = b.dataset.v; return render(); }
    if (a === 'filtro-rubrica') { filtroRubrica = b.dataset.r; return render(); }
    if (a === 'sub-desp') { subDesp = b.dataset.v; return render(); }
    if (a === 'ir') { tab = b.dataset.t; window.scrollTo(0, 0); return render(); }
    if (a === 'ciclo-bloqueio') {
      const ops = ['1', '5', '15', '30'];
      const atual = localStorage.getItem('bloqueio_min') || '1';
      localStorage.setItem('bloqueio_min', ops[(ops.indexOf(atual) + 1) % ops.length]);
      return render();
    }
    if (a === 'exportar') {
      const tudo = { exportado: new Date().toISOString(), perfil: espaco, pessoal: dados, compras: partilhado, agenda, despesas: contas };
      const url = URL.createObjectURL(new Blob([JSON.stringify(tudo, null, 2)], { type: 'application/json' }));
      const l = document.createElement('a');
      l.href = url; l.download = `couple-goals-${espaco === 'João' ? 'joao' : 'daniela'}-${hoje()}.json`;
      document.body.appendChild(l); l.click(); l.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return toast('Cópia guardada nas transferências.');
    }
    if (a === 'abrir-chat') { tab = 'chat'; render(); lerChat().then((h) => { if (h) atualizarChat(); }); return; }
    if (a === 'mais') { maisAberto = !maisAberto; return render(); }
    if (a === 'fechar-mais') { maisAberto = false; return render(); }
    if (a === 'mais-ir') {
      const op = OPCOES_MAIS.find((x) => x[0] === b.dataset.o);
      maisAberto = false;
      if (!op) return render();
      tab = op[3];
      if (tab === 'despesas') subDesp = 'despesas';
      if (tab === 'refeicoes') subRef = 'diario';
      if (op[0] === 'treino' || op[0] === 'alimento') dataSel = hoje();
      render();
      setTimeout(() => {
        const el = document.querySelector(op[4]);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); }
        else if (op[0] === 'treino') toast('O treino de hoje já está marcado.');
      }, 60);
      return;
    }
    if (a === 'ag-dia') { agDia = agDia === b.dataset.d ? '' : b.dataset.d; return render(); }
    if (a === 'ag-mes') {
      const d = new Date(agMes + '-01T12:00:00');
      d.setMonth(d.getMonth() + Number(b.dataset.d));
      agMes = d.toLocaleDateString('en-CA').slice(0, 7);
      agDia = '';
      return render();
    }
    if (a === 'frequente') {
      const form = document.querySelector('[data-form="despesa"]');
      if (form) { form.descricao.value = b.dataset.d; const r = autoRubrica(b.dataset.d); if (r) form.categoria.value = r; delete form.categoria.dataset.manual; form.valor.focus(); }
      return;
    }
    if (a === 'rem-rubrica') { (contas.categorias || []).splice(Number(b.dataset.i), 1); return gravarDoc('despesas', contas); }
    if (a === 'rem-movimento') {
      const c = contas.conjunta || {};
      c.movimentos = (c.movimentos || []).filter((m) => m.id !== b.dataset.id);
      contas.conjunta = c;
      return gravarDoc('despesas', contas);
    }
    if (a === 'rem-evento') { agenda.eventos = (agenda.eventos || []).filter((x) => x.id !== b.dataset.id); return gravarDoc('agenda', agenda); }
    if (a === 'rem-despesa') { contas.itens = (contas.itens || []).filter((x) => x.id !== b.dataset.id); return gravarDoc('despesas', contas); }
    if (a === 'acertar') {
      contas.acertos = contas.acertos || [];
      contas.acertos.push({ id: 'a' + Date.now(), data: hoje(), de: b.dataset.de, valor: num(b.dataset.valor) });
      gravarDoc('despesas', contas);
      return toast('Acerto registado.');
    }
    if (a === 'tecla') {
      if (pinDigitos.length < 6) pinDigitos += b.dataset.v;
      if (pinDigitos.length === 6) return processarPin();
      return render();
    }
    if (a === 'apagar') { pinDigitos = pinDigitos.slice(0, -1); return render(); }
    if (a === 'bio') {
      if (await desbloquearBiometria()) return entrar();
      return toast('Não foi possível confirmar a impressão digital.');
    }
    if (a === 'ativar-bio') { await registarBiometria(); oferecerBio = false; return render(); }
    if (a === 'sem-bio') { oferecerBio = false; return entrar(); }
    if (a === 'desativar-bio') { localStorage.removeItem('bio'); return render(); }
    if (a === 'bloquear') return bloquear();
    if (a === 'instalar' && instalar) {
      instalar.prompt();
      instalar = null;
      return render();
    }
    if (a === 'tema') {
      aplicarTema(b.dataset.t);
      return render();
    }
    if (a === 'trocar') {
      if (unsub) { unsub(); unsub = null; }
      api('/api/perfil/sair', { method: 'POST' }).catch(() => {});
      token = ''; localStorage.removeItem('token');
      perfilEscolhido = ''; espaco = null; localStorage.removeItem('espaco');
      return render();
    }
    if (a === 'desmarcar-treino') { delete dados.feitos[dataSel]; return mudar(); }
    if (a === 'repor-trocas') { if (dados.trocas) delete dados.trocas[semanaDe(dataSel)]; return mudar(); }
    if (a === 'rem-comida') {
      const lista = dados.refeicoes[dataSel] && dados.refeicoes[dataSel][b.dataset.refeicao];
      if (lista) lista.splice(Number(b.dataset.i), 1);
      return mudar();
    }
    if (a === 'rem-compra') { partilhado.compras.splice(Number(b.dataset.i), 1); return mudarPartilhado(); }
    if (a === 'limpar-compras') { partilhado.compras = partilhado.compras.filter((c) => !c.feito); return mudarPartilhado(); }
    if (a === 'copiar-compras') {
      const texto = partilhado.compras.map((c) => '- ' + c.nome).join('\n');
      navigator.clipboard.writeText(texto).then(
        () => toast('Lista copiada.'),
        () => toast('Não foi possível copiar.')
      );
      return;
    }
  }

  function onChange(e) {
    const t = e.target;
    if (t.matches('[data-filtro]')) return onFiltro(e);
    if (t.matches('[data-date]')) { dataSel = t.value || hoje(); return render(); }
    if (t.matches('[data-unidade]')) return atualizarUnidade(t.form);
    if (t.matches('[data-mes]')) { mesDespesas = t.value || hoje().slice(0, 7); return render(); }
    if (t.matches('[data-ex]')) {
      dados.checks = dados.checks || {};
      const m = { ...(dados.checks[dataSel] || {}) };
      m[t.dataset.ex] = t.checked;
      dados.checks[dataSel] = m;
      const total = exerciciosDe(idxPlano(diaIdx(dataSel), dataSel)).length;
      const feitos = Object.values(m).filter(Boolean).length;
      if (total && feitos === total && !dados.feitos[dataSel]) {
        dados.feitos[dataSel] = { notas: '', feitoEm: new Date().toISOString(), auto: true };
      }
      if (!t.checked && dados.feitos[dataSel] && dados.feitos[dataSel].auto) delete dados.feitos[dataSel];
      return mudar();
    }
    if (t.matches('[data-check]')) {
      const c = partilhado.compras[Number(t.dataset.check)];
      if (c) { c.feito = t.checked; mudarPartilhado(); }
    }
  }

  function onSubmit(e) {
    const form = e.target;
    const tipo = form.dataset.form;
    if (!tipo) return;
    e.preventDefault();
    const fd = new FormData(form);

    if (tipo === 'codigo') {
      if (String(fd.get('codigo') || '').trim() === (window.APP_CODE || '')) {
        localStorage.setItem('acesso', '1');
        return render();
      }
      return toast('Código errado.');
    }

    if (tipo === 'plano') {
      const plano = {};
      const splits = {};
      for (let i = 0; i < 7; i++) {
        splits[i] = String(fd.get('s' + i) || '').trim() || PLANO_PADRAO.splits[i];
        plano[i] = String(fd.get('d' + i) || '').split('\n').map((l) => l.trim()).filter(Boolean)
          .map((l) => {
            const [nome = '', series = '', reps = '', carga = ''] = l.split(';').map((s) => s.trim());
            return { nome, series, reps, carga };
          }).filter((x) => x.nome);
      }
      dados.plano = plano;
      dados.splits = splits;
      mudar();
      return toast('Plano guardado.');
    }

    if (tipo === 'trocar') {
      const a = String(fd.get('a'));
      const b = String(fd.get('b'));
      if (a === b) return toast('Escolhe dois dias diferentes.');
      const sem = semanaDe(dataSel);
      dados.trocas = dados.trocas || {};
      const m = { ...(dados.trocas[sem] || {}) };
      for (const k of Object.keys(m)) {
        if (k === a || k === b || String(m[k]) === a || String(m[k]) === b) delete m[k];
      }
      m[a] = Number(b);
      m[b] = Number(a);
      dados.trocas[sem] = m;
      mudar();
      return toast('Dias trocados nesta semana.');
    }

    if (tipo === 'feito') {
      dados.feitos[dataSel] = { notas: String(fd.get('notas') || '').trim(), feitoEm: new Date().toISOString() };
      mudar();
      return toast('🔥 Treino feito! Boa.');
    }

    if (tipo === 'evento') {
      const titulo = String(fd.get('titulo') || '').trim();
      if (!titulo) return toast('Escreve um título.');
      agenda.eventos = agenda.eventos || [];
      agenda.eventos.push({
        id: 'e' + Date.now(), titulo,
        data: String(fd.get('data') || hoje()), hora: String(fd.get('hora') || ''),
        local: String(fd.get('local') || '').trim(), quem: String(fd.get('quem') || 'Ambos'),
        notas: String(fd.get('notas') || '').trim()
      });
      gravarDoc('agenda', agenda);
      return toast('Evento guardado.');
    }

    if (tipo === 'perfil-entrar') {
      const senha = String(fd.get('senha') || '');
      const novo = registados[perfilEscolhido] === false;
      if (novo && senha !== String(fd.get('senha2') || '')) { erroPerfil = 'As palavras-passe não são iguais.'; return render(); }
      erroPerfil = '';
      fetch('/api/perfil/' + (novo ? 'registar' : 'entrar'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: perfilEscolhido, senha }) })
        .then(async (r) => {
          const j = await r.json().catch(() => ({}));
          if (!r.ok) {
            if (r.status === 409) registados[perfilEscolhido] = true;
            if (r.status === 404) registados[perfilEscolhido] = false;
            erroPerfil = j.erro || 'Não foi possível entrar.';
            return render();
          }
          token = j.token; localStorage.setItem('token', token);
          const nome = perfilEscolhido; perfilEscolhido = '';
          abrirEspaco(nome);
          lerPerfis().then((m) => { if (m) render(); });
        })
        .catch(() => { erroPerfil = 'Sem ligação. Tenta outra vez quando tiveres internet.'; render(); });
      return;
    }

    if (tipo === 'editar-perfil') {
      const nomeVisivel = String(fd.get('nomeVisivel') || '').trim();
      const ficheiro = fd.get('foto');
      if (ficheiro && ficheiro.size) {
        reduzirFoto(ficheiro).then((foto) => guardarPerfil({ nomeVisivel, foto }, 'Perfil atualizado.'))
          .catch(() => toast('Não foi possível usar essa foto.'));
      } else guardarPerfil({ nomeVisivel }, 'Perfil atualizado.');
      return;
    }

    if (tipo === 'mudar-senha') {
      const senhaNova = String(fd.get('senhaNova') || '');
      if (senhaNova !== String(fd.get('senhaNova2') || '')) return toast('As palavras-passe novas não são iguais.');
      guardarPerfil({ senhaAtual: String(fd.get('senhaAtual') || ''), senhaNova }, 'Palavra-passe alterada.');
      return;
    }

    if (tipo === 'chat') {
      const campo = form.querySelector('[name=texto]');
      const texto = String(fd.get('texto') || '').trim();
      if (!texto) return;
      api('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto }) })
        .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); campo.value = ''; return atualizarChat(); })
        .catch(() => toast('Sem ligação: a mensagem não foi enviada.'));
      return;
    }

    if (tipo === 'despesa') {
      const descricao = String(fd.get('descricao') || '').trim();
      const valor = num(fd.get('valor'));
      if (!descricao) return toast('Escreve a descrição.');
      if (!valor) return toast('Indica o valor.');
      const categoria = String(fd.get('categoria') || 'Outros');
      const pagou = String(fd.get('pagou') || 'João');
      contas.itens = contas.itens || [];
      contas.itens.push({
        id: 'd' + Date.now(), descricao, valor,
        data: String(fd.get('data') || hoje()), pagou,
        categoria, dividir: pagou !== CONJUNTA && fd.get('divisao') !== 'so'
      });
      // A app aprende: da próxima vez, a mesma descrição vai para a mesma rubrica.
      contas.aprendidas = contas.aprendidas || {};
      contas.aprendidas[semAcento(descricao)] = categoria;
      gravarDoc('despesas', contas);
      return toast('Despesa guardada.');
    }

    if (tipo === 'rubrica') {
      const nome = String(fd.get('nome') || '').trim();
      if (!nome) return toast('Escreve o nome da rubrica.');
      if (rubricas().some((r) => semAcento(r.nome) === semAcento(nome))) return toast('Essa rubrica já existe.');
      contas.categorias = contas.categorias || [];
      contas.categorias.push({ nome, emo: String(fd.get('emo') || '').trim() || '🏷️', tipo: fd.get('tipo') === 'fixa' ? 'fixa' : 'variavel' });
      gravarDoc('despesas', contas);
      return toast('Rubrica adicionada.');
    }

    if (tipo === 'poupanca') {
      const c = contas.conjunta || {};
      c.poupanca = { nome: String(fd.get('nome') || '').trim(), objetivo: num(fd.get('objetivo')) };
      contas.conjunta = c;
      gravarDoc('despesas', contas);
      return toast('Objetivo guardado.');
    }

    if (tipo === 'movimento') {
      const valor = num(fd.get('valor'));
      if (!valor) return toast('Indica o valor.');
      const c = contas.conjunta || {};
      c.movimentos = c.movimentos || [];
      c.movimentos.push({
        id: 'm' + Date.now(), tipo: String(fd.get('tipo') || 'deposito'), valor,
        data: String(fd.get('data') || hoje()), quem: String(fd.get('quem') || 'João'),
        descricao: String(fd.get('descricao') || '').trim()
      });
      contas.conjunta = c;
      gravarDoc('despesas', contas);
      return toast('Movimento guardado.');
    }

    if (tipo === 'comida') {
      const qtd = num(fd.get('qtd'));
      if (!qtd) return toast('Indica a quantidade.');
      const un = String(fd.get('unidade') || 'g');
      const nomeOutra = String(fd.get('nome_unidade') || '').trim();
      if (un === 'outra' && !nomeOutra) return toast('Indica o nome da unidade.');
      let id = String(fd.get('alimento') || '');
      if (!id) {
        // Alimento novo: fica guardado na base de dados (dados.alimentos) para todas as refeições.
        const nome = String(fd.get('nome_novo') || '').trim();
        const vals = ['kcal_novo', 'p_novo', 'h_novo', 'g_novo'].map((k) => String(fd.get(k) || '').trim());
        if (!nome) return toast('Escreve o nome do alimento.');
        if (vals.some((v) => v === '' || isNaN(parseFloat(v.replace(',', '.'))))) return toast('Preenche kcal, proteína, hidratos e gordura por 100 g.');
        id = 'c' + Date.now();
        dados.alimentos.push({ id, nome, kcal: num(vals[0]), p: num(vals[1]), h: num(vals[2]), g: num(vals[3]) });
      }
      let g;
      if (un === 'g') g = qtd;
      else if (un === 'kg') g = qtd * 1000;
      else {
        const alimentoEscolhido = todosAlimentos().find((x) => x.id === id);
        const porUn = num(fd.get('g_por_un')) || (alimentoEscolhido && alimentoEscolhido.unidades && alimentoEscolhido.unidades[un]) || 0;
        if (!porUn) return toast('Indica quantos gramas tem uma unidade.');
        g = qtd * porUn;
        dados.porUnidade = dados.porUnidade || {};
        dados.porUnidade[chaveUnidade(id, un, nomeOutra)] = porUn;
      }
      const entrada = { id, g: Math.round(g * 10) / 10, qtd, un };
      if (un === 'outra') entrada.unNome = nomeOutra;
      const r = form.dataset.refeicao;
      dados.refeicoes[dataSel] = dados.refeicoes[dataSel] || {};
      dados.refeicoes[dataSel][r] = dados.refeicoes[dataSel][r] || [];
      dados.refeicoes[dataSel][r].push(entrada);
      return mudar();
    }

    if (tipo === 'alimento') {
      const nome = String(fd.get('nome') || '').trim();
      if (!nome) return;
      dados.alimentos.push({
        id: 'c' + Date.now(), nome,
        kcal: num(fd.get('kcal')), p: num(fd.get('p')), h: num(fd.get('h')), g: num(fd.get('g'))
      });
      mudar();
      return toast('Alimento guardado.');
    }

    if (tipo === 'objetivos') {
      dados.objetivos = {
        ...dados.objetivos,
        kcal: num(fd.get('kcal')), p: num(fd.get('p')), h: num(fd.get('h')), g: num(fd.get('g'))
      };
      mudar();
      return toast('Objetivos guardados.');
    }

    if (tipo === 'perfil') {
      dados.objetivos = {
        ...dados.objetivos,
        pesoAtual: String(fd.get('pesoAtual') || ''),
        pesoAlvo: String(fd.get('pesoAlvo') || ''),
        objetivo: String(fd.get('objetivo') || '')
      };
      mudar();
      return toast('Perfil guardado.');
    }

    if (tipo === 'receita') {
      const r = RECEITAS.find((x) => x.id === form.dataset.id);
      if (!r) return;
      const refeicao = String(fd.get('refeicao') || REFEICOES[0]);
      const porcoes = num(fd.get('porcoes')) || 1;
      dados.refeicoes[dataSel] = dados.refeicoes[dataSel] || {};
      dados.refeicoes[dataSel][refeicao] = dados.refeicoes[dataSel][refeicao] || [];
      dados.refeicoes[dataSel][refeicao].push({ id: 'r:' + r.id, g: Math.round(r.porcao.peso * porcoes) });
      mudar();
      return toast('Receita adicionada a ' + refeicao + '.');
    }

    if (tipo === 'compra') {
      const nome = String(fd.get('item') || '').trim();
      if (!nome) return;
      partilhado.compras.push({ nome, feito: false });
      return mudarPartilhado();
    }
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
  }

  // ---------- Arranque ----------
  function init() {
    aplicarTema(localStorage.getItem('tema'));
    if (localStorage.getItem('abertura') !== '0') mostrarAbertura();
    ligarPartilhado();
    ligarDoc('agenda', { eventos: [] }, (d) => { agenda = d; });
    ligarDoc('despesas', { itens: [], acertos: [] }, (d) => { contas = d; });
    setInterval(atualizarTudo, 30000);
    let voltas = 0;
    setInterval(() => { if (!document.hidden && espaco && (tab === 'chat' || ++voltas % 6 === 0)) atualizarChat(); }, 5000);
    setTimeout(atualizarChat, 1500);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) atualizarTudo(); });
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onFiltro);
    // Despesas: escolhe a rubrica pela descrição, a menos que a tenham mudado à mão.
    document.addEventListener('input', (e) => {
      const f = e.target.form;
      if (!f || f.dataset.form !== 'despesa' || e.target.name !== 'descricao' || f.categoria.dataset.manual) return;
      const r = autoRubrica(e.target.value);
      if (r) f.categoria.value = r;
    });
    document.addEventListener('change', (e) => {
      const f = e.target.form;
      if (f && f.dataset.form === 'despesa' && e.target.name === 'categoria') f.categoria.dataset.manual = '1';
    });
    document.addEventListener('submit', onSubmit);

    document.addEventListener('visibilitychange', onVisibilidade);
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); instalar = e; render(); });
    window.addEventListener('appinstalled', () => { instalar = null; render(); });
    Promise.resolve(window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.())
      .then((v) => { bioDisponivel = !!v; render(); })
      .catch(() => {});
    render();
  }

  // Toast fica fora de #root para não ser apagado pelo render.
  const toastEl = document.createElement('div');
  toastEl.id = 'toast';
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);

  init();
})();
