(window.SIMULACROS = window.SIMULACROS || {})[3] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I read a ___ every night before I go to sleep.", opciones: ["book", "spoon", "door", "bus"], correcta: 0, explicacion: "book = libro." },
      { nivel: "A1", enunciado: "In winter it is ___ and it often snows.", opciones: ["cold", "hot", "sweet", "loud"], correcta: 0, explicacion: "cold = frío." },
      { nivel: "A2", enunciado: "Can you ___ me with my homework?", opciones: ["help", "teach", "explain", "say"], correcta: 0, explicacion: "help someone with = ayudar con." },
      { nivel: "A2", enunciado: "I'm ___ for my glasses. Have you seen them?", opciones: ["looking", "seeing", "watching", "finding"], correcta: 0, explicacion: "look for = buscar." },
      { nivel: "A2", enunciado: "The shop ___ at 9 p.m., so we have to hurry.", opciones: ["closes", "ends", "stops", "finishes"], correcta: 0, explicacion: "close = cerrar." },
      { nivel: "B1", enunciado: "I'm not sure about this plan. Can I ___ it over and tell you tomorrow?", opciones: ["think", "look", "take", "turn"], correcta: 0, explicacion: "think it over = pensarlo bien." },
      { nivel: "B1", enunciado: "The ___ of living in this city is very high; rents are expensive.", opciones: ["cost", "price", "value", "charge"], correcta: 0, explicacion: "cost of living = costo de vida." },
      { nivel: "B1", enunciado: "He ___ his driving test on the third attempt.", opciones: ["passed", "succeeded", "approved", "won"], correcta: 0, explicacion: "pass a test = aprobar un examen (approve es un falso amigo)." },
      { nivel: "B2", enunciado: "The documentary ___ the lives of three families in rural India.", opciones: ["depicts", "deletes", "deposits", "deprives"], correcta: 0, explicacion: "depict = retratar, representar." },
      { nivel: "B2", enunciado: "She has a ___ memory; she can remember every detail of a conversation from years ago.", opciones: ["remarkable", "ridiculous", "reluctant", "regular"], correcta: 0, explicacion: "remarkable = extraordinario." },
      { nivel: "B2", enunciado: "We will ___ with the project as planned, despite the delays.", opciones: ["proceed", "precede", "prevent", "pretend"], correcta: 0, explicacion: "proceed = continuar, seguir adelante." },
      { nivel: "C1", enunciado: "The evidence against him was ___; nobody could argue with it.", opciones: ["irrefutable", "dubious", "flimsy", "inconclusive"], correcta: 0, explicacion: "irrefutable = irrefutable, indiscutible." },
      { nivel: "C1", enunciado: "The minister gave an ___ answer that avoided the journalist's question.", opciones: ["evasive", "explicit", "emphatic", "earnest"], correcta: 0, explicacion: "evasive = evasivo." },
      { nivel: "A1", partes: ["She", "have", "two", "brothers"], final: ".", correcta: 1, explicacion: "Tercera persona → has." },
      { nivel: "A1", partes: ["I", "can to", "swim", "very well"], final: ".", correcta: 1, explicacion: "Después de can no va to." },
      { nivel: "A2", partes: ["We", "was", "very tired", "after the trip"], final: ".", correcta: 1, explicacion: "We → were." },
      { nivel: "A2", partes: ["My father", "doesn't", "likes", "spicy food"], final: ".", correcta: 2, explicacion: "Después de doesn't → like." },
      { nivel: "A2", partes: ["I usually", "go", "to work", "by foot"], final: ".", correcta: 3, explicacion: "Se dice on foot." },
      { nivel: "B1", partes: ["I've known", "her", "for", "we were children"], final: ".", correcta: 2, explicacion: "Antes de una oración (punto de inicio) → since." },
      { nivel: "B1", partes: ["The film", "was so", "bored", "that I fell asleep"], final: ".", correcta: 2, explicacion: "Lo que causa aburrimiento → boring." },
      { nivel: "B1", partes: ["She told me", "that she", "will come", "the next day"], final: ".", correcta: 2, explicacion: "Estilo indirecto en pasado → would come." },
      { nivel: "B1", partes: ["Everyone", "in the office", "have", "a parking space"], final: ".", correcta: 2, explicacion: "Everyone es singular → has." },
      { nivel: "B2", partes: ["Rarely", "I have seen", "such a beautiful", "sunset"], final: ".", correcta: 1, explicacion: "Rarely al inicio → inversión: have I seen." },
      { nivel: "B2", partes: ["The number of", "tourists", "visiting the island", "have doubled"], final: ".", correcta: 3, explicacion: "The number of … es singular → has doubled." },
      { nivel: "B2", partes: ["He is used to", "work", "long hours", "at the hospital"], final: ".", correcta: 1, explicacion: "Be used to + -ing → working." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: Late for the Meeting",
      contexto: "Anna and Pete arrive late to a meeting with Kelly, a consultant who will help with their new show.",
      audio: "audio/s3-l1.mp3", duracion: 177, reproducciones: 2, tiempo: 504,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 3: He Said", url: "https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-3/4027340.html" },
      preguntas: [
        { nivel: "A2", enunciado: "How late are Anna and Pete?", opciones: ["15 minutes", "30 minutes", "43 minutes", "One hour"], correcta: 2 },
        { nivel: "A2", enunciado: "According to Anna, why were they late?", opciones: ["Pete waited for his special coffee.", "The bus did not come.", "Pete forgot the meeting.", "Anna lost her keys."], correcta: 0 },
        { nivel: "B1", enunciado: "How did they travel to work that morning?", opciones: ["They walked, as usual.", "They took a scooter.", "They drove Pete's car.", "They took the subway."], correcta: 1 },
        { nivel: "B1", enunciado: "According to Pete, what made them late?", opciones: ["Anna stopped to feed birds at a pond.", "Anna was talking on the phone.", "Anna had to buy a book.", "Anna missed the bus."], correcta: 0 },
        { nivel: "B2", enunciado: "What idea does Kelly have for the show?", opciones: ["Anna and Pete should work on different shows.", "Each story will be told from two different points of view.", "The show will be about birds in the city.", "Pete will host the show alone."], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: Yellowstone National Park",
      contexto: "Listen to a short talk about a famous park in the United States.",
      audio: "audio/s3-l2.mp3", duracion: 236, reproducciones: 1, tiempo: 386,
      fuente: { titulo: "Yellowstone: The World's First National Park", url: "https://learningenglish.voanews.com/a/yellowstone-the-world-s-first-national-park/7974034.html" },
      preguntas: [
        { nivel: "A2", enunciado: "When was Yellowstone established?", opciones: ["In 1772", "In 1872", "In 1988", "In 2024"], correcta: 1 },
        { nivel: "B1", enunciado: "What lies underneath the park?", opciones: ["An underground river", "An old gold mine", "An ancient supervolcano that is still active", "A large lake of cold water"], correcta: 2 },
        { nivel: "B1", enunciado: "Why is the geyser Old Faithful famous?", opciones: ["It is the tallest geyser in the world.", "It erupts about every 90 minutes.", "It never stops erupting.", "It is the oldest geyser on Earth."], correcta: 1 },
        { nivel: "B1", enunciado: "Why are winters in Yellowstone very cold?", opciones: ["The park is very far north.", "The park is on a high plateau.", "There are no trees in the park.", "Cold winds come from the ocean."], correcta: 1 },
        { nivel: "B2", enunciado: "What does the speaker say about the areas burned by fires in 1988?", opciones: ["They are still completely black.", "They were closed to visitors forever.", "Most are now covered with plants and young trees.", "They became new lakes."], correcta: 2 },
        { nivel: "B2", enunciado: "What does the speaker mean by \"There is still a Wild West in America\"?", opciones: ["Yellowstone keeps a large area of wild nature and animals.", "Life in the western states is dangerous.", "Cowboys still live in the park.", "The park is closed to most people."], correcta: 0 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Message from Your Landlord",
      texto: `Dear tenants,

I would like to remind everyone about a few important things in the building.

First, the elevator will be repaired next Tuesday and Wednesday. During those two days it will not work, so please use the stairs. If you have a medical condition and need help carrying shopping bags, call me and I will arrange help.

Second, rubbish must be taken to the containers in the back yard, not left in the hallways. The green container is for glass, the blue one for paper and the yellow one for plastic. General rubbish goes in the grey container. The collection truck comes on Monday and Thursday mornings.

Third, several neighbors have complained about loud music late at night. Please keep noise to a minimum after 10:00 p.m. on weekdays and after 11:00 p.m. on weekends.

Finally, the rent for next month must be paid by the 5th. From now on, you can pay by bank transfer instead of bringing cash to my office. The bank details are on the notice board in the entrance.

Thank you for your cooperation, and do not hesitate to contact me if you have any problems.

Best regards,
Mr. Patel`,
      preguntas: [
        { nivel: "A2", enunciado: "Why will tenants have to use the stairs next week?", opciones: ["The stairs are new.", "The elevator will be repaired.", "The elevator is too small.", "There will be a fire drill."], correcta: 1 },
        { nivel: "A2", enunciado: "Which container is for paper?", opciones: ["Green", "Blue", "Yellow", "Grey"], correcta: 1 },
        { nivel: "B1", enunciado: "Why does Mr. Patel mention noise?", opciones: ["He is planning a party.", "Some people have complained.", "The building is being repaired.", "Music is not allowed at all."], correcta: 1 },
        { nivel: "B1", enunciado: "What is new about paying the rent?", opciones: ["It must be paid on the 10th.", "It is more expensive now.", "Tenants can now pay by bank transfer.", "Cash is no longer accepted anywhere."], correcta: 2 },
      ],
    },
    {
      tiempo: 540,
      titulo: "The Long Road of the Bicycle",
      texto: `Today the bicycle seems like a simple machine, but it took almost a century of experiments to reach the form we know. Its history shows how many small improvements can together create a technology that changes daily life.

The first ancestor of the bicycle appeared in Germany in 1817. Invented by Karl Drais, it was a wooden frame with two wheels and no pedals. The rider sat on it and pushed the ground with his feet, a little like children do today on balance bikes. Drais's "running machine" was fast on good roads, but most roads at the time were muddy and uneven, so it did not become popular.

In the 1860s, French builders added pedals directly to the front wheel. This made the vehicle faster but also very uncomfortable; its iron wheels and heavy frame earned it the nickname "boneshaker." To go faster, later designers made the front wheel larger and larger. The result was the "high-wheeler," with a front wheel that could be more than a meter and a half tall. It was exciting for young athletic men, but falls were frequent and often dangerous.

The real breakthrough came in the 1880s with the "safety bicycle." It had two wheels of the same size and a chain that transferred power from the pedals to the back wheel. Shortly afterwards, air-filled rubber tires made riding much smoother. Suddenly, the bicycle was comfortable, safe and relatively cheap.

The social impact was enormous. Workers could live farther from factories, and young people could travel to nearby towns on their own. The bicycle was especially important for women: it gave them a new kind of independence and even influenced fashion, as long, heavy skirts were replaced by more practical clothing.

More than a hundred years later, many cities are rediscovering the bicycle as a clean and healthy solution to traffic and pollution, proving that a good idea can remain modern for a very long time.`,
      preguntas: [
        { nivel: "A2", enunciado: "What was special about Karl Drais's machine?", opciones: ["It had a motor.", "It had no pedals.", "It had three wheels.", "It was made of iron."], correcta: 1 },
        { nivel: "B1", enunciado: "Why was the \"running machine\" not popular?", opciones: ["It was too expensive.", "Most roads were in bad condition.", "It was illegal in Germany.", "It was too slow."], correcta: 1 },
        { nivel: "B1", enunciado: "Why was the high-wheeler dangerous?", opciones: ["Its chain often broke.", "Riders often fell from it.", "Its tires had no air.", "It had no brakes at all."], correcta: 1 },
        { nivel: "B1", enunciado: "Which TWO features made the safety bicycle successful, according to the text?", opciones: ["A wooden frame and pedals on the front wheel", "Equal wheels with a chain, and air-filled tires", "A very large front wheel and iron tires", "A motor and a comfortable seat"], correcta: 1 },
        { nivel: "B2", enunciado: "The word \"breakthrough\" in paragraph 4 is closest in meaning to…", opciones: ["accident", "important discovery", "small problem", "repetition"], correcta: 1 },
        { nivel: "B2", enunciado: "What does the author suggest in the final paragraph?", opciones: ["Bicycles are no longer useful.", "The bicycle is still a relevant solution today.", "Cities should ban cars completely.", "Modern bicycles are very different from old ones."], correcta: 1 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Many university students have a part-time job while they study.\nIs it a good idea for students to work while they are at university? Explain your opinion with specific reasons and examples.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Talk about a skill you would like to learn in the future.\nWhat is it, why do you want to learn it, and how will you learn it?",
  },
};
