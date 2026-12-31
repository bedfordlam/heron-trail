/* BC Grade 3 Science and Social Studies. */
(function (HT) {
  const S = (o) => HT.topic(Object.assign({ subject: 'science', src: 'BC' }, o));
  const C = (o) => HT.topic(Object.assign({ subject: 'social', src: 'BC' }, o));

  S({ id: 's-bio', title: 'Living things near us', icon: '🦀',
    hint: 'Think about where it lives and what it needs.',
    lesson: [
      { h: 'Biodiversity', p: 'Biodiversity means having many different kinds of living things in one place. Plants, animals and fungi all count.' },
      { h: 'Ecosystems', p: 'An ecosystem is all the living things in a place, together with the water, soil, air and sunlight. A pond is one. So is a forest.' },
      { h: 'Populations and communities', p: 'A population is all of one kind, such as all the ducks in a pond. A community is all the different living things there.' },
      { h: 'The Fraser River estuary', p: 'Richmond sits where the Fraser River meets the sea. Mudflats and marshes here feed huge numbers of birds, and young salmon too.' }],
    bank: [
      ['What does "biodiversity" mean?', 'Many different kinds of living things', ['A very big animal', 'A kind of rock', 'A place with no plants'], '"Bio" means life, and "diversity" means variety.'],
      ['All the ducks in one pond are called a…', 'population', ['community', 'habitat', 'food chain'], 'A population is all of one kind of living thing in a place.'],
      ['Which one is a fungus?', 'Mushroom', ['Fern', 'Moss', 'Seaweed'], 'Mushrooms are fungi. They do not make food from sunlight as plants do.'],
      ['Which is NOT a living thing?', 'Rock', ['Tree', 'Mushroom', 'Crab'], 'Rocks do not grow, eat or make more of themselves.'],
      ['Why does a heron have long legs?', 'To wade in shallow water', ['To run fast', 'To climb trees', 'To dig holes'], 'Long legs let it stand in water while it hunts for fish.'],
      ['What might happen if a marsh is filled in and paved?', 'Animals there lose their home', ['More fish would come', 'Nothing would change', 'The birds would like it more'], 'Animals need their habitat for food and shelter.'],
      ['All the plants, animals and fungi living in a forest make up a…', 'community', ['population', 'herd', 'season'], 'A community is all the different living things in a place.']] });

  S({ id: 's-food', title: 'Food chains', icon: '🕸️',
    hint: 'Energy starts with the sun. Plants catch it, and animals get it by eating.',
    lesson: [
      { h: 'Producers', p: 'Plants are producers. They use sunlight to make their own food.' },
      { h: 'Consumers', p: 'Animals are consumers. They get energy by eating plants or other animals.' },
      { h: 'Decomposers', p: 'Mushrooms and bacteria are decomposers. They break down dead things and return nutrients to the soil.' },
      { h: 'Follow the energy', p: 'Sun → algae → small fish → heron. The arrow points to the one that gets the energy.' }],
    bank: [
      ['Where does the energy in most food chains start?', 'The sun', ['The soil', 'The biggest animal', 'The wind'], 'Plants use sunlight to make food.'],
      ['Which one is a producer?', 'Grass', ['Rabbit', 'Mushroom', 'Eagle'], 'Grass makes its own food from sunlight.'],
      ['Which one is a decomposer?', 'Mushroom', ['Salmon', 'Cedar tree', 'Bear'], 'Mushrooms break down dead things.'],
      ['Grass → rabbit → owl. What does the owl eat in this chain?', 'Rabbit', ['Grass', 'The sun', 'Nothing'], 'The arrow shows energy going from the rabbit to the owl.'],
      ['Algae → small fish → heron. What could happen if the small fish disappeared?', 'Herons would have less food', ['Herons would eat algae', 'There would be more herons', 'The sun would stop shining'], 'The heron depends on the fish.'],
      ['A bear eats salmon and berries. The bear is a…', 'consumer', ['producer', 'decomposer', 'plant'], 'It gets energy by eating.'],
      ['Which food chain is in the right order?', 'Sun → plant → deer → cougar', ['Cougar → deer → plant → sun', 'Plant → sun → deer → cougar', 'Deer → plant → sun → cougar'], 'Energy goes from the sun to plants, then to animals.'],
      ['What do many food chains joined together make?', 'A food web', ['A food plate', 'A water cycle', 'A population'], 'Most animals eat more than one thing, so the chains connect.']] });

  S({ id: 's-matter', title: 'Matter', icon: '⚛️',
    hint: 'Matter is anything that has mass and takes up space.',
    lesson: [
      { h: 'What is matter?', p: 'Matter is anything that has mass and takes up space. You are matter. So are water, rocks and even air!' },
      { h: 'Tiny building blocks', p: 'All matter is made of atoms. They are much too small to see with your eyes.' },
      { h: 'Is air really matter?', p: 'Blow up a balloon. It gets bigger because the air inside takes up space.' }],
    bank: [
      ['Which one is matter?', 'Milk', ['A dream', 'A shadow', 'A song'], 'Milk has mass and takes up space.'],
      ['What are the tiny building blocks of matter called?', 'Atoms', ['Crumbs', 'Cells', 'Seeds'], 'All matter is made of atoms.'],
      ['How can you show that air takes up space?', 'Blow up a balloon', ['Close your eyes', 'Turn on a lamp', 'Sing a song'], 'The air pushes the balloon out as it fills the space.'],
      ['Which one is NOT matter?', 'Light from a lamp', ['Air', 'Sand', 'Juice'], 'Light has no mass and does not take up space.'],
      ['Why can\'t you see an atom?', 'It is much too small', ['It is invisible paint', 'It moves too slowly', 'It is only in space'], 'Millions of atoms would fit on the dot of an "i".'],
      ['Matter is anything that has mass and…', 'takes up space', ['makes a sound', 'is alive', 'is heavy'], 'Even light things like feathers and air are matter.']] });

  S({ id: 's-heat', title: 'Heat on the move', icon: '🔥',
    hint: 'Touching = conduction. Moving liquid or air = convection. Through empty space = radiation.',
    lesson: [
      { h: 'Where does heat come from?', p: 'Heat can come from the sun, from burning things such as wood, and from rubbing things together (friction). Rub your hands and feel it!' },
      { h: 'Conduction', p: 'Heat moves between things that touch. A metal spoon gets hot in hot soup.' },
      { h: 'Convection', p: 'Heat moves around in liquids and gases. Warm air rises and cool air sinks.' },
      { h: 'Radiation', p: 'Heat can travel without anything touching. That is how the sun warms your face.' }],
    bank: [
      ['You rub your hands together and they get warm. What makes the heat?', 'Friction', ['The sun', 'Burning', 'Magnets'], 'Rubbing things together makes heat. That is friction.'],
      ['A metal spoon gets hot in a bowl of soup. What is this called?', 'Conduction', ['Convection', 'Radiation', 'Friction'], 'The heat moves through things that touch.'],
      ['How does the sun\'s heat reach Earth?', 'Radiation', ['Conduction', 'Convection', 'Friction'], 'Radiation can travel through empty space.'],
      ['Warm air rises to the ceiling and cool air sinks. What is this called?', 'Convection', ['Conduction', 'Radiation', 'Friction'], 'Convection is heat moving around in air or water.'],
      ['Which way does heat move?', 'From hotter things to cooler things', ['From cooler things to hotter things', 'It never moves', 'Only upwards'], 'An ice cube melts in your hand because heat goes from you to the ice.'],
      ['You want to test which cup keeps cocoa warm longest. What makes it a fair test?', 'Use the same amount of cocoa in each cup', ['Use hotter cocoa in your favourite cup', 'Test the cups on different days outside', 'Guess the answer'], 'Change only one thing (the cup) and keep the rest the same.'],
      ['Why do many pots have wooden or plastic handles?', 'Heat moves slowly through them', ['They are heavier', 'They make food taste better', 'They are magnetic'], 'Your hand stays cooler because wood and plastic do not conduct heat well.']] });

  S({ id: 's-land', title: 'Shaping the land', icon: '⛰️',
    hint: 'Erosion carries bits of land away. Deposition drops them somewhere new.',
    lesson: [
      { h: 'Landforms', p: 'Mountains, hills, valleys, riverbeds and deltas are all landforms. They are the shapes of the land.' },
      { h: 'Erosion', p: 'Wind, water and ice slowly carry away bits of rock and soil. That is erosion.' },
      { h: 'Deposition', p: 'When a river slows down, it drops the sand and mud it was carrying. That is deposition.' },
      { h: 'Richmond is on a delta', p: 'The Fraser River carried sand and mud for thousands of years and dropped them near the sea. That built the flat islands Richmond stands on.' }],
    bank: [
      ['What is a delta?', 'Flat land built by a river near its mouth', ['The top of a mountain', 'A hole made by a meteor', 'A kind of wave'], 'A river drops sand and mud where it slows down.'],
      ['Water slowly carries soil away from a riverbank. What is this called?', 'Erosion', ['Deposition', 'Radiation', 'Hatching'], 'Erosion carries bits of land away.'],
      ['A river slows down and drops its sand. What is this called?', 'Deposition', ['Erosion', 'Friction', 'Melting'], 'Deposition puts material down in a new place.'],
      ['Which three things can shape the land?', 'Wind, water and ice', ['Cars, books and shoes', 'Moon, stars and clouds', 'Birds, bees and flowers'], 'They all wear away and move rock and soil.'],
      ['What is the low land between two mountains called?', 'A valley', ['A peak', 'A delta', 'An island'], 'Rivers and glaciers often carve valleys.'],
      ['What is a glacier?', 'A huge, slow-moving mass of ice', ['A hot spring', 'A sandy beach', 'A tall tree'], 'Glaciers scrape the land as they move.'],
      ['Why is Richmond so flat?', 'It was built from river sand and mud', ['A giant stepped on it', 'Glaciers are there now', 'It is on top of a mountain'], 'Richmond is on the Fraser River delta.']] });

  C({ id: 'c-life', title: 'Peoples and ways of life', icon: '🏡',
    hint: 'Think about what people everywhere share, and what makes each people special.',
    lesson: [
      { h: 'Indigenous peoples', p: 'Indigenous peoples are the first peoples of a place. In Canada, they include First Nations, Inuit and Métis. There are Indigenous peoples all over the world, such as the Māori of Aotearoa New Zealand and the Sámi of northern Europe.' },
      { h: 'Many nations, not one', p: 'There are about 200 First Nations in BC. Each has its own land, history and ways of life, and there are more than 30 First Nations languages here.' },
      { h: 'Here in Richmond', p: 'The Musqueam people have lived around the mouth of the Fraser River for thousands of years, and they live here today.' },
      { h: 'What people share', p: 'People everywhere have families, work, ways to learn, and beliefs about how to live well. How they do these things can be different.' }],
    bank: [
      ['Who are Indigenous peoples?', 'The first peoples of a place', ['People who live in cities', 'People who travel a lot', 'People from one country only'], 'Indigenous peoples live in many parts of the world.'],
      ['Which three groups are Indigenous peoples in Canada?', 'First Nations, Inuit and Métis', ['Māori, Sámi and Inuit', 'Romans, Greeks and Vikings', 'Pilots, bakers and nurses'], 'These are the three groups recognized in Canada.'],
      ['The Māori are the Indigenous people of which place?', 'New Zealand (Aotearoa)', ['Canada', 'Norway', 'Japan'], '"Aotearoa" is a Māori name for New Zealand.'],
      ['Which First Nation has lived around the mouth of the Fraser River for thousands of years?', 'Musqueam', ['Māori', 'Sámi', 'Ainu'], 'Musqueam people still live here today.'],
      ['Which sentence is true?', 'First Nations have many different languages and cultures', ['All First Nations are the same', 'First Nations only lived long ago', 'There is one First Nations language'], 'There are about 200 First Nations in BC alone.'],
      ['Which is something people in every culture have?', 'Families', ['The same language', 'The same food', 'The same clothes'], 'People share many needs, but live them in different ways.']] });

  C({ id: 'c-land', title: 'Land and inventions', icon: '🛶',
    hint: 'People use what is around them, and look after it.',
    lesson: [
      { h: 'Using what the land gives', p: 'On the BC coast, First Peoples use cedar for canoes, houses, baskets, rope and even clothing.' },
      { h: 'Smart inventions', p: 'Canoes, kayaks and snowshoes were all invented by Indigenous peoples. People around the world still use them.' },
      { h: 'Taking care', p: 'Many First Peoples teach that you should take only what you need and look after the land for those who come next. This care is called stewardship.' }],
    bank: [
      ['Which tree do coastal First Peoples use for canoes, baskets and rope?', 'Cedar', ['Palm', 'Banana', 'Cactus'], 'Cedar is strong, light and slow to rot.'],
      ['Who invented the kayak?', 'Arctic Indigenous peoples', ['Astronauts', 'Pirates', 'Ancient Romans'], 'Inuit and other Arctic peoples built kayaks for hunting on the water.'],
      ['What does "stewardship" mean?', 'Looking after the land', ['Steering a ship', 'Selling land', 'Building roads'], 'A steward takes care of something for the future.'],
      ['Why were snowshoes a clever invention?', 'They stop you from sinking into deep snow', ['They keep snow from falling', 'They melt ice', 'They make you taller'], 'They spread your weight over a larger area.'],
      ['Which choice shows good stewardship?', 'Pick some berries and leave some to grow', ['Pick every berry', 'Throw litter in the river', 'Cut down every tree'], 'Leaving some means there is food for others and for next year.'],
      ['Why might coastal people build large canoes?', 'To travel, trade and fish on the water', ['To slide on snow', 'To cross a desert', 'To climb mountains'], 'The sea and rivers were like roads.']] });

  C({ id: 'c-past', title: 'How we know about the past', icon: '🏺',
    hint: 'Evidence can be something you hear, something you read or something you can see.',
    lesson: [
      { h: 'Oral history', p: 'Oral history is knowledge passed on by speaking. Elders share stories that teach history, laws and how to live.' },
      { h: 'Artifacts', p: 'An artifact is an object made by people long ago, such as a tool or a basket. It gives us clues about their lives.' },
      { h: 'Check more than one source', p: 'Good researchers look at more than one source, take notes in their own words and say where the facts came from.' }],
    bank: [
      ['What is oral history?', 'Knowledge passed on by speaking', ['A book about teeth', 'A kind of map', 'A list of numbers'], '"Oral" means spoken.'],
      ['Which one is an artifact?', 'An old stone tool', ['A cloud', 'A river', 'A live salmon'], 'An artifact is an object made by people in the past.'],
      ['What are petroglyphs?', 'Pictures carved into rock', ['Tiny dinosaurs', 'Old songs', 'Boats made of skin'], '"Petro" means rock and "glyph" means carving.'],
      ['You are writing a report on canoes. What is the best plan?', 'Use several sources and note where facts came from', ['Copy one website', 'Make up the facts', 'Ask only one friend'], 'Using more than one source helps you check your facts.'],
      ['Which sentence is a fact, not an opinion?', 'Kayaks are used on water.', ['Kayaks are the best boats.', 'Kayaks are boring.', 'Everyone should love kayaks.'], 'You can check a fact. An opinion is what someone thinks.'],
      ['Who often shares oral history in First Nations communities?', 'Elders', ['Only visitors', 'Newborn babies', 'Robots'], 'Elders are respected for their knowledge.']] });

  C({ id: 'c-gov', title: 'Making decisions together', icon: '🤝',
    hint: 'Ask: does one person decide, does everyone vote, or do people talk until they agree?',
    lesson: [
      { h: 'Ways to decide', p: 'Groups make decisions in different ways. Sometimes a leader decides. Sometimes people vote. Sometimes they talk until everyone can agree.' },
      { h: 'Consensus', p: 'Consensus means talking and listening until everyone can support the decision. Many Indigenous communities use it.' },
      { h: 'Confederacy', p: 'A confederacy is a group of nations that join together. The Haudenosaunee Confederacy is made up of six nations.' }],
    bank: [
      ['What does "consensus" mean?', 'Everyone talks until they can agree', ['The oldest person decides', 'The loudest person wins', 'You flip a coin'], 'Consensus takes time, but everyone is heard.'],
      ['Your class votes on a game, and tag gets the most votes. What kind of decision is this?', 'Voting', ['Consensus', 'One leader decides', 'A guess'], 'The choice with the most votes wins.'],
      ['What is one good thing about consensus?', 'Everyone\'s ideas are heard', ['It is always the fastest', 'Nobody has to listen', 'Only one person speaks'], 'People listen to each other until they agree.'],
      ['What is a confederacy?', 'A group of nations joined together', ['A kind of canoe', 'A holiday', 'A mountain range'], 'The Haudenosaunee Confederacy joins six nations.'],
      ['Which is a respectful way to disagree?', '"I see it differently. Can I explain?"', ['"That is a silly idea!"', '"Stop talking."', '"I am not listening."'], 'Good decisions need people who listen kindly.']] });

  C({ id: 'c-map', title: 'Map grids', icon: '🗺️',
    hint: 'Go across to find the letter first. Then go up or down to find the number.',
    lesson: [
      { h: 'Letters and numbers', p: 'A map grid has letters along the top and numbers down the side. Find the letter, then the number. The canoe is at B2.', viz: { k: 'map', items: [['🛶', 1, 1], ['🌲', 3, 0]] } }],
    gen() {
      const cells = HT.shuffle([...Array(20).keys()]).slice(0, 4), icons = HT.shuffle([['🛶', 'canoe'], ['🌲', 'tree'], ['🏠', 'house'], ['⛰️', 'mountain'], ['🐟', 'fish']]).slice(0, 4);
      const at = cells.map((c) => [c % 5, Math.floor(c / 5)]), name = ([x, y]) => 'ABCDE'[x] + (y + 1);
      const viz = { k: 'map', items: at.map((p, i) => [icons[i][0], p[0], p[1]]) };
      return Math.random() < .5
        ? HT.choice(`Where is the ${icons[0][1]}?`, name(at[0]), at.slice(1).map(name), `Go across to ${name(at[0])[0]}, then down to ${name(at[0])[1]}.`, { viz })
        : HT.choice(`What is at ${name(at[0])}?`, icons[0][1], icons.slice(1).map((x) => x[1]), `Column ${name(at[0])[0]}, row ${name(at[0])[1]} has the ${icons[0][1]}.`, { viz });
    } });
})(window.HT);
