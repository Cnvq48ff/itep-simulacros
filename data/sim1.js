(window.SIMULACROS = window.SIMULACROS || {})[1] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I wash my hands with soap and ___.", opciones: ["water", "bread", "paper", "chair"], correcta: 0, explicacion: "water = agua." },
      { nivel: "A1", enunciado: "It's very cold. Please close the ___.", opciones: ["window", "apple", "song", "shoe"], correcta: 0, explicacion: "window = ventana." },
      { nivel: "A2", enunciado: "My brother is a ___; he works in a hospital and helps sick people.", opciones: ["nurse", "lawyer", "pilot", "farmer"], correcta: 0, explicacion: "nurse = enfermero/a." },
      { nivel: "A2", enunciado: "I can't ___ my keys. Have you seen them?", opciones: ["find", "look", "search", "watch"], correcta: 0, explicacion: "find = encontrar (look y search necesitan for)." },
      { nivel: "A2", enunciado: "We ___ the bus because we woke up late.", opciones: ["missed", "lost", "failed", "left"], correcta: 0, explicacion: "miss the bus = perder el bus." },
      { nivel: "B1", enunciado: "The concert was ___ because the singer was ill.", opciones: ["cancelled", "refused", "denied", "removed"], correcta: 0, explicacion: "cancel = cancelar." },
      { nivel: "B1", enunciado: "She ___ a lot of money by cooking at home instead of eating out.", opciones: ["saves", "spares", "earns", "wins"], correcta: 0, explicacion: "save money = ahorrar." },
      { nivel: "B1", enunciado: "Can you ___ me some money until Friday?", opciones: ["lend", "borrow", "rent", "owe"], correcta: 0, explicacion: "lend = prestar (a alguien); borrow = pedir prestado." },
      { nivel: "B2", enunciado: "The government plans to ___ plastic bags in supermarkets because they pollute the ocean.", opciones: ["ban", "blame", "bend", "boost"], correcta: 0, explicacion: "ban = prohibir." },
      { nivel: "B2", enunciado: "After months of negotiations, the two companies finally reached an ___.", opciones: ["agreement", "accomplishment", "assessment", "attendance"], correcta: 0, explicacion: "reach an agreement = llegar a un acuerdo." },
      { nivel: "B2", enunciado: "The new law will come into ___ on January 1st.", opciones: ["force", "strength", "energy", "control"], correcta: 0, explicacion: "come into force = entrar en vigor." },
      { nivel: "C1", enunciado: "His explanation was so ___ that nobody in the room understood what he meant.", opciones: ["convoluted", "concise", "lucid", "candid"], correcta: 0, explicacion: "convoluted = enrevesado, complicado." },
      { nivel: "C1", enunciado: "Smartphones have become ___; you see them everywhere, in every country.", opciones: ["ubiquitous", "obsolete", "scarce", "fragile"], correcta: 0, explicacion: "ubiquitous = omnipresente." },
      { nivel: "A1", partes: ["He", "don't", "like", "coffee"], final: " in the morning.", correcta: 1, explicacion: "Tercera persona: He doesn't like." },
      { nivel: "A1", partes: ["They", "lives", "in a big", "house"], final: " near the park.", correcta: 1, explicacion: "They + live (sin -s)." },
      { nivel: "A2", partes: ["Yesterday", "I see", "my friends", "at the mall"], final: ".", correcta: 1, explicacion: "Yesterday → pasado: I saw." },
      { nivel: "A2", partes: ["How much", "people", "came to", "the party"], final: "?", correcta: 0, explicacion: "People es contable → How many." },
      { nivel: "A2", partes: ["She is", "the most tall", "student", "in our class"], final: ".", correcta: 1, explicacion: "Superlativo de tall → the tallest." },
      { nivel: "B1", partes: ["I have been", "waiting here", "since", "two hours"], final: ".", correcta: 2, explicacion: "Con duración se usa for, no since: for two hours." },
      { nivel: "B1", partes: ["The book", "who", "I borrowed", "was very interesting"], final: ".", correcta: 1, explicacion: "Para cosas el relativo es which/that, no who." },
      { nivel: "B1", partes: ["He suggested", "to go", "to the museum", "on Sunday"], final: ".", correcta: 1, explicacion: "Suggest + -ing: suggested going." },
      { nivel: "B1", partes: ["Neither the teacher", "nor the students", "was", "ready for the fire drill"], final: ".", correcta: 2, explicacion: "Con neither…nor el verbo concuerda con el sujeto más cercano (students) → were." },
      { nivel: "B2", partes: ["Had I", "known", "about the traffic,", "I would leave"], final: " earlier.", correcta: 3, explicacion: "Tercer condicional invertido → I would have left." },
      { nivel: "B2", partes: ["Hardly", "we had", "sat down", "when the phone rang"], final: ".", correcta: 1, explicacion: "Tras Hardly al inicio hay inversión: had we sat down." },
      { nivel: "B2", partes: ["The amount of", "students", "applying this year", "has increased"], final: ".", correcta: 0, explicacion: "Con sustantivo contable plural se usa The number of, no The amount of." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: The Important Meeting",
      contexto: "Coworkers at a TV studio talk before an important meeting with their boss, Ms. Weaver.",
      audio: "audio/s1-l1.mp3", duracion: 162, reproducciones: 2, tiempo: 474,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 1: Budget Cuts", url: "https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson1/3960391.html" },
      preguntas: [
        { nivel: "A2", enunciado: "What do Anna and Jonathan think the meeting is about?", opciones: ["New computers", "Budget cuts", "A holiday party", "A new boss"], correcta: 1 },
        { nivel: "A2", enunciado: "Who did Jonathan hear talking about the topic?", opciones: ["Ms. Weaver", "A reporter", "Mark in accounting", "Many people in the building"], correcta: 2 },
        { nivel: "B1", enunciado: "Why does Anna decide to stop talking about it?", opciones: ["She is late for work.", "She thinks gossip starts rumors.", "Jonathan is angry with her.", "The boss is listening."], correcta: 1 },
        { nivel: "B1", enunciado: "What is the real reason for the meeting?", opciones: ["To fire several employees", "To introduce a new teacher", "To praise the team and give new assignments", "To talk about a crime"], correcta: 2 },
        { nivel: "B2", enunciado: "Why is the end of the conversation surprising?", opciones: ["The only person who lost his job is the one who started the rumor.", "Ms. Weaver decides to leave the company.", "Anna becomes the new boss.", "Everyone receives a raise."], correcta: 0 },
      ],
    },
    {
      titulo: "Talk: Robert Goddard, Rocket Scientist",
      contexto: "Listen to a short talk about an American scientist.",
      audio: "audio/s1-l2.mp3", duracion: 204, reproducciones: 1, tiempo: 354,
      fuente: { titulo: "American Inventors: Rocket Scientist Robert Goddard", url: "https://learningenglish.voanews.com/a/american-inventors-rocket-scientist-robert-goddard/7979682.html" },
      preguntas: [
        { nivel: "A2", enunciado: "How does NASA describe Robert Goddard?", opciones: ["As the first astronaut", "As the father of modern rocket propulsion", "As the inventor of the airplane", "As a famous weather scientist"], correcta: 1 },
        { nivel: "B1", enunciado: "What did Goddard successfully launch in 1926?", opciones: ["The first weather balloon", "The first rocket to reach the moon", "The world's first liquid-fuel rocket", "The first airplane"], correcta: 2 },
        { nivel: "B1", enunciado: "Historians compare the importance of his liquid-fuel rocket flight to…", opciones: ["the first trip to the moon", "the first airplane flight by the Wright brothers", "the invention of the telephone", "the first car engine"], correcta: 1 },
        { nivel: "B1", enunciado: "Which organization gave Goddard money and support during his early research?", opciones: ["NASA", "The U.S. Army", "The Smithsonian Institution", "A university in Europe"], correcta: 2 },
        { nivel: "B2", enunciado: "Why did many people think Goddard was foolish?", opciones: ["He used dangerous chemicals.", "He said a rocket could one day reach the moon.", "He refused to publish his work.", "His rockets often exploded."], correcta: 1 },
        { nivel: "B2", enunciado: "What is the speaker's main point at the end of the talk?", opciones: ["Goddard's ideas are no longer useful.", "Modern rockets are completely different from Goddard's.", "Goddard's ideas are still used in rockets today.", "Goddard regretted his work on rockets."], correcta: 2 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "Central Library: New Opening Hours",
      texto: `Starting on Monday, March 3, the Central Library will change its opening hours to give students more time to study before final exams.

From Monday to Thursday, the library will open at 7:00 a.m. and close at midnight. On Fridays, it will close earlier, at 8:00 p.m. On Saturdays, the library will be open from 9:00 a.m. to 6:00 p.m. It will stay closed on Sundays, as before.

The quiet study rooms on the third floor can now be reserved online. Each student can book a room for a maximum of three hours per day. If you do not arrive within fifteen minutes of your reservation time, the room will be given to another student.

Please remember that food is not allowed anywhere in the library. Drinks in bottles with a lid are permitted, except in the rare books section on the second floor.

The library café on the ground floor will also open longer: it will now serve hot drinks and sandwiches until 10:00 p.m. from Monday to Thursday.

If you have questions about the new hours, please speak to the staff at the information desk or write to library@university.edu.`,
      preguntas: [
        { nivel: "A2", enunciado: "What time does the library close on Fridays?", opciones: ["At 6:00 p.m.", "At 8:00 p.m.", "At 10:00 p.m.", "At midnight"], correcta: 1 },
        { nivel: "A2", enunciado: "What happens if a student arrives 20 minutes late for a study room?", opciones: ["They must pay a fine.", "They get only one hour.", "Another student can get the room.", "They must book again online."], correcta: 2 },
        { nivel: "B1", enunciado: "Where are drinks NOT allowed?", opciones: ["In the quiet study rooms", "On the ground floor", "In the rare books section", "In the café"], correcta: 2 },
        { nivel: "B1", enunciado: "What is the main purpose of the new hours?", opciones: ["To save money on staff", "To help students prepare for exams", "To make the café more popular", "To close the library on Sundays"], correcta: 1 },
      ],
    },
    {
      tiempo: 540,
      titulo: "Why Sleep Matters for Learning",
      texto: `Many university students believe that the best way to prepare for an important exam is to stay awake all night studying. Recent research, however, suggests that this habit may actually reduce their chances of success.

Scientists have known for many years that sleep plays a central role in memory. During the day, the brain collects a large amount of new information, but much of it is stored only temporarily. While we sleep, especially during the deep stages of sleep, the brain replays and organizes these experiences. Connections that are useful become stronger, while unimportant details are gradually removed. In simple terms, sleep helps to move knowledge from short-term to long-term memory.

In one well-known experiment, two groups of students learned a list of word pairs in the evening. The first group slept normally, while the second group was kept awake. Both groups were tested the next afternoon, after the second group had been allowed to rest. Even so, the students who had slept immediately after learning remembered around 20 percent more word pairs than those who had not.

Lack of sleep does not only affect memory. People who sleep less than six hours a night often find it harder to concentrate, make more careless mistakes and feel more stressed. These effects can be especially serious during exam periods, when students need to think clearly and quickly.

Experts therefore recommend a different strategy. Instead of studying for many hours the night before a test, students should spread their revision over several days and get between seven and nine hours of sleep each night. Short reviews of the material just before going to bed may be particularly effective, since the brain will process that information while the student sleeps.

Of course, changing habits is not always easy. Many students have jobs, family responsibilities or long journeys to university. Nevertheless, researchers argue that even small changes, such as going to bed at the same time every night or avoiding screens for an hour before sleeping, can make a noticeable difference to both health and academic results.`,
      preguntas: [
        { nivel: "A2", enunciado: "What do many students believe, according to the first paragraph?", opciones: ["Sleeping a lot helps on exams.", "Studying all night is a good way to prepare.", "Exams should be in the afternoon.", "Research about sleep is not useful."], correcta: 1 },
        { nivel: "B1", enunciado: "What happens in the brain during deep sleep?", opciones: ["It stops working completely.", "It forgets everything learned that day.", "It organizes and strengthens useful information.", "It collects new information from outside."], correcta: 2 },
        { nivel: "B1", enunciado: "In the experiment, the students who slept after learning…", opciones: ["remembered about 20 percent more word pairs.", "were tested in the evening.", "learned more word pairs than the other group.", "were more stressed the next day."], correcta: 0 },
        { nivel: "B1", enunciado: "Which is NOT mentioned as an effect of sleeping less than six hours?", opciones: ["Difficulty concentrating", "More careless mistakes", "Higher stress", "Getting sick more often"], correcta: 3 },
        { nivel: "B2", enunciado: "The word \"spread\" in paragraph 5 is closest in meaning to…", opciones: ["reduce", "distribute", "repeat", "cancel"], correcta: 1 },
        { nivel: "B2", enunciado: "What can be inferred from the last paragraph?", opciones: ["Students with jobs cannot improve their sleep.", "Only big changes in habits are effective.", "Simple, regular routines can help even busy students.", "Screens are the main cause of bad exam results."], correcta: 2 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Some universities require students to attend every class, while others let students decide whether to come.\nWhich policy do you prefer? Explain your opinion with specific reasons and examples.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Describe a place in your city that you like to visit.\nWhere is it, what do you do there, and why is it special for you?",
  },
};
