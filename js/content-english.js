/* BC Grade 3 English Language Arts, then Hong Kong Primary 2-level English.
   Bank rows are [question, right answer, [wrong answers], why, extras]. */
(function (HT) {
  const { order } = HT;
  const E = (o) => HT.topic(Object.assign({ subject: 'english', src: 'BC' }, o));
  const H = (o) => HT.topic(Object.assign({ subject: 'hk', src: 'HK' }, o));

  const heron = 'Mina sat very still beside the slough. A grey heron stood in the shallow water, as quiet as a statue. "Why doesn\'t it move?" whispered her little brother, Theo. He stamped his boots to warm his feet. SPLASH! The heron lifted its huge wings and was gone. Theo\'s face fell. Mina put her arm around him. "Let\'s come back tomorrow," she said, "and bring thicker socks."';
  const kite = 'All week, Priya worked on her kite. She cut the paper, tied the string and painted a red dragon on the front. On Saturday, she ran to the dike. But there was no wind at all. The kite flopped on the grass. Priya wanted to throw it in the bin. Then she looked at the dragon again. She took the kite home and hung it above her bed. That night, the leaves outside her window began to rustle, and Priya smiled.';
  const salmon = 'Salmon begin life in streams. Tiny fish hatch from eggs hidden in the gravel. Later, the young salmon swim down the river to the ocean, where they grow big and strong. After a few years, they return to the river to lay eggs of their own. The trip upstream is hard. Salmon must swim against the current and leap over rapids. Bears and eagles wait for them along the way.';
  const P = (pass, rows) => rows.map((r) => [r[0], r[1], r[2], r[3], { pass, hint: r[4] || 'Read the passage again and look for clues.' }]);
  E({ id: 'e-read', title: 'Reading detective', icon: '🕵️', quizSize: 6,
    hint: 'Go back to the passage and look for clues.',
    lesson: [
      { h: 'Clues plus what you know', p: 'Authors do not tell you everything. Put clues from the text together with what you already know. That is called making an inference.' },
      { h: 'Try it', p: '"Sam grabbed his umbrella and pulled on his boots." The author never says it is raining. But the umbrella and boots are clues, so you can work it out.' },
      { h: 'Find the main idea', p: 'Ask yourself: what is this mostly about? The main idea is the big message. Details are the small facts that support it.' }],
    bank: [].concat(
      P(heron, [
        ['Why did the heron fly away?', 'Theo\'s stamping scared it', ['It was too cold', 'Mina shouted at it', 'It caught a fish'], 'Theo stamped his boots, there was a splash, and the heron flew off.'],
        ['"Theo\'s face fell." What does this tell you?', 'He felt sad', ['He tripped over', 'He was laughing', 'He was sleepy'], 'When someone\'s "face falls", they suddenly look sad or disappointed.'],
        ['Why does Mina want to bring thicker socks?', 'So Theo\'s feet stay warm and he can stay still', ['So they can catch the heron', 'Because her boots are too big', 'To give to the heron'], 'Theo stamped because his feet were cold. Warm feet mean no stamping.'],
        ['What kind of person is Mina?', 'Kind and patient', ['Noisy and rude', 'Lazy', 'Afraid of birds'], 'She sat very still, and she comforted her brother instead of getting angry.']]),
      P(kite, [
        ['What is the problem in this story?', 'There is no wind to fly the kite', ['Priya loses her kite', 'The paint is still wet', 'It is raining'], 'Priya gets to the dike but "there was no wind at all".'],
        ['Why did Priya smile at the end?', 'The wind was starting to blow', ['She got a new kite', 'She heard a dragon', 'It was time for school'], 'Rustling leaves are a clue that the wind had come.'],
        ['What is a good theme (big message) for this story?', 'Don\'t give up on something you worked hard on', ['Never play outside', 'Dragons are scary', 'Always buy your toys'], 'Priya nearly threw the kite away, but she kept it, and her chance came.']]),
      P(salmon, [
        ['What is this passage mostly about?', 'The life journey of salmon', ['How to catch a fish', 'What bears eat', 'Why rivers are cold'], 'Each part tells about a stage in a salmon\'s life.'],
        ['Why is the trip upstream hard?', 'Salmon swim against the current', ['The water is too salty', 'Salmon cannot see', 'The eggs are heavy'], 'The passage says they "swim against the current and leap over rapids".'],
        ['Where do young salmon grow big and strong?', 'In the ocean', ['In the gravel', 'In a lake', 'On the shore'], 'They swim down to the ocean, "where they grow big and strong".'],
        ['What kind of text is this?', 'Information text', ['Fairy tale', 'Poem', 'Invitation'], 'It gives true facts about real animals.']])) });

  E({ id: 'e-story', title: 'Parts of a story', icon: '📖',
    hint: 'Characters are who. Setting is where and when. Conflict is the problem. Theme is the big message.',
    lesson: [
      { h: 'Who, where and what', p: 'Characters are who the story is about. The setting is where and when it happens. The plot is what happens.' },
      { h: 'The conflict', p: 'The conflict is the problem the character faces. A story gets exciting when we wonder how it will be solved.' },
      { h: 'The theme', p: 'The theme is the message you can take away, like "be honest" or "friends help each other".' }],
    bank: [
      ['"It was a foggy morning in the harbour." What does this sentence tell you about?', 'Setting', ['Conflict', 'Theme', 'Dialogue'], 'It tells where (the harbour) and when (morning).'],
      ['A girl loses the key to her house, and it is getting dark. What part of the story is this?', 'Conflict', ['Setting', 'Theme', 'Title'], 'Losing the key is the problem she must solve.'],
      ['A slow tortoise wins a race because he keeps going. What is the theme?', 'Keep trying and don\'t give up', ['Tortoises are green', 'Races are long', 'Hares have big ears'], 'The theme is the message we learn, not a detail.'],
      ['Which one is a character?', 'A brave little mouse', ['A dark forest', 'A summer evening', 'A lost map'], 'A character is a person or animal in the story.'],
      ['Which sentence has dialogue?', '"Wait for me!" called Ben.', ['Ben ran up the hill.', 'It was a hot day.', 'The hill was steep.'], 'Dialogue is the words that characters say. Look for quotation marks.'],
      ['Which kind of story often has magic and starts with "Once upon a time"?', 'Fairy tale', ['News report', 'Recipe', 'Biography'], 'Fairy tales are make-believe and often have magic.'],
      ['What is the plot of a story?', 'What happens, in order', ['Who drew the pictures', 'Where it was printed', 'How long the book is'], 'The plot is the chain of events from beginning to end.'],
      ['You want to find facts about whales. Which text would help most?', 'An information book', ['A fairy tale', 'A birthday card', 'A comic about a superhero'], 'Information texts give true facts.'],
      ['Which text feature tells you what a section is about?', 'A heading', ['A page number', 'A full stop', 'The back cover'], 'A heading is the title of a section.']] });

  E({ id: 'e-device', title: 'Colourful language', icon: '🎨',
    hint: 'Similes use "like" or "as". Alliteration repeats the first sound. Rhymes end with the same sound.',
    lesson: [
      { h: 'Simile', p: 'A simile compares two things using "like" or "as". Example: The lake was as smooth as glass.' },
      { h: 'Alliteration', p: 'Alliteration repeats the same first sound. Example: Seven silly seals swam south.' },
      { h: 'Imagery', p: 'Imagery helps you see, hear, smell, taste or feel something. Example: The warm bread crackled as I pulled it apart.' }],
    bank: [
      ['Which sentence has a simile?', 'The snow was like a soft blanket.', ['The snow fell all night.', 'Snow is cold.', 'I shovelled the snow.'], 'It compares snow to a blanket using "like".'],
      ['"Big brown bears bounce balls." What is this an example of?', 'Alliteration', ['Simile', 'Dialogue', 'Setting'], 'Most of the words start with the same "b" sound.'],
      ['Finish the simile: "as busy as a…"', 'bee', ['rock', 'pillow', 'spoon'], 'Bees are always working, so we say "as busy as a bee".'],
      ['Which word rhymes with "night"?', 'kite', ['nice', 'neat', 'note'], '"Night" and "kite" end with the same sound, even though they are spelled differently.'],
      ['Which sentence uses imagery to help you hear something?', 'The dry leaves crunched under my boots.', ['The leaves were red.', 'I have new boots.', 'It is October.'], '"Crunched" helps you hear the sound.'],
      ['"Her smile was as bright as the sun." What does it mean?', 'She had a big, happy smile', ['Her face was hot', 'She was looking at the sun', 'She was angry'], 'The simile compares her smile to something bright and cheerful.'],
      ['Which one is alliteration?', 'Pretty purple pansies', ['Tall green trees', 'A small red hat', 'Cold orange juice'], 'All three words start with the "p" sound.'],
      ['Which word rhymes with "bear"?', 'chair', ['near', 'beer', 'fear'], '"Bear" and "chair" sound the same at the end.']] });

  E({ id: 'e-words', title: 'Word builders', icon: '🧩',
    hint: 'Look for a small word you know inside the big one. Then look at what was added.',
    lesson: [
      { h: 'Root words', p: 'A root is the main part of a word. In "unhelpful", the root is "help".' },
      { h: 'Prefixes go in front', p: '"un-" means not: unkind. "re-" means again: rebuild. "pre-" means before: preheat.' },
      { h: 'Suffixes go at the end', p: '"-ful" means full of: joyful. "-less" means without: fearless. "-er" can mean a person who does it: teacher.' }],
    bank: [
      ['What does "unhappy" mean?', 'Not happy', ['Very happy', 'Happy again', 'Happy before'], '"un-" means not.'],
      ['What does "rewrite" mean?', 'Write again', ['Write before', 'Not write', 'Write badly'], '"re-" means again.'],
      ['What does "careless" mean?', 'Without care', ['Full of care', 'Care again', 'A person who cares'], '"-less" means without.'],
      ['Which word means "full of colour"?', 'colourful', ['colourless', 'recolour', 'colouring'], '"-ful" means full of.'],
      ['What is the root word in "replaying"?', 'play', ['re', 'ing', 'lay'], 'Take away "re-" and "-ing" and you are left with "play".'],
      ['Which word means "a person who paints"?', 'painter', ['painting', 'painted', 'repaint'], '"-er" can mean a person who does something.'],
      ['Which prefix makes "lock" mean the opposite?', 'un-', ['re-', 'pre-', 'mis-'], '"Unlock" is the opposite of "lock".'],
      ['What does "preview" mean?', 'See before', ['See again', 'Not see', 'See badly'], '"pre-" means before.'],
      ['Which word means "without fear"?', 'fearless', ['fearful', 'fearing', 'feared'], '"-less" means without.'],
      ['"The puppy was enormous. It filled the whole doorway!" What does "enormous" mean?', 'Very big', ['Very quiet', 'Very old', 'Very tired'], 'It filled the whole doorway, so it must be very big.']] });

  E({ id: 'e-apos', title: 'Contractions', icon: '✂️',
    hint: 'The apostrophe goes where letters were taken out.',
    lesson: [
      { h: 'Squeeze two words together', p: 'A contraction joins two words and leaves out some letters. The apostrophe shows where the letters were. do + not = don\'t.' },
      { h: 'Tricky ones', p: 'will + not = won\'t. it + is = it\'s. "Its" with no apostrophe means it belongs to something: The cat licked its paw.' }],
    bank: [
      ['What is the contraction for "do not"?', 'don\'t', ['do\'nt', 'dont', 'don\'ot'], 'The apostrophe replaces the "o" in "not".'],
      ['What is the contraction for "they are"?', 'they\'re', ['their', 'there', 'theyr\'e'], 'The apostrophe replaces the "a" in "are".'],
      ['What is the contraction for "will not"?', 'won\'t', ['willn\'t', 'wont', 'will\'nt'], 'This one is special: "will not" becomes "won\'t".'],
      ['What does "she\'ll" mean?', 'she will', ['she is', 'she all', 'she had been'], '"\'ll" is short for "will".'],
      ['Choose the right word: "▢ raining outside."', 'It\'s', ['Its', 'Its\'', 'Is'], '"It is raining" makes sense, so use "It\'s".'],
      ['Choose the right word: "The bird hurt ▢ wing."', 'its', ['it\'s', 'its\'', 'it is'], 'The wing belongs to the bird, so there is no apostrophe.'],
      ['What is the contraction for "we have"?', 'we\'ve', ['weve', 'w\'eve', 'we\'re'], 'The apostrophe replaces "ha".'],
      ['What does "couldn\'t" mean?', 'could not', ['could have', 'could it', 'cannot be'], '"n\'t" is short for "not".'],
      ['What is the contraction for "I am"?', 'I\'m', ['Im', 'I\'am', 'i\'m'], 'The apostrophe replaces the "a", and "I" is always a capital.']] });

  E({ id: 'e-sent', title: 'Better sentences', icon: '✏️',
    hint: 'A compound sentence is two whole sentences joined with a word like "and", "but" or "so".',
    lesson: [
      { h: 'Whole sentences', p: 'A sentence needs someone or something, and what it does. "The dog barked." is a sentence. "The big brown dog" is not finished.' },
      { h: 'Join two sentences', p: 'Use a comma and a joining word: I wanted to swim, but the pool was closed.' },
      { h: 'Choose the best joining word', p: '"and" adds. "but" shows a surprise or difference. "so" shows a result. "or" gives a choice.' }],
    bank: [
      ['Which one is a complete sentence?', 'The seal slept on the rock.', ['The sleepy seal', 'On the big rock', 'Slept all day'], 'It tells who (the seal) and what it did (slept).'],
      ['Which one is a compound sentence?', 'I was tired, but I kept walking.', ['I kept walking home.', 'The long, dusty road', 'I was very tired.'], 'Two whole sentences are joined with "but".'],
      ['Choose the best word: "It was raining, ▢ we took an umbrella."', 'so', ['but', 'or'], 'Taking an umbrella is the result of the rain.'],
      ['Choose the best word: "Leo likes carrots, ▢ he does not like peas."', 'but', ['so', 'or'], '"But" shows a difference.'],
      ['Which sentence has the right punctuation?', 'Where did the ferry go?', ['Where did the ferry go.', 'where did the ferry go?', 'Where did the ferry go'], 'A question starts with a capital and ends with a question mark.'],
      ['Which sentence ends correctly?', 'What an amazing whale!', ['What an amazing whale?', 'What an amazing whale,', 'What an amazing whale'], 'Strong feelings end with an exclamation mark.'],
      order('The otter dived, and the fish swam away.', ['The fish dived, and the otter swam away.'], '"And" joins the two parts.'),
      order('We packed a lunch, but we forgot the water.', ['We forgot a lunch, but we packed the water.'], '"But" shows that something went wrong.'),
      order('The bridge was closed, so we took the ferry.', [], 'Taking the ferry was the result.')] });

  /* ---- Hong Kong ---- */
  H({ id: 'h-nouns', title: 'One and many', icon: '🥭',
    hint: 'Look at the end of the word. Is it -s, -es, -ies, or a special word?',
    lesson: [
      { h: 'Add -s or -es', p: 'One cat, two cats. After s, x, ch and sh, add -es: one bus, two buses. One box, two boxes.' },
      { h: 'Change the y', p: 'One baby, two babies. One strawberry, two strawberries. Change y to i and add -es. But after a vowel, just add -s: toys, keys.' },
      { h: 'Special words', p: 'One child, two children. One foot, two feet. One mouse, two mice. One sheep, two sheep.' },
      { h: 'Things we do not count', p: 'We do not say "two rices" or "waters". We say some rice and some water.' }],
    bank: [
      ['I have two ▢.', 'boxes', ['boxs', 'box', 'boxies'], 'After x, add -es.'],
      ['Three ▢ are crying.', 'babies', ['babys', 'baby', 'babyes'], 'Change y to i, then add -es.'],
      ['There are ten ▢ in the playground.', 'children', ['childs', 'childrens', 'child'], '"Children" is the special word for more than one child.'],
      ['My ▢ are cold.', 'feet', ['foots', 'feets', 'foot'], 'One foot, two feet.'],
      ['I would like some ▢, please.', 'rice', ['rices', 'a rice', 'ricies'], 'We do not count rice, so it has no -s.'],
      ['Two ▢ stopped at the bus stop.', 'buses', ['buss', 'bus', 'busies'], 'After s, add -es.'],
      ['The cat sees three ▢.', 'mice', ['mouses', 'mices', 'mouse'], 'One mouse, three mice.'],
      ['This is ▢ schoolbag. It belongs to Amy.', 'Amy\'s', ['Amys', 'Amy', 'Amys\''], 'Use \'s to show that something belongs to someone.'],
      ['She has four ▢ on her key ring.', 'keys', ['keies', 'keyes', 'key'], 'There is a vowel before the y, so just add -s.']] });

  H({ id: 'h-pron', title: 'I, me, my', icon: '👧',
    hint: 'Who is doing it? Who does it belong to?',
    lesson: [
      { h: 'Who is doing it?', p: 'Use I, you, he, she, it, we and they before the action. She likes noodles. They play chess.' },
      { h: 'Who is it done to?', p: 'Use me, you, him, her, it, us and them after the action. Mr. Chan is kind. We like him.' },
      { h: 'Who does it belong to?', p: 'Use my, your, his, her, its, our and their before a thing. His eyes are big.' }],
    bank: [
      ['Tom is my brother. ▢ is six years old.', 'He', ['Him', 'His', 'She'], 'Tom is doing the action, so use "He".'],
      ['Miss Lee is nice. We like ▢.', 'her', ['she', 'hers', 'they'], 'It comes after the action word, so use "her".'],
      ['We have a dog. ▢ name is Biscuit.', 'Its', ['It', 'It\'s', 'Him'], 'The name belongs to the dog. "It\'s" means "it is".'],
      ['My friends and I are hungry. ▢ want some buns.', 'We', ['Us', 'Our', 'Me'], '"My friends and I" means "we".'],
      ['The boys are playing. That is ▢ ball.', 'their', ['they', 'them', 'there'], 'The ball belongs to them, so use "their".'],
      ['Please give the book to ▢.', 'me', ['I', 'my', 'we'], 'After "to", use "me".'],
      ['Look at ▢ birds over there!', 'those', ['this', 'that', 'it'], 'There are many birds and they are far away, so use "those".'],
      ['▢ is my new pencil. It is here in my hand.', 'This', ['These', 'Those', 'They'], 'One thing that is near: use "this".'],
      ['▢ is a big tree in the park.', 'There', ['They', 'Their', 'These'], 'Use "There is" to say something exists.']] });

  H({ id: 'h-det', title: 'A, an, the, some', icon: '🍎',
    hint: 'Say it out loud. Does the next word start with a vowel sound? Can you count the thing?',
    lesson: [
      { h: 'A or an?', p: 'Use "an" before a vowel sound: an apple, an egg. Use "a" before other sounds: a banana. Listen to the sound: an hour, a uniform.' },
      { h: 'The', p: 'Use "the" when we know which one: I saw a kitten. The kitten was black. Also use it when there is only one: the moon.' },
      { h: 'Some or any? Many or much?', p: 'I have some milk. Is there any milk? Use "many" for things you can count, and "much" for things you cannot.' }],
    bank: [
      ['Lily eats ▢ orange every day.', 'an', ['a', 'many', 'any'], '"Orange" starts with a vowel sound.'],
      ['He wears ▢ uniform to school.', 'a', ['an', 'many', 'much'], '"Uniform" starts with a "y" sound, so use "a".'],
      ['I saw a kitten. ▢ kitten was very small.', 'The', ['An', 'Many', 'Much'], 'We already know which kitten.'],
      ['Is there ▢ bread in the box?', 'any', ['many', 'a', 'an'], 'Use "any" in this kind of question.'],
      ['There are not ▢ people on the bus.', 'many', ['much', 'a', 'an'], 'You can count people, so use "many".'],
      ['There is not ▢ water in the glass.', 'much', ['many', 'a', 'an'], 'You cannot count water, so use "much".'],
      ['Look at ▢ moon! It is so bright.', 'the', ['an', 'many', 'much'], 'There is only one moon in our sky.'],
      ['We waited for ▢ hour.', 'an', ['a', 'many', 'much'], 'The "h" in "hour" is silent, so it starts with a vowel sound.']] });

  H({ id: 'h-present', title: 'Every day or now?', icon: '🚌',
    hint: 'Look for clue words. "Every day" means it happens often. "Now" and "Look!" mean it is happening at this moment.',
    lesson: [
      { h: 'Every day', p: 'Use the simple present for things we do often: I brush my teeth every day. With he, she or it, add -s: She brushes her teeth.' },
      { h: 'Right now', p: 'Use am, is or are with an -ing word for things happening now: They are singing now.' },
      { h: 'Asking questions', p: 'Do you like sweets? Does he like sweets? Are they playing? After "does", the action word has no -s.' }],
    bank: [
      ['She ▢ to school by bus every day.', 'goes', ['go', 'is going', 'going'], '"Every day" is the clue. With "she", say "goes".'],
      ['Look! The baby ▢.', 'is sleeping', ['sleeps', 'sleep', 'are sleeping'], '"Look!" tells us it is happening now.'],
      ['▢ he like noodles?', 'Does', ['Do', 'Is', 'Are'], 'With "he", ask with "Does".'],
      ['They ▢ football in the park now.', 'are playing', ['plays', 'is playing', 'playing'], '"Now" is the clue. With "they", use "are".'],
      ['My brother ▢ like carrots.', 'does not', ['do not', 'is not', 'are not'], 'With "my brother" (he), use "does not".'],
      ['I ▢ my teeth every night.', 'brush', ['brushes', 'am brushing', 'brushing'], 'With "I", there is no -s.'],
      ['▢ they reading now?', 'Are', ['Do', 'Is', 'Does'], 'Use "Are" with "they" and an -ing word.'],
      ['Cows ▢ grass.', 'eat', ['eats', 'is eating', 'eating'], 'This is always true. "Cows" is more than one, so there is no -s.'],
      ['My father ▢ a policeman.', 'is', ['are', 'am', 'be'], 'One person: use "is".']] });

  H({ id: 'h-past', title: 'Yesterday', icon: '⏪',
    hint: 'It already happened. Many action words add -ed, but some change completely.',
    lesson: [
      { h: 'Add -ed', p: 'Use the simple past for things that are finished: Daddy washed the dishes. I played chess yesterday.' },
      { h: 'Words that change', p: 'go → went, eat → ate, see → saw, have → had, buy → bought, run → ran, make → made.' },
      { h: 'Was and were', p: 'I was, he was, she was, it was. You were, we were, they were.' },
      { h: 'Asking', p: 'Did he cry? After "did", use the plain word: cry, not cried.' }],
    bank: [
      ['Yesterday, we ▢ to the beach.', 'went', ['go', 'goed', 'goes'], '"Go" changes to "went".'],
      ['I ▢ a big bowl of noodles last night.', 'ate', ['eat', 'eated', 'eats'], '"Eat" changes to "ate".'],
      ['Mum ▢ the dishes last night.', 'washed', ['wash', 'washes', 'washing'], '"Last night" is finished, so add -ed.'],
      ['They ▢ very tired yesterday.', 'were', ['was', 'are', 'is'], 'With "they" in the past, use "were".'],
      ['Did he ▢ a dolphin?', 'see', ['saw', 'sees', 'seeing'], 'After "did", use the plain word.'],
      ['We ▢ a monkey on Lion Rock last week.', 'saw', ['see', 'seed', 'sees'], '"See" changes to "saw".'],
      ['It ▢ sunny last Sunday.', 'was', ['were', 'is', 'are'], 'With "it" in the past, use "was".'],
      ['Alice ▢ the pink box, and a fairy jumped out.', 'opened', ['open', 'opens', 'opening'], 'The story already happened, so add -ed.'],
      ['Grandma ▢ me a kite last summer.', 'bought', ['buy', 'buyed', 'buys'], '"Buy" changes to "bought".']] });

  H({ id: 'h-prep', title: 'In, on, at', icon: '🐈',
    hint: 'For time: AT a clock time, ON a day, IN a month or season.',
    lesson: [
      { h: 'Where is it?', p: 'in the box, on the table, under the chair, behind the door, in front of the shop, between two trees.' },
      { h: 'When is it?', p: 'at half past seven, at night. on Monday, on 2nd October. in the morning, in December, in summer.' },
      { h: 'How do you go?', p: 'by bus, by ferry, by train. But we say: on foot.' }],
    bank: [
      ['I have a piano lesson ▢ Monday.', 'on', ['in', 'at', 'by'], 'Use "on" for days.'],
      ['School starts ▢ eight o\'clock.', 'at', ['in', 'on', 'by'], 'Use "at" for clock times.'],
      ['Christmas is ▢ December.', 'in', ['on', 'at', 'by'], 'Use "in" for months.'],
      ['We go to Cheung Chau ▢ ferry.', 'by', ['on', 'in', 'at'], 'Use "by" for how you travel.'],
      ['The picture is ▢ the wall.', 'on', ['in', 'at', 'by foot'], 'It is touching the surface of the wall.'],
      ['It is hot ▢ summer.', 'in', ['on', 'at', 'by'], 'Use "in" for seasons.'],
      ['The park is near, so we go ▢ foot.', 'on', ['by', 'in', 'at'], 'We say "on foot".'],
      ['The monkey is climbing ▢ the tree to get to the top.', 'up', ['at', 'under', 'in front of'], 'It is going towards the top, so use "up".'],
      ['I play the piano ▢ night.', 'at', ['in', 'on', 'by'], 'We say "at night".']] });

  H({ id: 'h-ask', title: 'Question words', icon: '❓',
    hint: 'Look at the answer first. Is it a person, a place, a time or a number?',
    lesson: [
      { h: 'The question words', p: 'Who asks about a person. What asks about a thing. Where asks about a place. When asks about a time.' },
      { h: 'How…?', p: 'How old are you? How many asks about things you can count. How much asks about a price.' },
      { h: 'Polite questions', p: 'Can I start now? May I go out? Will you help me, please?' }],
    bank: [
      ['▢ is your teacher?  – Miss Wong.', 'Who', ['What', 'Where', 'When'], 'The answer is a person.'],
      ['▢ do you live?  – In Sha Tin.', 'Where', ['Who', 'When', 'What'], 'The answer is a place.'],
      ['▢ is your birthday?  – It is on 5th May.', 'When', ['Where', 'Who', 'How old'], 'The answer is a date.'],
      ['▢ is the robot?  – It is $80.', 'How much', ['How many', 'How old', 'When'], 'The answer is a price.'],
      ['▢ people are there?  – There are five.', 'How many', ['How much', 'How old', 'Who'], 'You can count people.'],
      ['▢ are you?  – I am eight years old.', 'How old', ['How many', 'How much', 'Where'], 'The answer is an age.'],
      ['▢ I go to the washroom, please?', 'May', ['Do', 'Am', 'Does'], 'Use "May I" to ask politely.'],
      ['Which is the best answer? "Would you like some tea?"', 'Yes, please.', ['You\'re welcome.', 'I am fine.', 'Good night.'], 'Say "Yes, please" or "No, thank you" to an offer.'],
      ['Someone says, "Thank you very much!" What do you say?', 'You\'re welcome.', ['Yes, please.', 'I\'m sorry.', 'Pardon?'], 'This is the polite reply to "thank you".']] });

  H({ id: 'h-sent', title: 'Sentence train', icon: '🚂', quizSize: 6,
    hint: 'Start with the word that has a capital letter. End with the word that has the full stop or question mark.',
    lesson: [
      { h: 'Who comes first', p: 'Most sentences start with who or what, then the action: The baby is sleeping.' },
      { h: 'Questions swap places', p: 'She is a nurse. → Is she a nurse?  They can swim. → Can they swim?' },
      { h: 'Where and when often go last', p: 'We play chess in the hall on Friday. First where, then when.' }],
    bank: [
      order('The children are playing in the park.', [], 'Who, action, then where.'),
      order('My father goes to work by train.', [], 'Who, action, where, then how.'),
      order('There are ten balloons in the box.', [], 'Start with "There are" for more than one thing.'),
      order('Can you help me, please?', [], 'In a question, "Can" goes first.'),
      order('Is she a nurse?', [], 'In a question, "Is" goes first.'),
      order('He has fish and rice for lunch.', ['He has rice and fish for lunch.'], '"And" joins two things.'),
      order('The cat is under the table.', [], 'Use "under" to say where.'),
      order('Where are my new shoes?', [], 'The question word goes first.'),
      order('We went to the library yesterday.', [], '"Went" and "yesterday" show that it is finished.'),
      order('I like swimming but Ben likes running.', [], '"But" shows a difference.')] });

  H({ id: 'h-punct', title: 'Capitals and marks', icon: '🔠',
    hint: 'Names, places, days, months and the word "I" all need capitals.',
    lesson: [
      { h: 'Capital letters', p: 'Use a capital for the first word in a sentence, for "I", and for names, places, days and months: My birthday is in February.' },
      { h: 'Commas', p: 'Put commas in a list: I like apples, oranges and grapes. Use one after yes or no: Yes, please.' }],
    bank: [
      ['Which sentence is correct?', 'We have music on Friday.', ['we have music on Friday.', 'We have music on friday.', 'We have Music on friday.'], 'Days need capital letters.'],
      ['Which sentence is correct?', 'My sister and I like tea.', ['My sister and i like tea.', 'my sister and I like tea.', 'My Sister and i like tea.'], '"I" is always a capital.'],
      ['Which sentence is correct?', 'I like apples, pears and grapes.', ['I like apples pears, and, grapes.', 'I like, apples pears and grapes.', 'I like apples. pears and grapes.'], 'Use a comma between things in a list.'],
      ['Which place name is correct?', 'Causeway Bay', ['causeway bay', 'causeway Bay', 'Causeway bay'], 'Every main word in a place name has a capital.'],
      ['Which word needs a capital letter? "My birthday is in july."', 'july', ['birthday', 'is', 'in'], 'Months need capital letters.'],
      ['Which one is correct?', 'No, thank you.', ['No thank, you.', 'no, thank you.', 'No thank you?'], 'Put a comma after "No".'],
      ['Which question is correct?', 'Where is Peter?', ['Where is peter?', 'where is Peter?', 'Where is Peter.'], 'Names need capitals, and questions end with a question mark.']] });

  const menu = 'SUNNY NOODLE SHOP\nFish ball noodles – $32\nBeef noodles – $38\nEgg tart – $9\nSoy milk – $12\nOpen every day, 8 a.m. to 9 p.m.\nClosed on 1st January.';
  const notice = 'SCHOOL PICNIC\nDate: Friday, 14th March\nPlace: Sai Kung\nMeet at the school gate at half past eight.\nBring: a hat, some water and your lunch.\nDo not bring toys or games.';
  const diary = 'Sunday, 6th April    Rainy\nToday I went to the market with Grandpa. We bought some fish and a big green melon. The melon was very heavy, so Grandpa carried it. On the way home, it rained. We did not have an umbrella! We ran to the bus stop and laughed. My socks were wet, but I was happy.';
  H({ id: 'h-read', title: 'Signs, menus and diaries', icon: '🪧', quizSize: 6,
    hint: 'Find the line in the text that answers the question.',
    lesson: [
      { h: 'Read for a reason', p: 'You do not need to read every word of a menu. Look for the part you need, such as the price or the opening time.' },
      { h: 'Notices', p: 'A notice tells you what, when and where. Look for the words Date, Time and Place.' },
      { h: 'Diaries', p: 'A diary tells what someone did and how they felt. It uses past words like went, saw and was.' }],
    bank: [].concat(
      P(menu, [
        ['How much are the beef noodles?', '$38', ['$32', '$9', '$12'], 'The menu says "Beef noodles – $38".'],
        ['Which is the cheapest thing on the menu?', 'Egg tart', ['Soy milk', 'Fish ball noodles', 'Beef noodles'], 'The egg tart is only $9.'],
        ['When is the shop closed?', 'On 1st January', ['On Sundays', 'At 8 p.m.', 'In summer'], 'The last line says "Closed on 1st January".']]),
      P(notice, [
        ['Where is the picnic?', 'Sai Kung', ['At the school gate', 'In the classroom', 'At the beach shop'], 'Look for the word "Place".'],
        ['What time do they meet?', '8:30', ['8:00', '9:30', '14:00'], '"Half past eight" is 8:30.'],
        ['What should you leave at home?', 'Toys', ['A hat', 'Water', 'Lunch'], 'The notice says "Do not bring toys or games".']]),
      P(diary, [
        ['Who carried the melon?', 'Grandpa', ['The writer', 'The fish seller', 'Nobody'], '"The melon was very heavy, so Grandpa carried it."'],
        ['Why were the writer\'s socks wet?', 'It rained', ['They fell in the sea', 'The fish splashed them', 'They washed them'], 'It rained on the way home and they had no umbrella.'],
        ['How did the writer feel at the end?', 'Happy', ['Angry', 'Afraid', 'Bored'], 'The last sentence says "I was happy".']])) });
})(window.HT);
