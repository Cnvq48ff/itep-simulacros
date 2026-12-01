(window.SIMULACROS = window.SIMULACROS || {})[4] = {
  grammar: {
    tiempo: 480,
    items: [
      { nivel: "A1", enunciado: "I ___ from Colombia. Where are you from?", opciones: ["is", "am", "are", "be"], correcta: 1, explicacion: "I → am." },
      { nivel: "A1", enunciado: "Please turn ___ the lights when you leave.", opciones: ["of", "out", "off", "down"], correcta: 2, explicacion: "Apagar → turn off." },
      { nivel: "A1", enunciado: "How ___ is this T-shirt? — Twelve dollars.", opciones: ["many", "much", "old", "long"], correcta: 1, explicacion: "Precio → How much." },
      { nivel: "A2", enunciado: "I ___ my wallet! I can't find it anywhere.", opciones: ["lost", "have lost", "was losing", "lose"], correcta: 1, explicacion: "Resultado presente de una acción pasada → presente perfecto." },
      { nivel: "A2", enunciado: "Maria is the ___ person in our family.", opciones: ["funnier", "most funny", "funniest", "more funny"], correcta: 2, explicacion: "Superlativo de funny → the funniest." },
      { nivel: "A2", enunciado: "You ___ see a doctor about that cough.", opciones: ["should", "would", "may to", "ought"], correcta: 0, explicacion: "Consejo → should." },
      { nivel: "A2", enunciado: "Our flight leaves ___ Monday ___ 6:15 a.m.", opciones: ["in / at", "on / at", "at / on", "on / in"], correcta: 1, explicacion: "Días → on; horas → at." },
      { nivel: "B1", enunciado: "The house ___ last year is already for sale.", opciones: ["built", "building", "was built", "who built"], correcta: 0, explicacion: "Participio con valor pasivo → built." },
      { nivel: "B1", enunciado: "I don't know ___ the meeting starts.", opciones: ["what time", "what time does", "when does", "at what time does"], correcta: 0, explicacion: "Pregunta indirecta sin auxiliar: what time the meeting starts." },
      { nivel: "B1", enunciado: "She has been working here ___ three years.", opciones: ["since", "during", "for", "ago"], correcta: 2, explicacion: "Duración → for." },
      { nivel: "B1", enunciado: "Unless you ___ now, you'll miss the bus.", opciones: ["leave", "don't leave", "will leave", "left"], correcta: 0, explicacion: "Unless ya es negativo y va con presente: unless you leave." },
      { nivel: "B2", enunciado: "She denied ___ the money.", opciones: ["to take", "taking", "take", "that take"], correcta: 1, explicacion: "Deny + -ing." },
      { nivel: "B2", enunciado: "___ the bad weather, the event was a great success.", opciones: ["Although", "In spite of", "Even", "However"], correcta: 1, explicacion: "Antes de sustantivo → In spite of / Despite." },
      { nivel: "A1", partes: ["We", "is", "in the", "classroom"], final: " now.", correcta: 1, explicacion: "We → are." },
      { nivel: "A1", partes: ["My", "brother's name", "are", "Daniel"], final: ".", correcta: 2, explicacion: "Name (singular) → is." },
      { nivel: "A2", partes: ["I", "have", "visited Paris", "two years ago"], final: ".", correcta: 1, explicacion: "Con ago se usa pasado simple: I visited." },
      { nivel: "A2", partes: ["She", "can", "speaks", "three languages"], final: ".", correcta: 2, explicacion: "Después de can → speak." },
      { nivel: "A2", partes: ["There", "isn't", "some", "sugar in the coffee"], final: ".", correcta: 2, explicacion: "Negativa → any." },
      { nivel: "B1", partes: ["I'm", "used to", "get up", "early for work"], final: ".", correcta: 2, explicacion: "Be used to + -ing → getting up." },
      { nivel: "B1", partes: ["If I", "would have", "more time, I", "would travel more"], final: ".", correcta: 1, explicacion: "Segundo condicional: If I had." },
      { nivel: "B1", partes: ["He", "made me", "to wait", "for an hour"], final: ".", correcta: 2, explicacion: "Make + objeto + verbo base: made me wait." },
      { nivel: "B1", partes: ["The police", "is", "investigating", "the accident"], final: ".", correcta: 1, explicacion: "Police lleva verbo en plural: are." },
      { nivel: "B2", partes: ["No sooner", "had we left", "the house", "than it starts raining"], final: ".", correcta: 3, explicacion: "Narración en pasado: than it started raining." },
      { nivel: "B2", partes: ["She would", "rather", "you", "don't tell anyone"], final: ".", correcta: 3, explicacion: "Would rather + sujeto + pasado: didn't tell." },
      { nivel: "B2", partes: ["The scientist,", "whom", "they say", "will win the prize, is from Peru"], final: ".", correcta: 1, explicacion: "Es sujeto de will win → who (they say es un inciso)." },
    ],
  },
  listening: [
    {
      titulo: "Conversation: Is the Circus Art?",
      contexto: "Anna and Pete host a TV show called \"He Said, She Said.\" Today they discuss circus performers.",
      audio: "audio/s4-l1.mp3", duracion: 182, reproducciones: 2, tiempo: 514,
      fuente: { titulo: "Let's Learn English Level 2, Lesson 4: Run Away With the Circus!", url: "https://learningenglish.voanews.com/a/lets-learn-english-level-2-lesson-4-run-away-with-the-circus/4034187.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Where did Anna go recently?", opciones: ["To an art museum", "To a circus festival", "To a sports competition", "To a theater class"], correcta: 1 },
        { nivel: "A2", enunciado: "What does Pete think circus performers are?", opciones: ["Artists", "Athletes", "Actors", "Teachers"], correcta: 1 },
        { nivel: "B1", enunciado: "What is the first thing Anna and Pete agree on?", opciones: ["Circus is an art form.", "The young performers are amazing.", "Juggling is easy.", "The costumes are ugly."], correcta: 1 },
        { nivel: "B1", enunciado: "According to Kate, how is circus different from most sports?", opciones: ["It is not competitive.", "It is more dangerous.", "It needs less training.", "It is only for children."], correcta: 0 },
        { nivel: "B2", enunciado: "What finally makes Pete agree with Anna?", opciones: ["Anna shows him a painting by Rembrandt.", "A performer explains that they play characters and move in artistic ways.", "He tries the trapeze himself.", "The performers win a competition."], correcta: 1 },
      ],
    },
    {
      titulo: "Talk: Gettysburg, Pennsylvania",
      contexto: "Listen to a short talk about a historic place in the United States.",
      audio: "audio/s4-l2.mp3", duracion: 233, reproducciones: 1, tiempo: 383,
      fuente: { titulo: "American Places – Gettysburg, Pennsylvania", url: "https://learningenglish.voanews.com/a/american-places-gettysburg-pennsylvania/7965779.html" },
      preguntas: [
        { nivel: "A2", enunciado: "Where is Gettysburg?", opciones: ["In a big city in Virginia", "In a small town in Pennsylvania", "Near Washington, D.C.", "On the coast of the Atlantic Ocean"], correcta: 1 },
        { nivel: "A2", enunciado: "How long did the Battle of Gettysburg last?", opciones: ["One day", "Three days", "Three weeks", "Three months"], correcta: 1 },
        { nivel: "B1", enunciado: "Why did General Lee move his army into the North?", opciones: ["To protect Washington, D.C.", "He thought a win there could end the war with independence for the South.", "His soldiers needed new farmland.", "He wanted to visit the museum."], correcta: 1 },
        { nivel: "B1", enunciado: "What is special about the Cyclorama painting?", opciones: ["It was painted by a soldier during the battle.", "It completely surrounds the people looking at it.", "It is the smallest painting in the museum.", "It shows President Lincoln's speech."], correcta: 1 },
        { nivel: "B2", enunciado: "What does the \"high-water mark\" refer to?", opciones: ["The level of a river after the battle", "The farthest point the Confederate soldiers reached", "The highest hill in Gettysburg", "The number of soldiers who died"], correcta: 1 },
        { nivel: "B2", enunciado: "Why did President Lincoln go to Gettysburg in November 1863?", opciones: ["To lead the army in a new battle", "To help dedicate a burial ground for soldiers", "To open the Civil War museum", "To meet General Lee"], correcta: 1 },
      ],
    },
  ],
  reading: [
    {
      tiempo: 360,
      titulo: "City History Museum: Visitor Information",
      texto: `Welcome to the City History Museum! Here you can discover 500 years of local history, from the first small village by the river to the modern city of today.

Opening hours: Tuesday to Sunday, 10:00 a.m. to 6:00 p.m. The museum is closed on Mondays and on January 1st. The last entry is at 5:15 p.m.

Tickets: Adults pay eight dollars. Students with a valid ID and people over 65 pay five dollars. Children under 12 enter free. On the first Sunday of every month, entry is free for everyone, so the museum is usually very crowded on those days.

Guided tours: Free guided tours in English and Spanish start at 11:00 a.m. and 3:00 p.m. They last about one hour. Groups of more than ten people must book a tour at least one week in advance.

Please note: Large bags and backpacks must be left in the lockers next to the entrance. Photography is allowed in all rooms, but you may not use a flash, because strong light can damage old documents and paintings.

The museum shop sells books, postcards and souvenirs, and the café on the top floor offers a beautiful view of the old town.`,
      preguntas: [
        { nivel: "A2", enunciado: "On which day is the museum closed every week?", opciones: ["Sunday", "Monday", "Tuesday", "Saturday"], correcta: 1 },
        { nivel: "A2", enunciado: "How much does a university student with ID pay?", opciones: ["Nothing", "Five dollars", "Eight dollars", "Twelve dollars"], correcta: 1 },
        { nivel: "B1", enunciado: "Why is flash photography not allowed?", opciones: ["It disturbs other visitors.", "It can damage old objects.", "Photos are sold in the shop.", "The rooms are too dark."], correcta: 1 },
        { nivel: "B1", enunciado: "What must a group of 15 people do to join a tour?", opciones: ["Pay an extra fee", "Arrive at 11:00 a.m. only", "Reserve at least a week before", "Visit on the first Sunday"], correcta: 2 },
      ],
    },
    {
      tiempo: 540,
      titulo: "A New Life for Plastic",
      texto: `Every year, the world produces more than 400 million tons of plastic, and a large part of it is used only once before being thrown away. Bottles, bags and food packaging often end up in rivers and oceans, where they can remain for hundreds of years. Because plastic breaks into smaller and smaller pieces rather than disappearing, scientists now find tiny particles, called microplastics, in fish, in sea salt and even in drinking water.

Recycling is often presented as the solution, but the reality is more complicated. Only around one tenth of all the plastic ever produced has actually been recycled. One reason is that there are many different types of plastic, and they cannot easily be processed together. Another is that used packaging is frequently dirty or mixed with other materials, which makes recycling expensive. In many countries, it is still cheaper to make new plastic from oil than to recycle old plastic.

Nevertheless, a number of creative projects show that progress is possible. In some cities, machines in supermarkets give people a small amount of money for every bottle they return, and return rates in these places can exceed 90 percent. Engineers in several countries are mixing plastic waste with asphalt to build roads that are said to last longer than traditional ones. Meanwhile, researchers have discovered certain bacteria and fungi that can break down specific types of plastic, although this technology is still far from being used on a large scale.

Many experts insist, however, that the most effective solution is to reduce the amount of plastic we use in the first place. Reusable bags, bottles and containers, together with laws that limit single-use products, can stop pollution before it starts. Several governments have already banned plastic straws and thin shopping bags, and early results suggest that people adapt to these changes more quickly than expected.

In the end, the problem of plastic will probably not be solved by a single invention. It will require changes in technology, in business and in the daily habits of millions of people.`,
      preguntas: [
        { nivel: "A2", enunciado: "Where can microplastics be found, according to the text?", opciones: ["Only in the ocean", "In fish, sea salt and drinking water", "Only in plastic bottles", "In the air of big cities"], correcta: 1 },
        { nivel: "B1", enunciado: "Approximately how much of all plastic ever produced has been recycled?", opciones: ["About 10 percent", "About 50 percent", "About 90 percent", "Almost all of it"], correcta: 0 },
        { nivel: "B1", enunciado: "Which is a reason why recycling is difficult?", opciones: ["Plastic is too light.", "There are many different types of plastic.", "People do not buy recycled products.", "Recycling machines are illegal."], correcta: 1 },
        { nivel: "B1", enunciado: "What happens in places where machines pay people for returned bottles?", opciones: ["Plastic prices go up.", "More than 90 percent of bottles can be returned.", "Supermarkets stop selling bottles.", "People use more plastic bags."], correcta: 1 },
        { nivel: "B2", enunciado: "What does the text say about bacteria and fungi that break down plastic?", opciones: ["They are already used everywhere.", "They are dangerous for people.", "They are promising but not yet used widely.", "They only work on plastic bags."], correcta: 2 },
        { nivel: "B2", enunciado: "Which statement best summarizes the author's conclusion?", opciones: ["Recycling alone will solve the problem.", "Only governments can solve the problem.", "Many different changes together are needed.", "The problem cannot be solved at all."], correcta: 2 },
      ],
    },
  ],
  writing: {
    tiempo: 1200, min: 150, max: 200,
    consigna: "Social media is part of the daily life of most university students.\nIn your opinion, does social media have a more positive or more negative effect on students? Support your answer with specific reasons and examples.",
  },
  speaking: {
    preparacion: 30, respuesta: 60,
    consigna: "Describe a trip that you remember well.\nWhere did you go, who were you with, what did you do, and why do you remember it?",
  },
};
