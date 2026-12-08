(window.SIMULACROS = window.SIMULACROS || {})[5] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I'd like a cup of ___, please.", opciones: ["tea", "egg", "sandwich", "banana"], correcta: 0, explicacion: "tea = té." },
      { nivel: "A1", enunciado: "Call me later. My ___ is 312 555 0199.", opciones: ["phone number", "age", "birthday", "name"], correcta: 0, explicacion: "phone number = número de teléfono." },
      { nivel: "A2", enunciado: "The film was very ___. I laughed a lot.", opciones: ["funny", "sad", "scary", "boring"], correcta: 0, explicacion: "funny = divertido, gracioso." },
      { nivel: "A2", enunciado: "I ___ my homework before dinner.", opciones: ["do", "make", "take", "have"], correcta: 0, explicacion: "do homework = hacer la tarea." },
      { nivel: "A2", enunciado: "We're going on ___ to Cartagena next month.", opciones: ["holiday", "travel", "walk", "transport"], correcta: 0, explicacion: "go on holiday = irse de vacaciones." },
      { nivel: "B1", enunciado: "I need to ___ some money from the ATM.", opciones: ["withdraw", "withhold", "withstand", "draw up"], correcta: 0, explicacion: "withdraw = retirar (dinero)." },
      { nivel: "B1", enunciado: "He ___ his job because he wanted to travel the world.", opciones: ["quit", "fired", "lost", "failed"], correcta: 0, explicacion: "quit = renunciar, dejar." },
      { nivel: "B1", enunciado: "This medicine will ___ the pain.", opciones: ["relieve", "relive", "reveal", "rely"], correcta: 0, explicacion: "relieve = aliviar." },
      { nivel: "B2", enunciado: "The company is trying to ___ its costs by using less paper.", opciones: ["cut down on", "run out of", "put up with", "look forward to"], correcta: 0, explicacion: "cut down on = reducir." },
      { nivel: "B2", enunciado: "The two reports ___ each other; one says sales rose, the other says they fell.", opciones: ["contradict", "confirm", "complement", "concern"], correcta: 0, explicacion: "contradict = contradecir." },
      { nivel: "B2", enunciado: "We were ___ by the news that our flight had been cancelled.", opciones: ["dismayed", "displayed", "dismissed", "dispersed"], correcta: 0, explicacion: "dismayed = consternado, desanimado." },
      { nivel: "C1", enunciado: "The negotiations reached an ___; neither side was willing to compromise.", opciones: ["impasse", "outset", "upturn", "accord"], correcta: 0, explicacion: "impasse = punto muerto, callejón sin salida." },
      { nivel: "C1", enunciado: "He gave a ___ summary of the book in just two sentences.", opciones: ["succinct", "verbose", "lengthy", "rambling"], correcta: 0, explicacion: "succinct = sucinto, breve y claro." },
      { nivel: "A1", partes: ["They", "doesn't", "eat", "meat"], final: ".", correcta: 1, explicacion: "They → don't." },
      { nivel: "A1", partes: ["There", "is", "three", "chairs in the room"], final: ".", correcta: 1, explicacion: "Plural → There are." },
      { nivel: "A2", partes: ["I", "was born", "on", "1998"], final: ".", correcta: 2, explicacion: "Años → in 1998." },
      { nivel: "A2", partes: ["He", "must", "to finish", "the report today"], final: ".", correcta: 2, explicacion: "Después de must → verbo base: finish." },
      { nivel: "A2", partes: ["The weather", "is", "more better", "today"], final: ".", correcta: 2, explicacion: "Better ya es comparativo." },
      { nivel: "B1", partes: ["I", "have been", "to London", "last year"], final: ".", correcta: 1, explicacion: "Last year → pasado simple: went." },
      { nivel: "B1", partes: ["She", "enjoys", "to dance", "at parties"], final: ".", correcta: 2, explicacion: "Enjoy + -ing → dancing." },
      { nivel: "B1", partes: ["Do you know", "where", "is the station", "from here"], final: "?", correcta: 2, explicacion: "Pregunta indirecta → where the station is." },
      { nivel: "B1", partes: ["Each of", "the students", "have", "a laptop"], final: ".", correcta: 2, explicacion: "Each of … es singular → has." },
      { nivel: "B2", partes: ["Only after", "the meeting", "I realized", "my mistake"], final: ".", correcta: 2, explicacion: "Only after … al inicio → inversión: did I realize." },
      { nivel: "B2", partes: ["The committee", "recommended that", "the rule is", "changed immediately"], final: ".", correcta: 2, explicacion: "Subjuntivo tras recommend that: the rule be changed." },
      { nivel: "B2", partes: ["Having finished", "the exam,", "the classroom", "was left by the students"], final: ".", correcta: 2, explicacion: "Participio colgante: el sujeto debe ser quien terminó (the students left the classroom)." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: At the Travel Agency",
      contexto: "Anna visits a travel agency. Dan, the agent, wants to sell her a vacation.",
      audio: "audio/s5-l1.mp3", duracion: 150, reproducciones: 2, tiempo: 450,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 5: Greatest Vacation of All Time", url: "https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-5-greatest-vacation/4035571.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Why doesn't Anna want the mountain getaway?", opciones: ["It is too short.", "She is afraid of high places.", "It is too cold.", "She has been there before."], correcta: 1 },
        { nivel: "B1", enunciado: "What does Dan say about the Safari Campout?", opciones: ["It is the cheapest vacation.", "It is the most expensive, but the best one for her.", "It is only for groups.", "It is a trip to the beach."], correcta: 1 },
        { nivel: "A2", enunciado: "On the safari, where would Anna sleep at night?", opciones: ["In a hotel", "On a ship", "Outside, under the stars", "In a train"], correcta: 2 },
        { nivel: "A2", enunciado: "What is Anna's favorite way of traveling?", opciones: ["By plane", "By helicopter", "By train", "By ship"], correcta: 2 },
        { nivel: "B1", enunciado: "Why doesn't Anna want a bike tour?", opciones: ["It is the most expensive.", "It is the slowest and least romantic way to travel.", "She cannot ride a bike.", "It is too dangerous."], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: Mary Kay, a Business Leader",
      contexto: "Listen to a short talk about the woman who started a famous company.",
      audio: "audio/s5-l2.mp3", duracion: 205, reproducciones: 1, tiempo: 355,
      fuente: { titulo: "Mary Kay: A Leader in the Beauty Product Industry", url: "https://learningenglish.voanews.com/a/mary-kay-a-leader-in-the-beauty-product-industry/7972740.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Why did Mary Kay look for a job after her marriage ended?", opciones: ["To travel the world", "To support her children", "To pay for university", "To help her mother's restaurant"], correcta: 1 },
        { nivel: "B1", enunciado: "Who first developed the skin care products?", opciones: ["Mary Kay herself", "Her first husband", "The father of a woman she visited", "A company in Dallas"], correcta: 2 },
        { nivel: "B1", enunciado: "How much did Mary Kay pay for the rights to the products?", opciones: ["$500", "$5,000", "$50,000", "Nothing"], correcta: 0 },
        { nivel: "B1", enunciado: "How did the company sell its products?", opciones: ["In large department stores", "Through demonstrations in homes and offices", "Only on television", "Through doctors and hospitals"], correcta: 1 },
        { nivel: "B2", enunciado: "What did a representative receive for bringing a new saleswoman into the company?", opciones: ["A pink car", "A fixed monthly salary", "Part of the new person's earnings", "Free products for a year"], correcta: 2 },
        { nivel: "B2", enunciado: "What does the idea \"compete against yourself\" mean in this talk?", opciones: ["Each person tries to beat their own sales records.", "Representatives should not work in teams.", "The company had no competitors.", "Workers compete for the boss's job."], correcta: 0 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Job Opening: Campus Café Assistant",
      texto: `The Campus Café is looking for friendly and reliable students to work as part-time assistants during the next semester.

Duties: Assistants will prepare hot and cold drinks, serve snacks, take payments and keep the café clean and tidy. Training will be given during the first week, so previous experience is not necessary.

Hours: The café is open from 7:00 a.m. to 7:00 p.m., Monday to Friday. Assistants will work between 10 and 15 hours a week. We will try to organize shifts around your class timetable, but you must be available for at least two morning shifts each week, as mornings are our busiest time.

Pay: Assistants will earn nine dollars per hour, plus a free meal on every shift longer than four hours. After three months, assistants who do a good job can become shift leaders, with a higher salary.

Requirements: You must be a registered student at the university. Basic English is required, because many of our customers are international students and visiting teachers.

How to apply: Send a short email explaining why you would like the job, together with your weekly class timetable, to the café manager, Tom Rivera, before Friday, May 16. Interviews will take place the following week.`,
      preguntas: [
        { nivel: "A2", enunciado: "Do applicants need experience?", opciones: ["Yes, at least one year.", "No, because training is given.", "Only for morning shifts.", "Only to become shift leader."], correcta: 1 },
        { nivel: "A2", enunciado: "When do assistants get a free meal?", opciones: ["Every day", "On shifts longer than four hours", "Only on Fridays", "After three months"], correcta: 1 },
        { nivel: "B1", enunciado: "Why must assistants work at least two mornings a week?", opciones: ["Classes are in the afternoon.", "The café is busiest in the morning.", "Morning pay is higher.", "The manager works only in the morning."], correcta: 1 },
        { nivel: "B1", enunciado: "What should applicants send with their email?", opciones: ["A photo", "A reference letter", "Their class timetable", "A copy of their ID"], correcta: 2 },
      ],
    },
    {
      tiempo: 540,
      titulo: "Small Workers, Big Job",
      texto: `When people think of bees, they often think of honey. However, the most valuable thing bees produce is not something we can put on bread. As they travel from flower to flower looking for food, bees carry pollen, a fine powder that plants need in order to produce fruit and seeds. This process, called pollination, is essential for about three quarters of the crops that humans grow, including apples, almonds, coffee and tomatoes.

In recent decades, scientists and farmers have noticed a worrying decline in bee populations in many parts of the world. Beekeepers in some countries have reported losing a third or more of their colonies in a single winter. Wild bees, which are less studied than honeybees but equally important, also appear to be disappearing from many areas.

There is no single cause for this decline. One important factor is the loss of natural habitats: as forests and meadows are replaced by cities and by enormous fields of a single crop, bees find fewer flowers and less variety in their diet. Certain pesticides used in agriculture can also harm bees, affecting their ability to find their way back to the hive. In addition, parasites and diseases spread more easily when colonies are weakened, and changes in climate can cause flowers to bloom at times when bees are not active.

The consequences could be serious. Without enough pollinators, farmers would harvest smaller quantities of many fruits and vegetables, and prices would rise. In some regions where bees have almost disappeared, workers already pollinate fruit trees by hand, a slow and costly method.

The good news is that ordinary people can help. Planting a variety of local flowers, even on a small balcony, provides food for bees. Avoiding chemical products in gardens and leaving small areas of grass uncut can also make a difference. Several cities have even introduced "bee corridors," chains of green spaces that allow pollinators to move safely across urban areas.

Protecting bees, in other words, is not only about saving an insect; it is about protecting the food on our tables.`,
      preguntas: [
        { nivel: "A2", enunciado: "According to the author, what is the most valuable thing bees do?", opciones: ["Make honey", "Pollinate plants", "Build hives", "Eat harmful insects"], correcta: 1 },
        { nivel: "B1", enunciado: "Approximately what share of human crops depends on pollination?", opciones: ["One quarter", "One third", "Half", "Three quarters"], correcta: 3 },
        { nivel: "B1", enunciado: "How can pesticides affect bees?", opciones: ["They make bees produce more honey.", "They make it harder for bees to return to the hive.", "They make flowers bloom earlier.", "They protect bees from parasites."], correcta: 1 },
        { nivel: "B1", enunciado: "What happens in some places where bees have almost disappeared?", opciones: ["People pollinate trees by hand.", "Farmers stop growing fruit.", "Fruit becomes cheaper.", "Bees are imported from cities."], correcta: 0 },
        { nivel: "B2", enunciado: "The word \"decline\" in paragraph 2 is closest in meaning to…", opciones: ["increase", "decrease", "movement", "discovery"], correcta: 1 },
        { nivel: "B2", enunciado: "What is the main purpose of the last two paragraphs?", opciones: ["To criticize farmers", "To explain how honey is made", "To show that individuals and cities can help", "To describe the history of beekeeping"], correcta: 2 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Some people think public transport in cities should be free for everyone.\nDo you agree or disagree? Give specific reasons and examples to support your opinion.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Describe what you usually do on weekends.\nWhat activities do you do, who are you with, and is there anything you would like to change about your weekends? Why?",
  },
};
