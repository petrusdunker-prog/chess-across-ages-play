// Chess Across Ages: history challenges. Each battle is a chess position with a goal, played against the bot.
// Every position is checked by tests/scenarios.js (forced wins really exist, hints really reach the goal).
// You always play White (bottom of the board); "armies" says who wears which army.
// goal: { type: 'capture', piece }  win that enemy piece      { type: 'mate' }  checkmate
//       { type: 'survive', moves }  after that many of your moves, your pieces (not pawns) are not behind
(function (root) {
  'use strict';
  const CAMPAIGNS = [{
    id: 'punic',
    title: ['The Second Punic War: Hannibal against Rome', 'A Segunda Guerra Púnica: Aníbal contra Roma'],
    years: '218–202 BC',
    battles: [
      {
        id: 'trebia', year: ['December 218 BC', 'Dezembro de 218 a.C.'], title: ['The Trebia', 'O Trébia'],
        armies: { w: 'carthage', b: 'roman' }, you: ['Carthage (Hannibal)', 'Cartago (Aníbal)'],
        fen: 'q3k2r/pp3ppp/2pp4/1N6/8/2P5/PP3PPP/3R2K1 w - - 0 1',
        goal: { type: 'capture', piece: 'q' }, par: 2, maxMoves: 8, bot: 'medium',
        intro: ['Winter in northern Italy. Hannibal hides his brother Mago and 2,000 men in an overgrown stream bed. At dawn, his riders lure the Roman army across the freezing river Trebia, before the Romans have eaten breakfast.',
                'Inverno no norte da Itália. Aníbal esconde seu irmão Magão e 2.000 homens no leito de um riacho coberto de mato. Ao amanhecer, seus cavaleiros atraem o exército romano para atravessar o gelado rio Trébia, antes mesmo de os romanos comerem qualquer coisa.'],
        task: ['Spring the ambush: your hidden rider can attack two enemies at once. Win the Roman queen.',
               'Acione a emboscada: seu cavaleiro escondido pode atacar dois inimigos ao mesmo tempo. Capture a rainha romana.'],
        after: ['The soaked, hungry Romans fought bravely, then Mago\'s men burst out of hiding behind them. Rome lost most of its army. Chess lesson: the FORK. A knight can attack two pieces at once, and the enemy can only save one.',
                'Os romanos, molhados e famintos, lutaram com coragem, até que os homens de Magão saíram do esconderijo atrás deles. Roma perdeu a maior parte do exército. Lição de xadrez: o GARFO. Um cavalo pode atacar duas peças ao mesmo tempo, e o inimigo só consegue salvar uma.'],
      },
      {
        id: 'trasimene', year: ['June 217 BC', 'Junho de 217 a.C.'], title: ['Lake Trasimene', 'Lago Trasimeno'],
        armies: { w: 'carthage', b: 'roman' }, you: ['Carthage (Hannibal)', 'Cartago (Aníbal)'],
        fen: '3r2k1/pp3ppp/1qn5/8/8/2P5/PP2RPPP/4R1K1 w - - 0 1',
        goal: { type: 'mate' }, par: 2, maxMoves: 10, bot: 'medium',
        intro: ['The Roman consul Flaminius chases Hannibal along the shore of Lake Trasimene. Morning fog hides the hills above the road, and most of Hannibal\'s army is waiting on them.',
                'O cônsul romano Flamínio persegue Aníbal pela margem do Lago Trasimeno. A neblina da manhã esconde as colinas acima da estrada, e a maior parte do exército de Aníbal está esperando lá em cima.'],
        task: ['The Roman king is walled in by his own men, with the lake behind him. Checkmate in 2 moves.',
               'O rei romano está encurralado pelos próprios homens, com o lago atrás dele. Dê xeque-mate em 2 lances.'],
        after: ['Trapped between the hills and the water, the Roman column was destroyed in about three hours, and Flaminius was killed. Chess lesson: the BACK-RANK MATE. A king boxed in by its own pawns on the edge can be mated by a single rook.',
                'Presa entre as colinas e a água, a coluna romana foi destruída em cerca de três horas, e Flamínio foi morto. Lição de xadrez: o MATE DO CORREDOR. Um rei preso na borda pelos próprios peões pode levar mate de uma única torre.'],
      },
      {
        id: 'fabius', year: ['217 BC', '217 a.C.'], title: ['Fabius the Delayer', 'Fábio, o Contemporizador'],
        armies: { w: 'roman', b: 'carthage' }, you: ['Rome (Fabius)', 'Roma (Fábio)'],
        fen: 'r1b1kb1r/pp3ppp/1qn1p3/3pPn2/3P4/2N2N2/PP2BPPP/R1BQK2R w KQkq - 0 1',
        goal: { type: 'survive', moves: 8 }, par: 8, maxMoves: 8, bot: 'easy',
        intro: ['After two disasters, Rome makes Quintus Fabius Maximus dictator. His plan: never give Hannibal the big battle he wants. Follow him, guard the towns, and wait.',
                'Depois de dois desastres, Roma nomeia Quinto Fábio Máximo como ditador. O plano dele: nunca dar a Aníbal a grande batalha que ele quer. Segui-lo, proteger as cidades e esperar.'],
        task: ['Play 8 moves without falling behind in pieces (pawns don\'t count, and even trades are fine). Keep every piece protected.',
               'Jogue 8 lances sem ficar com menos peças (peões não contam, e trocas iguais não têm problema). Mantenha todas as peças protegidas.'],
        after: ['Romans mocked Fabius as "Cunctator", the Delayer, and soon swapped his plan for one huge battle: Cannae. After that disaster, Rome went back to his patient strategy, and it worked. Chess lesson: an UNPROTECTED piece can be taken for free. Before every move, check what is attacked.',
                'Os romanos zombavam de Fábio chamando-o de "Cunctator", o Contemporizador, e logo trocaram o plano dele por uma batalha enorme: Canas. Depois desse desastre, Roma voltou à estratégia paciente dele, e deu certo. Lição de xadrez: uma peça DESPROTEGIDA pode ser capturada de graça. Antes de cada lance, veja o que está sendo atacado.'],
      },
      {
        id: 'cannae', year: ['2 August 216 BC', '2 de agosto de 216 a.C.'], title: ['Cannae', 'Canas'],
        armies: { w: 'carthage', b: 'roman' }, you: ['Carthage (Hannibal)', 'Cartago (Aníbal)'],
        fen: 'r5k1/pp3Npp/8/3Q4/8/8/5PPP/6K1 w - - 0 1',
        goal: { type: 'mate' }, par: 3, maxMoves: 12, bot: 'medium',
        intro: ['Rome brings its biggest army yet, about 80,000 soldiers against Hannibal\'s 50,000. Hannibal lets the middle of his line bend back on purpose, while his best troops wait on the wings.',
                'Roma traz seu maior exército até então, cerca de 80.000 soldados contra os 50.000 de Aníbal. Aníbal deixa o centro da sua linha recuar de propósito, enquanto suas melhores tropas esperam nas alas.'],
        task: ['Close the trap from both sides: your queen and your rider work together. Checkmate in 3 moves.',
               'Feche a armadilha pelos dois lados: sua rainha e seu cavaleiro trabalham juntos. Dê xeque-mate em 3 lances.'],
        after: ['The Romans pushed into the bending middle, then Hannibal\'s African infantry closed in from the sides and his cavalry struck from behind. The Romans were packed so tightly they could barely swing a sword. Chess lesson: the SMOTHERED MATE. A king surrounded by its own pieces has nowhere to run from a knight.',
                'Os romanos avançaram contra o centro que recuava, até que a infantaria africana de Aníbal fechou pelos lados e a cavalaria atacou por trás. Os romanos ficaram tão apertados que mal conseguiam usar a espada. Lição de xadrez: o MATE SUFOCADO. Um rei cercado pelas próprias peças não tem para onde fugir de um cavalo.'],
      },
      {
        id: 'zama', year: ['202 BC', '202 a.C.'], title: ['Zama', 'Zama'],
        armies: { w: 'roman', b: 'carthage' }, you: ['Rome (Scipio)', 'Roma (Cipião)'],
        fen: '8/8/8/3k4/8/8/8/RR4K1 w - - 0 1',
        goal: { type: 'mate' }, par: 8, maxMoves: 30, bot: 'medium',
        intro: ['The war has reached Africa. Hannibal opens the battle with about 80 war elephants, but Scipio has left lanes between his units, so the elephants run straight through.',
                'A guerra chegou à África. Aníbal abre a batalha com cerca de 80 elefantes de guerra, mas Cipião deixou corredores entre suas tropas, e os elefantes passam direto.'],
        task: ['Hannibal\'s king stands alone. Checkmate him with your two rooks: they take turns pushing him to the edge.',
               'O rei de Aníbal está sozinho. Dê xeque-mate com suas duas torres: elas se revezam empurrando o rei até a borda.'],
        after: ['With the elephants gone, Scipio\'s cavalry, including King Masinissa\'s Numidian riders, struck Hannibal\'s army from behind. Carthage lost the war. Chess lesson: the LADDER MATE. Two rooks, one step at a time, can always mate a lone king.',
                'Sem os elefantes, a cavalaria de Cipião, incluindo os cavaleiros do rei númida Masinissa, atacou o exército de Aníbal por trás. Cartago perdeu a guerra. Lição de xadrez: o MATE DA ESCADA. Duas torres, um degrau de cada vez, sempre conseguem dar mate num rei sozinho.'],
      },
    ],
  }];
  root.CAA_SCENARIOS = CAMPAIGNS;
  if (typeof module !== 'undefined') module.exports = CAMPAIGNS;
})(typeof window !== 'undefined' ? window : globalThis);
