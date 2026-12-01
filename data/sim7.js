(window.SIMULACROS = window.SIMULACROS || {})[7] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "Excuse me, ___ is the bathroom?", opciones: ["what", "where", "who", "when"], correcta: 1, explicacion: "Lugar → where." },
      { nivel: "A1", enunciado: "I like tea, but I ___ like coffee.", opciones: ["not", "don't", "doesn't", "no"], correcta: 1, explicacion: "Negativa con I → don't." },
      { nivel: "A1", enunciado: "Look at ___ birds in the sky!", opciones: ["this", "that", "those", "it"], correcta: 2, explicacion: "Plural lejano → those." },
      { nivel: "A2", enunciado: "I ___ my homework yet.", opciones: ["didn't finish", "haven't finished", "don't finish", "wasn't finished"], correcta: 1, explicacion: "Yet en negativa → presente perfecto." },
      { nivel: "A2", enunciado: "He ___ be at home; I just saw him at the gym.", opciones: ["must", "can't", "should", "has to"], correcta: 1, explicacion: "Deducción negativa → can't." },
      { nivel: "A2", enunciado: "We need ___ eggs to make the cake.", opciones: ["a little", "much", "a few", "any of"], correcta: 2, explicacion: "Contable plural en afirmativa → a few." },
      { nivel: "A2", enunciado: "What ___ you do if you see a snake?", opciones: ["do", "did", "are", "had"], correcta: 0, explicacion: "Condicional cero/general → What do you do if…" },
      { nivel: "B1", enunciado: "The meeting has been ___ until next week.", opciones: ["put off", "put on", "put up", "put out"], correcta: 0, explicacion: "Posponer → put off." },
      { nivel: "B1", enunciado: "She's the woman ___ car was stolen.", opciones: ["who", "whose", "which", "whom"], correcta: 1, explicacion: "Posesión → whose." },
      { nivel: "B1", enunciado: "I'm not used to ___ in such a big city.", opciones: ["live", "living", "lived", "be living"], correcta: 1, explicacion: "Be used to + -ing." },
      { nivel: "B1", enunciado: "He asked me ___ I could help him.", opciones: ["that", "if", "what", "do"], correcta: 1, explicacion: "Pregunta sí/no indirecta → if/whether." },
      { nivel: "B2", enunciado: "You should have told me earlier; I ___ you.", opciones: ["could help", "could have helped", "can have helped", "could helped"], correcta: 1, explicacion: "Posibilidad no realizada en el pasado → could have + participio." },
      { nivel: "B2", enunciado: "___ the deadline, the team worked through the weekend.", opciones: ["To meet", "For meet", "Meeting to", "So meet"], correcta: 0, explicacion: "Propósito → to + infinitivo." },
      { nivel: "A1", partes: ["He", "is", "a engineer", "at a car company"], final: ".", correcta: 2, explicacion: "Antes de sonido vocálico → an engineer." },
      { nivel: "A1", partes: ["I", "goes", "to the cinema", "on Fridays"], final: ".", correcta: 1, explicacion: "I → go." },
      { nivel: "A2", partes: ["How many", "money", "do you", "need"], final: "?", correcta: 0, explicacion: "Money es incontable → How much." },
      { nivel: "A2", partes: ["She", "is", "taller", "that her sister"], final: ".", correcta: 3, explicacion: "Comparativo → than." },
      { nivel: "A2", partes: ["We", "are going", "to visiting", "Mexico next year"], final: ".", correcta: 2, explicacion: "Going to + verbo base → to visit." },
      { nivel: "B1", partes: ["I", "haven't seen", "him", "since three weeks"], final: ".", correcta: 3, explicacion: "Duración → for three weeks." },
      { nivel: "B1", partes: ["Although", "it was late,", "but", "we continued working"], final: ".", correcta: 2, explicacion: "No se usa although y but a la vez." },
      { nivel: "B1", partes: ["If I", "had known", "you were sick, I", "would visit you"], final: ".", correcta: 3, explicacion: "Tercer condicional → would have visited." },
      { nivel: "B1", partes: ["The furnitures", "in this house", "is", "very old"], final: ".", correcta: 0, explicacion: "Furniture es incontable y no lleva -s: The furniture." },
      { nivel: "B2", partes: ["Little", "he knew", "that", "the plan would fail"], final: ".", correcta: 1, explicacion: "Little al inicio → inversión: did he know." },
      { nivel: "B2", partes: ["It is essential", "that every student", "submits", "the form by Friday"], final: ".", correcta: 2, explicacion: "Subjuntivo tras It is essential that → submit." },
      { nivel: "B2", partes: ["Walking", "along the beach,", "a dolphin", "was seen by us"], final: ".", correcta: 2, explicacion: "Participio colgante: el sujeto que caminaba es we (we saw a dolphin)." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: Family Photos",
      contexto: "Anna is in a park in Washington, D.C. with her friend Marcia.",
      audio: "audio/s7-l1.mp3", duracion: 125, reproducciones: 2, tiempo: 400,
      fuente: { titulo: "Let's Learn English Lesson 12: Meet My Family", url: "https://learningenglish.voanews.com/a/lets-learn-english-lesson-12-meet-my-family/3301733.html" },
      preguntas: [
        { nivel: "A1", enunciado: "How does Anna feel at the beginning?", opciones: ["Angry", "Homesick", "Tired", "Excited"], correcta: 1 },
        { nivel: "A2", enunciado: "What do Anna's parents do?", opciones: ["They are farmers.", "They are rodeo clowns.", "They are teachers.", "They make guitars."], correcta: 1 },
        { nivel: "A2", enunciado: "Who is Aunt Lavender?", opciones: ["Her father's sister", "Her mother's sister", "Her cousin", "Her grandmother"], correcta: 1 },
        { nivel: "B1", enunciado: "What does Uncle John do?", opciones: ["He raises sheep and makes sweaters.", "He is a chicken farmer and makes guitars.", "He loves gardening and makes spoons.", "He works in Washington, D.C."], correcta: 1 },
        { nivel: "B2", enunciado: "Why does Marcia say \"that's not a surprise\" about Anna's cousins?", opciones: ["She already knows the cousins.", "Everyone in Anna's family has an unusual job or hobby.", "Making sweaters is very common.", "Anna told her about them before."], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: George Washington, the First President",
      contexto: "Listen to a short talk about the first President of the United States.",
      audio: "audio/s7-l2.mp3", duracion: 158, reproducciones: 1, tiempo: 308,
      fuente: { titulo: "George Washington – the First President", url: "https://learningenglish.voanews.com/a/george-washington-first-president/7972056.html" },
      preguntas: [
        { nivel: "A2", enunciado: "When was George Washington President?", opciones: ["From 1776 to 1783", "From 1789 to 1797", "From 1797 to 1799", "From 1799 to 1807"], correcta: 1 },
        { nivel: "B1", enunciado: "How did Washington feel about becoming President?", opciones: ["He had always wanted the job.", "He wanted to retire, but accepted it as his duty.", "He refused at first and then changed his mind for money.", "He was forced by the British."], correcta: 1 },
        { nivel: "B1", enunciado: "Which of these did Washington establish?", opciones: ["A group of advisors called the Cabinet", "A national army school", "The first American newspaper", "A new capital city in Virginia"], correcta: 0 },
        { nivel: "B2", enunciado: "Why does the speaker say Washington \"had to invent the job\" of President?", opciones: ["He did not like the existing rules.", "Nobody had been President before him.", "The Constitution did not mention a President.", "He wanted to become king."], correcta: 1 },
        { nivel: "B2", enunciado: "According to historian Joseph Ellis, what was one of Washington's best qualities?", opciones: ["His military strength", "His wealth", "His ability to give up power", "His skill with foreign languages"], correcta: 2 },
        { nivel: "B1", enunciado: "What did Washington's will order?", opciones: ["That his land be sold", "That his slaves be freed after his wife's death", "That he be buried in New York", "That his sword be returned to the army"], correcta: 1 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Email: Change of Exam Date",
      texto: `Subject: Change of date for the Biology 101 midterm exam

Dear students,

I am writing to inform you that the midterm exam for Biology 101 will not take place on Thursday, October 17, as originally planned. Because the main lecture hall will be used for a conference that week, the exam has been moved to Monday, October 21, at 9:00 a.m. in Room B12.

The exam will last 90 minutes and will include all the topics we have studied from Unit 1 to Unit 5. Unit 6, which we will begin next week, will not be included. Please bring a pencil, an eraser and your student ID card. Calculators are not necessary, and mobile phones must be switched off and left in your bags.

Since some of you asked for extra help, my teaching assistant, Sofía, will hold a review session on Friday, October 18, from 2:00 to 4:00 p.m. in the library seminar room. Attendance is optional, but I strongly recommend it, especially if you had difficulties with the last quiz.

If you have another exam at the same time on October 21, please write to me before Wednesday so that we can find a solution.

Best wishes,
Dr. Helen Brooks`,
      preguntas: [
        { nivel: "A2", enunciado: "When is the new exam date?", opciones: ["Thursday, October 17", "Friday, October 18", "Monday, October 21", "Wednesday, October 23"], correcta: 2 },
        { nivel: "A2", enunciado: "Why was the exam moved?", opciones: ["The professor is sick.", "The lecture hall is needed for a conference.", "Students asked for more time.", "Room B12 is being repaired."], correcta: 1 },
        { nivel: "B1", enunciado: "Which unit will NOT be on the exam?", opciones: ["Unit 1", "Unit 3", "Unit 5", "Unit 6"], correcta: 3 },
        { nivel: "B1", enunciado: "What should a student with another exam at the same time do?", opciones: ["Go to the review session", "Contact Dr. Brooks before Wednesday", "Take the exam on Thursday", "Talk to Sofía during the exam"], correcta: 1 },
      ],
    },
    {
      tiempo: 540,
      titulo: "The Journey of a Coffee Bean",
      texto: `For millions of people, the day does not really begin until they have had a cup of coffee. Yet few of them think about the long journey that the coffee in their cup has made, or about the people who made it possible.

Coffee grows in a narrow area around the equator often called the "coffee belt," which includes countries in Latin America, Africa and Asia. The plant needs a warm climate, regular rain and, for the best varieties, high altitude. The fruit of the coffee plant is a small red berry called a "cherry," and the coffee bean is actually the seed inside it. On many farms, cherries are still picked by hand, because they do not all ripen at the same time. A skilled picker may collect around 50 kilos of cherries in a day, which will produce only about ten kilos of roasted coffee.

After picking, the seeds are separated from the fruit, dried and sorted. They are then exported as "green coffee," which has almost no smell. The characteristic aroma appears only when the beans are roasted, usually in the countries where the coffee will be consumed. Roasting is a delicate process: a few minutes too long can make the coffee bitter, while too short a time leaves it sour.

The economics of coffee are often unfair to the people at the beginning of the chain. Coffee is traded on international markets, and its price can rise or fall dramatically from one year to the next. When prices are low, many small farmers earn less than it costs them to produce their harvest. For this reason, some organizations offer "fair trade" certification, which guarantees farmers a minimum price and supports community projects.

Climate change adds a new threat. Rising temperatures and irregular rain are making some traditional growing areas less suitable, and scientists predict that the land appropriate for coffee could shrink considerably in the coming decades. Farmers are responding by moving to higher land, planting trees to give shade and testing varieties that resist heat and disease.

So the next time you drink a cup of coffee, remember that it is the result of the work of many hands, and of a fragile balance between nature and the global economy.`,
      preguntas: [
        { nivel: "A2", enunciado: "What is a coffee bean, according to the text?", opciones: ["The leaf of the plant", "The seed inside a red berry", "A type of flower", "The root of the plant"], correcta: 1 },
        { nivel: "B1", enunciado: "Why are cherries often picked by hand?", opciones: ["Machines are illegal.", "They do not all become ripe at the same time.", "Hand-picked coffee is cheaper.", "The farms are too small for machines."], correcta: 1 },
        { nivel: "B1", enunciado: "When does coffee get its typical smell?", opciones: ["When it is picked", "When it is dried", "When it is roasted", "When it is exported"], correcta: 2 },
        { nivel: "B1", enunciado: "What does fair trade certification guarantee?", opciones: ["A minimum price for farmers", "Higher quality coffee", "Lower prices for consumers", "Free transport to other countries"], correcta: 0 },
        { nivel: "B2", enunciado: "The word \"shrink\" in paragraph 5 is closest in meaning to…", opciones: ["become wetter", "become smaller", "become richer", "become warmer"], correcta: 1 },
        { nivel: "B2", enunciado: "What is the main idea of the passage?", opciones: ["Coffee is bad for the environment.", "Coffee production involves complex work and economic and climate challenges.", "Roasting is the most important step in coffee production.", "Coffee is only grown in Latin America."], correcta: 1 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Many university students continue living with their families, while others move into their own apartment or a student residence.\nWhat are the advantages and disadvantages of each option? Which one do you prefer and why?",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Talk about a piece of technology that you use every day.\nWhat is it, how do you use it, and how would your life be different without it?",
  },
};
