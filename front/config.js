const CONFIG = {
  nome: "LITMAT",
  rodape: "LITMAT-CURSOS",

  cursos: [
    {
      id: "matematica",
      titulo: "Matemática: base sólida para ENEM e vestibulares",
      nomeCurto: "Matemática",
      resumo: "Fundamentos de álgebra, geometria e resolução de problemas práticos.",
      subtitulo: "Do básico ao avançado do Ensino Médio, com foco em raciocínio lógico e resolução de questões de prova.",
      professor: "a definir",
      horas: 120,
      aprender: [
        "Funções, equações e inequações, com aplicações do dia a dia.",
        "Geometria plana, espacial e analítica.",
        "Probabilidade, estatística e leitura de gráficos e tabelas.",
        "Resolução estruturada de problemas de raciocínio lógico.",
      ],
      modulos: [
        { titulo: "Álgebra e funções", horas: 30, texto: "Conjuntos, funções afim, quadrática, exponencial e logarítmica, com gráficos e problemas aplicados." },
        { titulo: "Geometria", horas: 30, texto: "Áreas, volumes, trigonometria e geometria analítica: pontos, retas e circunferências." },
        { titulo: "Probabilidade e estatística", horas: 30, texto: "Análise combinatória, probabilidade, média, mediana, desvio padrão e interpretação de dados." },
        { titulo: "Raciocínio lógico e simulados", horas: 30, texto: "Matrizes e sistemas lineares, lógica proposicional e simulados no estilo ENEM." },
      ],
      chamada: "Estude com videoaulas e listas comentadas.",
    },
    {
      id: "literatura",
      titulo: "Literatura: análise e interpretação para vestibulares",
      nomeCurto: "Literatura",
      resumo: "Fundamentos de literatura brasileira e universal, com foco em análise e interpretação de textos.",
      subtitulo: "O guia completo para dominar as leituras obrigatórias e a análise de textos.",
      professor: "a definir",
      horas: 120,
      aprender: [
        "Análise detalhada das <strong>obras literárias obrigatórias da UFMS, UFGD e UEMS.",
        "Contexto histórico e características de cada escola literária.",
        "Técnicas de interpretação de texto para o ENEM e vestibulares.",
      ],
      modulos: [
        { titulo: "Era Colonial e Romantismo", horas: 25, texto: "Contexto histórico, principais autores e aprofundamento nos textos da 1ª e 2ª geração romântica brasileira. Foco em obras regionais." },
        { titulo: "Realismo e Parnasianismo", horas: 25, texto: "Contexto histórico, principais autores e aprofundamento nos textos da 1ª e 2ª geração realista brasileira." },
        { titulo: "Pré-Modernismo e Modernismo", horas: 25, texto: "Contexto histórico, principais autores e aprofundamento nos textos da 1ª e 2ª geração modernista brasileira." },
        { titulo: "Contemporânea e foco MS", horas: 25, texto: "Contexto histórico, principais autores e aprofundamento nos textos da literatura contemporânea do Mato Grosso do Sul." },
      ],
      chamada: "Domine o conteúdo obrigatório para a sua aprovação."
    },
  ],
};