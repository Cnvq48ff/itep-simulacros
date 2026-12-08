(window.SIMULACROS = window.SIMULACROS || {})[8] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I need a ___ to write my name.", opciones: ["pen", "spoon", "plate", "cup"], correcta: 0, explicacion: "pen = bolígrafo." },
      { nivel: "A1", enunciado: "My cat likes to drink ___.", opciones: ["milk", "bread", "salt", "rice"], correcta: 0, explicacion: "milk = leche." },
      { nivel: "A2", enunciado: "Can you ___ me the salt, please?", opciones: ["pass", "borrow", "take", "carry"], correcta: 0, explicacion: "pass = pasar, alcanzar." },
      { nivel: "A2", enunciado: "I'm going to the ___ to buy some medicine.", opciones: ["pharmacy", "library", "bakery", "stadium"], correcta: 0, explicacion: "pharmacy = farmacia." },
      { nivel: "A2", enunciado: "She ___ English very well.", opciones: ["speaks", "says", "tells", "talks"], correcta: 0, explicacion: "speak a language = hablar un idioma." },
      { nivel: "B1", enunciado: "I'm sorry, I didn't ___ to break your glass. It was an accident.", opciones: ["mean", "think", "agree", "offer"], correcta: 0, explicacion: "mean to = tener la intención de." },
      { nivel: "B1", enunciado: "The teacher asked us to ___ the text into Spanish.", opciones: ["translate", "transfer", "transform", "transport"], correcta: 0, explicacion: "translate = traducir." },
      { nivel: "B1", enunciado: "Could you ___ an eye on my bag while I go to the toilet?", opciones: ["keep", "take", "have", "put"], correcta: 0, explicacion: "keep an eye on = vigilar." },
      { nivel: "B2", enunciado: "The results of the study were ___ with earlier research.", opciones: ["consistent", "constant", "considerate", "conscious"], correcta: 0, explicacion: "consistent with = coherente con." },
      { nivel: "B2", enunciado: "The festival ___ thousands of tourists every year.", opciones: ["attracts", "attaches", "attends", "attempts"], correcta: 0, explicacion: "attract = atraer." },
      { nivel: "B2", enunciado: "Many students find it hard to ___ their time between work and study.", opciones: ["allocate", "allege", "allude", "allure"], correcta: 0, explicacion: "allocate = asignar, repartir." },
      { nivel: "C1", enunciado: "The report was full of ___ information that could easily have been removed.", opciones: ["superfluous", "indispensable", "pertinent", "salient"], correcta: 0, explicacion: "superfluous = superfluo, innecesario." },
      { nivel: "C1", enunciado: "He was ___ about his plans and refused to give any details.", opciones: ["reticent", "garrulous", "forthcoming", "candid"], correcta: 0, explicacion: "reticent = reservado, reacio a hablar." },
      { nivel: "A1", partes: ["Do", "she", "like", "pizza"], final: "?", correcta: 0, explicacion: "Tercera persona → Does she like…?" },
      { nivel: "A1", partes: ["We", "has", "a big", "garden"], final: ".", correcta: 1, explicacion: "We → have." },
      { nivel: "A2", partes: ["I", "am", "agree", "with you"], final: ".", correcta: 1, explicacion: "Agree es verbo: I agree (sin am)." },
      { nivel: "A2", partes: ["He", "didn't", "came", "to the party"], final: ".", correcta: 2, explicacion: "Después de didn't → come." },
      { nivel: "A2", partes: ["I", "need", "some", "informations about the course"], final: ".", correcta: 3, explicacion: "Information es incontable y no lleva -s." },
      { nivel: "B1", partes: ["I", "have lived", "here", "since five years"], final: ".", correcta: 3, explicacion: "Duración → for five years." },
      { nivel: "B1", partes: ["If I", "will see", "him, I'll", "give him your message"], final: ".", correcta: 1, explicacion: "Primer condicional: If I see him." },
      { nivel: "B1", partes: ["The children", "was", "playing", "in the park"], final: ".", correcta: 1, explicacion: "Children es plural → were." },
      { nivel: "B1", partes: ["Everybody", "in my family", "like", "watching football"], final: ".", correcta: 2, explicacion: "Everybody es singular → likes." },
      { nivel: "B2", partes: ["Seldom", "we have", "seen", "such enthusiasm"], final: ".", correcta: 1, explicacion: "Seldom al inicio → inversión: have we seen." },
      { nivel: "B2", partes: ["By the time", "she arrived,", "the train", "has already left"], final: ".", correcta: 3, explicacion: "Anterior a otra acción pasada → had already left." },
      { nivel: "B2", partes: ["The more", "you practice,", "more fluent", "you will become"], final: ".", correcta: 2, explicacion: "Estructura the more…, the more…: the more fluent." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: A Tour of Washington, D.C.",
      contexto: "Anna takes her friend Penelope, who is new in town, on a tour of the city.",
      audio: "audio/s8-l1.mp3", duracion: 132, reproducciones: 2, tiempo: 414,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 6: Will It Float?", url: "https://learningenglish.voanews.com/a/lesson-6-will-it-float/4064553.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Why is Anna taking Penelope on a tour?", opciones: ["Penelope is new to the city.", "It is Penelope's birthday.", "Anna works as a tour guide.", "Penelope won a free ticket."], correcta: 0 },
        { nivel: "A2", enunciado: "Which tour does Anna choose?", opciones: ["Only the bus tour", "Only the boat tour", "Both, in one vehicle", "A walking tour"], correcta: 2 },
        { nivel: "B1", enunciado: "What is special about the D.C. Ducks?", opciones: ["It is a very old train.", "It is a boat with wheels that travels on roads and water.", "It is a bus with no roof.", "It is a helicopter tour."], correcta: 1 },
        { nivel: "B1", enunciado: "According to the fun fact, why was this kind of vehicle created?", opciones: ["To carry tourists around Washington", "To carry people and supplies during World War II", "To clean the river", "To win a race"], correcta: 1 },
        { nivel: "B2", enunciado: "What do Anna and Penelope guess about the boy who tells fun facts?", opciones: ["He is lost and looking for his parents.", "He is the captain's son and helps on the tours.", "He is a famous historian.", "He works at the White House."], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: Learning How to Ask Questions",
      contexto: "Listen to a short report about critical thinking and language learning.",
      audio: "audio/s8-l2.mp3", duracion: 242, reproducciones: 1, tiempo: 392,
      fuente: { titulo: "Learning How to Ask Questions (Education Tips)", url: "https://learningenglish.voanews.com/a/education-tips-improve-critical-thinking-ask-questions/3303557.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Where does Suzanne Meyer work?", opciones: ["At a high school in Texas", "At the English Language Institute of the University of Tennessee", "At VOA Learning English", "At a hospital"], correcta: 1 },
        { nivel: "B1", enunciado: "According to the talk, critical thinking means being able to…", opciones: ["memorize a lot of vocabulary", "collect, evaluate and apply information in a new context", "speak without making mistakes", "read very quickly"], correcta: 1 },
        { nivel: "B1", enunciado: "Why are questions so important in a conversation, according to Meyer?", opciones: ["They are often the first point of contact and guide the conversation.", "They make the conversation shorter.", "They help people avoid answering.", "They are easier than answers."], correcta: 0 },
        { nivel: "B1", enunciado: "How does Meyer describe people who can ask questions?", opciones: ["Shy", "Confident", "Impatient", "Tired"], correcta: 1 },
        { nivel: "B2", enunciado: "In the strategy she describes, questions move from…", opciones: ["easy to impossible", "concrete to abstract", "written to spoken", "personal to secret"], correcta: 1 },
        { nivel: "B2", enunciado: "What is the story in her example activity about?", opciones: ["How different foods affect a person", "How to write a good email", "The history of the university", "How to prepare for an exam"], correcta: 0 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Campus Bike-Share: How It Works",
      texto: `This semester, the university is starting a bike-share program to help students move around campus quickly and without pollution.

There are now twelve bike stations: at the main gate, outside every faculty building, next to the library and beside the sports center. To use a bike, download the CampusRide app and register with your student email. Then scan the code on any bike to unlock it.

The first 30 minutes of every trip are free. After that, you will pay one dollar for each extra half hour. The money is charged to your student account at the end of the month. Bikes must be returned to a station before midnight; if you keep a bike overnight, you will receive a ten-dollar fine.

Helmets are available at the library station and can be borrowed for free with your student card. We strongly recommend wearing one, especially on the busy road between the main gate and the engineering building.

If a bike has a problem, such as a flat tire or broken brakes, report it in the app and leave it at the nearest station. Do not try to repair it yourself.`,
      preguntas: [
        { nivel: "A2", enunciado: "How much does a 25-minute trip cost?", opciones: ["Nothing", "One dollar", "Two dollars", "Ten dollars"], correcta: 0 },
        { nivel: "A2", enunciado: "What do you need to register in the app?", opciones: ["A credit card", "Your student email", "A helmet", "Your home address"], correcta: 1 },
        { nivel: "B1", enunciado: "What happens if a student keeps a bike until the next morning?", opciones: ["The bike is locked forever.", "They pay a ten-dollar fine.", "They lose their student card.", "Nothing, if they return it later."], correcta: 1 },
        { nivel: "B1", enunciado: "What should a student do if the brakes do not work?", opciones: ["Repair them at the sports center", "Take the bike home", "Report it in the app and leave the bike at a station", "Call the engineering building"], correcta: 2 },
      ],
    },
    {
      tiempo: 540,
      titulo: "How Habits Are Made",
      texto: `Every day we perform hundreds of actions without really thinking about them: we brush our teeth, check our phones, take the same route to work. Researchers estimate that around 40 percent of our daily behavior is not the result of conscious decisions but of habits. Understanding how these habits form can help us replace bad ones with better ones.

According to psychologists, a habit usually has three parts. First, there is a cue, a signal that tells the brain to start a certain behavior. It might be a place, a time of day, an emotion or the presence of other people. Second, there is the routine, the behavior itself. Finally, there is the reward, something pleasant that the brain receives and that makes it more likely to repeat the routine the next time the cue appears.

Consider a student who eats a snack every time she feels tired while studying. Tiredness is the cue, eating is the routine, and the short burst of energy and pleasure is the reward. After many repetitions, the connection becomes automatic, and she may reach for food even when she is not hungry.

Because of this structure, experts say it is very difficult to simply stop a habit. A more effective strategy is to keep the same cue and reward but change the routine. The tired student, for example, could stand up and walk for five minutes. She would still get a break and a little energy, but without the extra calories.

Research also shows that new habits take time. In one study, participants needed between 18 and 254 days to make a new behavior automatic, with an average of about two months. Missing one day did not destroy the process, but consistency was important.

The good news is that once a positive habit is established, it requires very little effort to maintain. In that sense, building good habits is like saving money: the effort is greatest at the beginning, but the benefits continue for a long time.`,
      preguntas: [
        { nivel: "A2", enunciado: "About what percentage of our daily behavior comes from habits?", opciones: ["10 percent", "25 percent", "40 percent", "75 percent"], correcta: 2 },
        { nivel: "B1", enunciado: "Which are the three parts of a habit?", opciones: ["Time, place and people", "Cue, routine and reward", "Emotion, decision and result", "Problem, solution and practice"], correcta: 1 },
        { nivel: "B1", enunciado: "In the example, what is the cue?", opciones: ["Eating a snack", "Feeling tired", "Getting energy", "Studying for an exam"], correcta: 1 },
        { nivel: "B1", enunciado: "According to experts, what is the best way to change a bad habit?", opciones: ["Stop it completely in one day", "Change the routine but keep the cue and reward", "Remove all rewards", "Avoid studying when tired"], correcta: 1 },
        { nivel: "B2", enunciado: "The word \"consistency\" in paragraph 5 is closest in meaning to…", opciones: ["speed", "regular repetition", "difficulty", "intelligence"], correcta: 1 },
        { nivel: "B2", enunciado: "Why does the author compare building habits to saving money?", opciones: ["Both are expensive.", "Both require most effort at the start and give long-term benefits.", "Both depend on luck.", "Both are impossible to maintain."], correcta: 1 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Some students prefer to study alone, while others prefer to study in a group.\nWhich do you prefer and why? Support your answer with specific reasons and examples.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Describe a teacher you remember well.\nWhat subject did this person teach, what was special about them, and how did they influence you?",
  },
};
