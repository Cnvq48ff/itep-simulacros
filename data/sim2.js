(window.SIMULACROS = window.SIMULACROS || {})[2] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I'm hungry. Let's ___ something.", opciones: ["eat", "sleep", "drive", "wear"], correcta: 0, explicacion: "eat = comer." },
      { nivel: "A1", enunciado: "My father ___ a red car.", opciones: ["has", "is", "does", "goes"], correcta: 0, explicacion: "have = tener." },
      { nivel: "A2", enunciado: "Turn ___ the TV, please. I'm trying to sleep.", opciones: ["off", "on", "up", "in"], correcta: 0, explicacion: "turn off = apagar." },
      { nivel: "A2", enunciado: "The museum is ___ on Mondays, so we can't visit it today.", opciones: ["closed", "empty", "finished", "broken"], correcta: 0, explicacion: "closed = cerrado." },
      { nivel: "A2", enunciado: "I'd like to ___ a table for two at eight o'clock.", opciones: ["book", "buy", "take", "write"], correcta: 0, explicacion: "book a table = reservar una mesa." },
      { nivel: "B1", enunciado: "Smoking can ___ your health.", opciones: ["damage", "wound", "break", "bruise"], correcta: 0, explicacion: "damage = dañar." },
      { nivel: "B1", enunciado: "We need to ___ a decision before Friday.", opciones: ["make", "do", "give", "put"], correcta: 0, explicacion: "make a decision = tomar una decisión." },
      { nivel: "B1", enunciado: "The flight was ___ for three hours because of the storm.", opciones: ["delayed", "slowed", "waited", "later"], correcta: 0, explicacion: "delay = retrasar." },
      { nivel: "B2", enunciado: "Before buying a car, it's wise to ___ prices at different dealers.", opciones: ["compare", "compete", "compute", "compose"], correcta: 0, explicacion: "compare = comparar." },
      { nivel: "B2", enunciado: "She was ___ to accept the job because it meant moving far from her family.", opciones: ["reluctant", "eager", "proud", "keen"], correcta: 0, explicacion: "reluctant = reacio, poco dispuesto." },
      { nivel: "B2", enunciado: "The company had to ___ 200 workers when sales fell.", opciones: ["lay off", "put off", "take off", "set off"], correcta: 0, explicacion: "lay off = despedir (por falta de trabajo)." },
      { nivel: "C1", enunciado: "The professor's comments were ___; she pointed out every small mistake in my essay.", opciones: ["meticulous", "negligent", "cursory", "vague"], correcta: 0, explicacion: "meticulous = minucioso." },
      { nivel: "C1", enunciado: "Rising unemployment could ___ the problem of poverty in the region.", opciones: ["exacerbate", "alleviate", "eradicate", "mitigate"], correcta: 0, explicacion: "exacerbate = agravar, empeorar." },
      { nivel: "A1", partes: ["I", "am", "student", "at the university"], final: ".", correcta: 2, explicacion: "Falta el artículo: a student." },
      { nivel: "A1", partes: ["Where", "does", "your parents", "work"], final: "?", correcta: 1, explicacion: "Parents es plural → do." },
      { nivel: "A2", partes: ["I didn't", "went", "to work", "yesterday"], final: ".", correcta: 1, explicacion: "Después de didn't va el verbo base: go." },
      { nivel: "A2", partes: ["There are", "much", "cars", "on the road today"], final: ".", correcta: 1, explicacion: "Contable plural → many." },
      { nivel: "A2", partes: ["My brother", "is", "more older", "than me"], final: ".", correcta: 2, explicacion: "Doble comparativo; lo correcto es older." },
      { nivel: "B1", partes: ["She has", "already", "finish", "her homework"], final: ".", correcta: 2, explicacion: "Presente perfecto → has finished." },
      { nivel: "B1", partes: ["I am", "interesting", "in learning", "Japanese"], final: ".", correcta: 1, explicacion: "Para lo que siente la persona → interested." },
      { nivel: "B1", partes: ["If he", "will call", "me, I", "will tell him the news"], final: ".", correcta: 1, explicacion: "En la cláusula con if del primer condicional no va will: If he calls." },
      { nivel: "B1", partes: ["The informations", "that you gave", "me was", "very useful"], final: ".", correcta: 0, explicacion: "Information es incontable y no lleva -s: The information." },
      { nivel: "B2", partes: ["Not only", "he speaks", "four languages, but he also", "teaches them"], final: ".", correcta: 1, explicacion: "Not only al inicio exige inversión: does he speak." },
      { nivel: "B2", partes: ["The manager insisted", "that every employee", "attends", "the training session"], final: ".", correcta: 2, explicacion: "Subjuntivo tras insist that: attend." },
      { nivel: "B2", partes: ["Despite of", "the heavy rain,", "the match", "continued"], final: ".", correcta: 0, explicacion: "Despite no lleva of (in spite of sí)." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: A New Assignment",
      contexto: "Anna's boss gives her a new assignment. Then Anna meets her friend Pete in a café.",
      audio: "audio/s2-l1.mp3", duracion: 111, reproducciones: 2, tiempo: 373,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 2: The Interview", url: "https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-2/3960471.html" },
      preguntas: [
        { nivel: "A2", enunciado: "What will Anna do in her new assignment?", opciones: ["Report traffic from a helicopter", "Host and report", "Write a book", "Work in accounting"], correcta: 1 },
        { nivel: "B1", enunciado: "What kind of partner does Ms. Weaver want for Anna?", opciones: ["Someone very similar to her", "Someone with a lot of experience", "Someone very different from her", "Someone who is a good writer"], correcta: 2 },
        { nivel: "A2", enunciado: "What was Pete doing when Anna arrived?", opciones: ["Eating lunch", "Looking for work and doing a crossword", "Interviewing someone", "Reading the news on TV"], correcta: 1 },
        { nivel: "B1", enunciado: "What does Anna offer Pete?", opciones: ["Money for the café", "A job hosting a talk show with her", "Her old chair", "A ticket to a concert"], correcta: 1 },
        { nivel: "A2", enunciado: "When is Pete's interview?", opciones: ["Today at 10 a.m.", "Tomorrow at 10 a.m.", "Tomorrow at 2 p.m.", "Next week"], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: The Wright Brothers",
      contexto: "Listen to a short talk about two American inventors.",
      audio: "audio/s2-l2.mp3", duracion: 212, reproducciones: 1, tiempo: 362,
      fuente: { titulo: "Wilbur and Orville Wright: The First Airplane", url: "https://learningenglish.voanews.com/a/wilbur-and-orville-wright-the-first-airplane/7998765.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Where did the Wright brothers test their flying machines?", opciones: ["In Dayton, Ohio", "Near Kitty Hawk, North Carolina", "In Paris, France", "In Washington, D.C."], correcta: 1 },
        { nivel: "B1", enunciado: "Why did they choose that place for their tests?", opciones: ["It was near their home.", "It had the best wind conditions.", "It had a large airport.", "The government asked them to go there."], correcta: 1 },
        { nivel: "A2", enunciado: "How long was Orville in the air on the first flight?", opciones: ["12 seconds", "36 seconds", "12 minutes", "One hour"], correcta: 0 },
        { nivel: "B1", enunciado: "How did newspapers react to the first flights?", opciones: ["They wrote many stories about them.", "Very few newspapers reported them.", "They said the flights were false.", "They paid the brothers for photos."], correcta: 1 },
        { nivel: "B2", enunciado: "What finally made the brothers famous in 1908?", opciones: ["A book they wrote about flight", "Successful public flights in France and the United States", "A flight across the Atlantic Ocean", "Winning a prize from a newspaper"], correcta: 1 },
        { nivel: "B2", enunciado: "What does the speaker say about the brothers after they became famous?", opciones: ["They moved to France permanently.", "They stopped working on airplanes.", "They were not looking for fame and kept improving their airplanes.", "They started a war against other inventors."], correcta: 2 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Join the Language Exchange Club!",
      texto: `Do you want to practice English with real people and make new friends at the same time? Then come to the Language Exchange Club!

We meet every Wednesday from 5:30 to 7:00 p.m. in Room 204 of the Humanities Building. Each meeting has two parts. In the first part, Spanish speakers and English speakers sit together in pairs and talk in English for 40 minutes. In the second part, they change and speak Spanish. Our volunteers suggest a different topic each week, such as food, music, travel or jobs, but you can talk about anything you like.

You do not need a high level of English to join. Many of our members are beginners, and everyone is patient and friendly. The only rule is that you must try to speak only the language of each part, even if you make mistakes.

Membership is free for students of the university. Visitors from outside the university can join for a small fee of five dollars per semester, which we use to buy coffee and snacks.

Once a month, instead of the regular meeting, we organize a social activity: a movie night, a city walk or a cooking class. These activities are announced on our notice board and on our social media page.

To join, simply come to any Wednesday meeting. If you would like more information, send a message to Laura Méndez, the club coordinator.`,
      preguntas: [
        { nivel: "A2", enunciado: "How long do people speak English at each meeting?", opciones: ["30 minutes", "40 minutes", "90 minutes", "Half the day"], correcta: 1 },
        { nivel: "A2", enunciado: "Who has to pay to join the club?", opciones: ["All students", "Beginners", "People who are not university students", "The volunteers"], correcta: 2 },
        { nivel: "B1", enunciado: "What is the only rule of the club?", opciones: ["Arrive on time every week", "Use only the language of each part", "Choose the topic of conversation", "Bring coffee and snacks"], correcta: 1 },
        { nivel: "B1", enunciado: "What happens once a month?", opciones: ["There is no meeting at all.", "A social activity replaces the usual meeting.", "Members take an English test.", "New coordinators are chosen."], correcta: 1 },
      ],
    },
    {
      tiempo: 540,
      titulo: "Gardens on the Roof",
      texto: `In many large cities around the world, a quiet change is taking place above people's heads. Roofs that were once empty and grey are being turned into green spaces where vegetables, herbs and flowers grow. These rooftop gardens are becoming popular not only because they look attractive, but also because they offer a surprising number of practical benefits.

The first advantage is related to temperature. Cities are usually several degrees warmer than the countryside around them, a phenomenon known as the "urban heat island." Concrete and dark roofs absorb heat during the day and release it at night. Plants, on the other hand, cool the air through a natural process in which water evaporates from their leaves. Studies have found that a building with a green roof can need up to 25 percent less energy for air conditioning in summer.

Rooftop gardens can also help with rainwater. In heavy storms, water runs quickly off hard surfaces and can overload the drainage system, causing floods in the streets. Soil and plants hold a large part of that water and release it slowly, which reduces the risk of flooding.

In addition, many community groups use rooftop gardens to produce fresh food. In some neighborhoods where supermarkets are far away or expensive, residents grow tomatoes, lettuce and beans for their own families. Schools have started similar projects so that children can learn where food comes from.

However, creating a garden on a roof is not simple. The structure of the building must be strong enough to carry the weight of wet soil, which can be very heavy. Engineers usually need to check the roof first, and special waterproof layers must be installed to protect the building. These steps make the initial cost relatively high.

For this reason, some city governments now offer financial help or lower taxes to owners who install green roofs. Supporters argue that the long-term savings in energy and the benefits for the community more than justify the investment.`,
      preguntas: [
        { nivel: "A2", enunciado: "What grows in the rooftop gardens described in the text?", opciones: ["Only flowers", "Trees and grass", "Vegetables, herbs and flowers", "Only vegetables for supermarkets"], correcta: 2 },
        { nivel: "B1", enunciado: "What is the \"urban heat island\"?", opciones: ["A park in the middle of a city", "The fact that cities are warmer than the countryside", "A type of dark roof", "A building with air conditioning"], correcta: 1 },
        { nivel: "B1", enunciado: "How do rooftop gardens reduce flooding?", opciones: ["They send water directly to the streets.", "They hold rainwater and release it slowly.", "They stop rain from falling on the city.", "They make the drainage system bigger."], correcta: 1 },
        { nivel: "B1", enunciado: "Why do engineers need to check the roof first?", opciones: ["Wet soil can be very heavy.", "Plants need a lot of sunlight.", "The government requires a garden.", "Roofs are usually too cold."], correcta: 0 },
        { nivel: "B2", enunciado: "The word \"justify\" in the last paragraph is closest in meaning to…", opciones: ["hide", "give a good reason for", "reduce", "replace"], correcta: 1 },
        { nivel: "B2", enunciado: "What is the author's general attitude toward rooftop gardens?", opciones: ["Mostly positive, while recognizing some difficulties", "Completely negative because of the cost", "Neutral, with no opinion", "Worried that they cause floods"], correcta: 0 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Many universities now offer courses online as well as in the classroom.\nDo you think it is better to study online or in person? Give specific reasons and examples to support your answer.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Talk about a person who has had an important influence on your life.\nWho is this person, what did they do, and how did they influence you?",
  },
};
