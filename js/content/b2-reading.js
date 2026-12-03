// Lecturas de nivel B2. Contenido original.
// [id, tema, título, texto, preguntas]; en cada pregunta la primera opción es la correcta
// y al exportar se coloca en una posición distinta, siempre la misma para cada pregunta.
const readings = [
  ['lighthouse', 'travel', 'The last lighthouse keeper',
    `For twenty-six years, Arthur lived alone in a lighthouse on a rock two kilometres from the coast. Visitors always asked him the same question: wasn't he lonely? He found this amusing. "I had the radio, four hundred books and the best view in the country," he says. "It was when I went back to live in town that I felt lonely. There were people everywhere, and nobody said good morning."

When the lighthouse was made automatic, Arthur was offered a job in an office. He lasted eight days. Now he takes tourists out to the rock in a small boat and shows them where he used to sleep. He has noticed that, after ten minutes, most of them start looking for a phone signal. The children, on the other hand, never want to leave.`,
    [['When did Arthur feel lonely?', ['After he returned to town', 'During his first years on the rock', 'When visitors stopped coming', 'When the radio broke']],
      ['What do we learn about the office job?', ['He gave it up very quickly', 'He was not offered it in the end', 'He still does it', 'He was too old for it']],
      ['What does he notice about adult visitors?', ['They find it hard to disconnect', 'They ask too many questions', 'They are afraid of the sea', 'They want to stay longer']]]],
  ['fourday', 'work', 'Four days a week',
    `When Marisa told her twelve employees that they would work four days a week for the same salary, she expected cheers. Instead, there was silence. "They thought there was a trick," she recalls. There wasn't, but there was a condition: the work still had to get done.

The first month was chaotic. Meetings had to be cut from an hour to fifteen minutes, and people who were used to chatting by the coffee machine felt under pressure. By the third month, however, something had shifted. Employees were solving problems on their own instead of waiting for the next meeting. Sick days fell, and two people who had been planning to leave decided to stay. Marisa admits the system would not suit every business. "If you run a hospital, you can't close on Fridays," she says. "But most offices could try it and find out how much of the week is wasted."`,
    [['How did the employees react at first?', ['They were suspicious', 'They were delighted', 'They were angry', 'They asked for more money']],
      ['What was difficult in the first month?', ['Adapting to a faster pace', 'Earning a lower salary', 'Finding new employees', 'Working on Fridays']],
      ['What does Marisa think about other offices?', ['Many waste part of the week', 'They should copy hospitals', 'They need longer meetings', 'They could never change']]]],
  ['map', 'travel', 'Getting lost on purpose',
    `Last spring, I spent a week in Lisbon without looking at a map. It began as an accident, when my phone died on the first morning. I panicked for about ten minutes. Then I noticed a smell of bread, followed it and had the best breakfast of my life.

From then on, I left the phone in the hotel. I got lost constantly. I missed two famous monuments, and once I walked for an hour in the wrong direction. But I also ended up at a neighbourhood party, where an old man insisted on teaching me a card game whose rules I still don't understand. I'm not suggesting that everyone should travel like this. If you only have one day, use a map. But the things I remember best from that week are precisely the ones I wasn't looking for.`,
    [['Why did the writer stop using a map?', ['The phone ran out of battery', 'It was part of a plan', 'The map was wrong', 'A friend suggested it']],
      ['What was one disadvantage?', ['Not seeing some well-known sights', 'Spending too much on food', 'Having arguments with people', 'Missing the flight home']],
      ['When does the writer recommend using a map?', ['If time is limited', 'If you travel alone', 'If you visit Lisbon', 'If you dislike parties']]]],
  ['phonebox', 'daily', 'A library in a phone box',
    `When the telephone company announced that it was going to remove the red phone box from our village, nobody could remember the last time they had used it. Even so, there were protests. It had been there for seventy years, and the square would look wrong without it.

It was my neighbour Joan who came up with a solution. She put up some shelves, filled them with her own detective novels and stuck a notice on the door: "Take a book, leave a book." Some people predicted that the books would be stolen within a week. They were, in a sense. Every single one disappeared. But by Sunday the shelves were full again with different titles. Five years later, the system still works without any rules, staff or budget. The only complaint came from a man who had found a novel so exciting that he missed his bus.`,
    [['Why did people protest?', ['The phone box was part of the village', 'They needed to make calls', 'It was going to cost them money', 'They wanted a bigger library']],
      ['What happened in the first week?', ['The books were replaced by others', 'The books were stolen for good', 'Nobody took any books', 'Joan removed her novels']],
      ['What is the tone of the last sentence?', ['Humorous', 'Worried', 'Angry', 'Sad']]]],
  ['mistakes', 'work', 'The museum of mistakes',
    `In the entrance of a small software company there is a glass cabinet that visitors take for a trophy case. Look closer and you will find something different: a burnt cable, an invoice for nine thousand bananas instead of nine and the printed email that was sent to every customer by accident.

"It began as a joke," explains Petra, who founded the firm. "Then I saw that people had stopped hiding their mistakes." Before, an error might stay secret for weeks while it grew into a serious problem. Now staff almost compete to have theirs included. Each object has a card explaining what happened and, more importantly, what was changed afterwards. New employees are shown the cabinet on their first day. Petra's own mistake is in the centre. She once forgot to renew the company's web address and had to buy it back from a teenager.`,
    [['What do visitors think the cabinet contains?', ['Prizes', 'Products for sale', 'Old computers', 'Gifts from customers']],
      ['What is the main benefit of the cabinet?', ['Problems are admitted earlier', 'It attracts new customers', 'It makes staff work faster', 'It saves money on training']],
      ['Why is Petra\'s mistake in the centre?', ['To show that everybody makes them', 'Because it was the cheapest', 'Because staff demanded it', 'To advertise the web address']]]],
  ['voice', 'tech', 'Why you hate your own voice',
    `Almost everybody has had the experience. You hear a recording of yourself and think: surely I don't sound like that. The bad news is that you do, at least to other people.

When you speak, you hear yourself in two ways. Part of the sound travels through the air to your ears, just as it does for anyone listening. But part of it travels through the bones of your head, and these make low sounds stronger. As a result, you are used to a deeper, richer version of your voice that nobody else has ever heard. A recording contains only the part that travels through the air, so it seems thin and strange. There is some comfort in this. Your friends do not dislike your voice, because it is the only one they know. And singers and presenters report that, after listening to themselves often enough, the shock wears off.`,
    [['Why do recordings sound strange to us?', ['They lack the sound that travels through our bones', 'Microphones change the sound', 'We speak differently when recorded', 'They are usually too loud']],
      ['How does our own voice normally sound to us?', ['Deeper than it does to others', 'Higher than it does to others', 'Exactly as it does to others', 'Quieter than it does to others']],
      ['What does "wears off" mean?', ['Gradually disappears', 'Becomes stronger', 'Starts suddenly', 'Returns every time']]]],
  ['garden', 'daily', 'The garden on the roof',
    `From the street, number 48 looks like any other block of flats. You have to climb seven floors to discover the tomatoes. The garden was the idea of Samir, a retired engineer who had grown up on a farm and missed, as he puts it, "having dirt under my fingernails".

Getting permission took him two years. The owners were worried about the weight of the soil, so Samir designed a system of light boxes and presented his calculations at a meeting. Nobody understood them, but everyone was impressed. Today, eleven families look after the garden, following a timetable that hangs in the lift. They do not grow enough to feed themselves, and the pigeons eat most of the strawberries. "People ask me if it's worth it," says Samir. "Last summer, a boy of eight told me that he'd never known that carrots came out of the ground. So yes, it is."`,
    [['What was the owners\' concern?', ['Whether the roof could support the garden', 'How much the water would cost', 'Who would look after it', 'The smell of the plants']],
      ['What persuaded the owners?', ['Samir\'s careful preparation', 'The promise of free vegetables', 'A change in the law', 'A visit to a farm']],
      ['Why does Samir think the garden is worth it?', ['It teaches people something', 'It feeds eleven families', 'It makes money', 'It attracts birds']]]],
  ['languageapp', 'tech', 'What my streak taught me',
    `I had practised Italian every day for four hundred days when I finally went to Italy. I was proud of that number. I had protected it during holidays, colds and a wedding, often by doing one quick exercise at five to midnight.

At the station in Bologna, a woman asked me something. I understood nothing. It wasn't her fault; she was speaking quite slowly. I could tell her that the elephant drinks milk, but not that my train was late. That evening I was honest with myself. I had been looking after a number instead of learning a language. I haven't given up the app. I still use it for vocabulary, and it's good at reminding me of words I'm about to forget. But I now spend half the time speaking aloud, making mistakes with a real person every Thursday. My streak, incidentally, ended last month. I didn't notice for three days.`,
    [['Why did the writer practise at five to midnight?', ['To avoid losing the streak', 'Because it was the quietest time', 'Because a teacher was available', 'To prepare for the trip']],
      ['What did the writer realise in Bologna?', ['The practice had not been useful enough', 'Italians speak too fast', 'The app had the wrong language', 'It was better to speak English']],
      ['What does the last sentence suggest?', ['The number no longer matters to the writer', 'The writer has stopped learning', 'The app has stopped working', 'The writer is very upset']]]],
  ['ferry', 'travel', 'The slow boat north',
    `The brochure describes it as a cruise, but the ship that sails up the coast every evening is really a kind of bus. It carries letters, furniture, cars and, on my trip, a nervous horse. It stops at thirty-four ports, some of them in the middle of the night, and it waits for nobody.

I had booked the journey to see the northern lights. For five nights, I sat on deck wrapped in a blanket and saw only clouds. By the third night, I had stopped minding. I had got to know the cook, who was writing a novel, and a teacher who was travelling two hundred kilometres to have a tooth out. On the last night, somebody knocked on every door at three in the morning. The sky was green. We stood there in our pyjamas, complete strangers, and nobody took out a camera for at least a minute.`,
    [['Why does the writer compare the ship to a bus?', ['It is a practical service for local people', 'It is uncomfortable', 'It is very fast', 'It is always full of tourists']],
      ['How did the writer feel by the third night?', ['Relaxed about not seeing the lights', 'Angry about the weather', 'Worried about the horse', 'Bored with the passengers']],
      ['Why did people not take photos at first?', ['They were too impressed', 'It was forbidden', 'Their cameras were broken', 'It was too dark']]]],
  ['charity', 'work', 'An unusual interview',
    `The email said the interview would start at ten, so I arrived at the café at a quarter to. The waiter was having a terrible morning. He dropped a tray right next to me, and I helped him pick up the pieces. He apologised so many times that I ended up telling him about the day I flooded a laboratory.

At ten o'clock, he took off his apron, sat down opposite me and introduced himself as the director of the company. I must have turned bright red. He explained that every candidate looks good on paper and that he wanted to see how people behaved when they thought nobody important was watching. Some had complained. One had filmed him. I got the job, and I have been very happy there. Still, I have mixed feelings about that trick. It worked out well for me, but I would never do it to anyone else.`,
    [['Who was the waiter?', ['The head of the company', 'Another candidate', 'A friend of the writer', 'A professional actor']],
      ['What did the director want to find out?', ['How candidates treat other people', 'Whether candidates were punctual', 'How much candidates knew', 'Whether candidates liked coffee']],
      ['How does the writer feel about the method now?', ['Not completely comfortable with it', 'Keen to use it too', 'Furious about it', 'Not interested in it']]]],
  ['noise', 'daily', 'The quietest room in the world',
    `There are rooms so quiet that you can hear your own heart. They are used by engineers to test telephones, hearing aids and even washing machines, and their walls are covered with material that absorbs almost every sound.

Most visitors expect to find the experience relaxing. Few do. After a few minutes, your ears become more sensitive and you begin to notice your breathing, your stomach and the movement of your own neck. With the lights off, it is hard to keep your balance, because without knowing it we use echoes to understand the space around us. Some people ask to leave almost at once. Others, especially those who live in noisy cities, say that they come out feeling calm. What nearly everyone agrees on is how loud the world seems when the door opens again. One visitor said that she had never realised before that trees make so much noise.`,
    [['What are these rooms mainly used for?', ['Checking products', 'Treating patients', 'Recording music', 'Helping people sleep']],
      ['Why is it difficult to stand up in the dark?', ['There are no echoes to guide us', 'The floor is not flat', 'The air is different', 'Visitors are tired']],
      ['What do most visitors have in common?', ['They notice sounds more afterwards', 'They find the room relaxing', 'They leave immediately', 'They want to go back']]]],
  ['secondhand', 'daily', 'The coat with a letter in it',
    `I bought the coat for twelve euros in a second-hand shop, and it was two days before I put my hand in the inside pocket. There was a letter, folded very small, dated 1987. I know I shouldn't have read it. It was from a woman called Teresa, who was asking somebody to forgive her and to meet her at a bridge.

For weeks I couldn't stop wondering whether they had met. I went back to the shop, but they get their clothes by the kilo and had no idea who had owned it. Finally, I put a photo of the envelope on the internet, without the letter itself, which didn't seem mine to share. Nine days later I received a message from a man in Valencia. "That was my father's coat," it said. "And Teresa is my mother. She's laughing. She says to tell you that he was forty minutes late."`,
    [['Why couldn\'t the shop help?', ['It did not know where the coat came from', 'It had closed down', 'It refused to give personal details', 'The owner had died']],
      ['Why did the writer not publish the letter?', ['It was private', 'It was too old to read', 'It was too long', 'Teresa asked for this']],
      ['What do we learn at the end?', ['The couple did meet', 'The couple never met', 'Teresa never sent the letter', 'The son wants the coat back']]]],
  ['runningclub', 'daily', 'The slowest running club in town',
    `Most running clubs publish their best times. Ours publishes its worst. The Tortoises were founded by three friends who had each been left behind by a "beginners' group" and had met, out of breath, on the same bench.

There are only two rules. The first is that nobody finishes alone: whoever is in front turns round and goes back for the last person. The second is that you are not allowed to apologise for being slow. That one is broken every week by newcomers and punished by having to choose the café. Not everybody stays. Some people improve and want more of a challenge, and we wave them goodbye. But we now have sixty members, the oldest of whom is eighty-one. A journalist once asked her what her goal was. "To annoy my doctor," she replied. He had advised her, ten years earlier, to take it easy.`,
    [['How did the founders meet?', ['They had all failed to keep up with other runners', 'They worked together', 'They answered an advertisement', 'They had the same doctor']],
      ['What happens if you apologise for being slow?', ['You decide where to have coffee', 'You have to run again', 'You have to leave the club', 'You pay for everyone']],
      ['Why do some members leave?', ['They want something harder', 'They get injured', 'They dislike the rules', 'They are too old']]]],
  ['translator', 'work', 'Lost and found in translation',
    `People often tell me that my job will soon be done by machines. I translate novels, and I use those machines every day. They are fast and they never get tired. For an instruction manual, I'd recommend them without hesitation.

But last month I spent an entire afternoon on a single joke. It depended on two words that sound the same in Portuguese and have nothing in common in English. The machine translated it perfectly, and it wasn't funny at all. In the end I threw it away and wrote a different joke that made the reader laugh at the same moment and for the same reason. Was that a translation? My editor asked me exactly that. I told her that I hadn't translated the words. I had translated the laugh. She left it in, and the author, who speaks excellent English, sent me a bottle of wine.`,
    [['What is the writer\'s opinion of translation machines?', ['They are useful for some texts', 'They are useless', 'They are better than people', 'They are too slow']],
      ['What was the problem with the machine\'s version?', ['It was correct but not amusing', 'It had grammar mistakes', 'It was too long', 'It changed the story']],
      ['How did the author react?', ['With approval', 'With anger', 'With confusion', 'With no interest']]]],
  ['museumnight', 'travel', 'A night at the museum',
    `At half past eight, when the last visitors had gone, forty of us were handed torches and told to choose a place to sleep. I chose the whale. It seemed a good idea at the time to lie under a skeleton twenty-five metres long.

The evening was well organised. A biologist showed us rooms that are never open to the public, including one with two million insects in drawers. The children asked better questions than the adults, as usual. Then the lights went out. I had imagined I would feel like an explorer. What I felt was cold, and the floor was extremely hard. Around three, I gave up and went for a walk with my torch. In the dark, the animals I had seen a hundred times looked completely different, as if they had just stopped moving. I didn't sleep at all, and my back hurt for days. I've already booked for next year.`,
    [['What was special about the insect room?', ['Visitors cannot normally see it', 'It was very noisy', 'Children were not allowed in', 'It was completely new']],
      ['Why did the writer get up at three?', ['It was too uncomfortable to sleep', 'There was a strange noise', 'The tour was starting', 'The children woke everyone up']],
      ['How does the writer feel about the experience overall?', ['Enthusiastic', 'Disappointed', 'Frightened', 'Bored']]]],
  ['deliveries', 'work', 'What the delivery driver knows',
    `In nine years of delivering parcels, I have learnt a lot about people. I know who shops when they're sad, because the parcels come in groups. I know which couples are expecting a baby before their parents do. I never say anything, of course.

What people don't know is how the job works. We have about two minutes for each address. If you take five to find your keys, I'll be eating my lunch while driving. I'm not complaining: most customers are kind, and in August some leave cold water by the door. The worst part isn't the traffic or even the dogs. It's the stairs, when someone on the fifth floor could have come down to meet me but is watching me on the app instead. And the best part? Mrs Lund, at number 12. She orders one book at a time, I think, so that I have to come more often.`,
    [['What does the driver say about customers\' private lives?', ['The driver keeps them secret', 'The driver tells colleagues', 'The driver is not interested', 'The driver asks them questions']],
      ['What does the driver dislike most?', ['Climbing stairs unnecessarily', 'Driving in traffic', 'Being chased by dogs', 'Working in August']],
      ['What does the driver think about Mrs Lund?', ['She probably wants company', 'She reads too much', 'She should go to a shop', 'She is always in a hurry']]]],
  ['slowtv', 'tech', 'Seven hours on a train',
    `When a television channel in Norway decided to broadcast a seven-hour train journey, filmed from the front and without any cuts, few people in the industry expected it to succeed. More than a million Norwegians watched at least part of it.

More programmes followed: a ship sailing along the coast for more than five days, a fire burning all night, people knitting. The style became known as slow television. Its fans say that it is the opposite of everything else on their screens. Nobody shouts, nothing explodes, and you can make a cup of tea without missing anything. Critics reply that you could simply look out of the window. That may be so, but not everyone has a view of a mountain. And there is something else. When nothing happens for an hour, the smallest event, such as a cow crossing the line, becomes surprisingly exciting.`,
    [['What was surprising about the train programme?', ['How popular it was', 'How expensive it was', 'How short it was', 'How dangerous it was']],
      ['Why do fans like slow television?', ['It is calm', 'It is educational', 'It is full of surprises', 'It is made by viewers']],
      ['What does the writer say about the cow?', ['Small events seem more interesting', 'It caused an accident', 'It was planned by the producers', 'Viewers complained about it']]]],
  ['handwriting', 'daily', 'In defence of the shopping list',
    `I recently found my mother's shopping lists. She had kept dozens of them in a kitchen drawer, written on the backs of envelopes. I don't think she kept them for any reason. She was just unable to throw away paper.

I sat down to clear the drawer and got up two hours later. Her handwriting is quick and neat at the beginning of the week and almost impossible to read by Friday. In one list, "chocolate" has been crossed out and then written again, bigger. On another, my father has added "a husband who remembers the milk". I make my own lists on my phone. They are tidy, they never get lost, and the shop even puts them in order for me. When I have finished, I press a button and they disappear. I'm not going to give up the phone, but I have bought a pencil, and I've cleared out a drawer.`,
    [['Why did the mother keep the lists?', ['She did not like throwing paper away', 'She wanted her children to find them', 'She needed them for her accounts', 'She was writing a book']],
      ['What does the crossed-out word suggest?', ['She changed her mind', 'She could not spell it', 'The shop had no chocolate', 'She was angry with her husband']],
      ['What does the writer intend to do?', ['Write and keep some lists by hand', 'Stop using the phone', 'Throw the old lists away', 'Buy a new kitchen']]]],
  ['islandschool', 'work', 'A school with three pupils',
    `When Hanna applied to teach on the island, the advertisement mentioned sea views. It didn't mention that she would also be the cook, the caretaker and, when the ferry was cancelled, the postwoman.

There are three pupils, aged six, nine and eleven. You might think it would be easy. "In a class of thirty, you can plan one lesson," says Hanna. "Here I plan three, and nobody can hide at the back, including me." The children have become independent because they have to. While one is reading with her, the other two work alone or help each other. What she worries about is friendship. The eldest has never played in a football team, so once a month they take the boat to a larger school for a day. The first time, the children were exhausted by the noise. Now they complain when it's time to go home.`,
    [['What did the advertisement fail to mention?', ['The extra duties', 'The sea views', 'The age of the pupils', 'The salary']],
      ['Why is the job harder than it seems?', ['She has to prepare different lessons for each child', 'The children do not work alone', 'The classroom is too small', 'The parents are demanding']],
      ['Why do the children visit another school?', ['To spend time with other children', 'To take exams', 'To have better teachers', 'To learn about boats']]]],
  ['passwords', 'tech', 'The trouble with passwords',
    `Think of a password. It must have capital letters, numbers and a symbol, it must be different from all your others, and you must not write it down. It is hardly surprising that so many people end up using the name of their dog.

For years, the usual advice was to change passwords every few weeks. Many experts now believe that this does more harm than good. When people are forced to invent new ones constantly, they choose simple words and add a number at the end. A better idea is to use a few unconnected words together, which makes a password that is long but easy to remember. Programs that store your passwords can help too, as you only have to learn one. And if a website offers to send a code to your phone as a second step, accept. It may be annoying, but it is far less annoying than losing your account.`,
    [['What is the problem with changing passwords often?', ['People choose weaker ones', 'Websites do not allow it', 'It takes too long', 'It is expensive']],
      ['What kind of password is recommended?', ['Several words that are not related', 'A short word with a symbol', 'The name of a pet', 'A number you use every day']],
      ['What is the writer\'s attitude to codes sent to your phone?', ['They are worth the trouble', 'They are unnecessary', 'They are dangerous', 'They are difficult to understand']]]],
  ['orchestra', 'daily', 'The orchestra of rubbish',
    `The violin is made from a baking tin, and the drum used to be a washing machine. When the music teacher, Iris, opened her school in one of the poorest parts of the city, she had fifty pupils and five instruments. Nobody could take one home to practise, because a violin was worth more than some of the families' houses.

It was a carpenter called Nico who suggested building their own. He had never played a note in his life, but he knew materials, and there was no shortage of those at the rubbish dump. The first attempts sounded, in his words, "like a cat in a lift". Iris sat beside him, listening and shaking her head, for almost a year. Today the orchestra gives concerts abroad. Audiences come out of curiosity, expecting to smile at the instruments. After a few minutes, says Iris, they close their eyes, and that is when she knows that they are really listening.`,
    [['Why couldn\'t the pupils take instruments home?', ['They were too valuable', 'They were too heavy', 'The neighbours complained', 'They were broken']],
      ['What did Nico contribute?', ['His knowledge of materials', 'His musical talent', 'Money for instruments', 'Contacts abroad']],
      ['What does Iris want from the audience?', ['That they pay attention to the music', 'That they laugh', 'That they admire the instruments', 'That they give money']]]],
  ['commute', 'work', 'Two hours a day',
    `When I tell people that I spend two hours a day on a train, they look at me as if I had an illness. I used to see it in the same way. I calculated once that I had spent five months of my life between two stations, and I didn't enjoy the result.

So I decided to move closer to the office. I found a flat ten minutes away on foot, signed the contract and waited to feel happy. What I felt was tired. I was arriving home with my head still full of work, and I was snapping at my family over nothing. It took me months to understand that the train had been doing something for me. It was the only part of the day when nobody could ask me for anything. I haven't moved back, but I now walk home the long way, through the park. It takes fifty minutes, and it's the most useful thing I do all day.`,
    [['Why did the writer move?', ['To spend less time travelling', 'To pay a lower rent', 'To be near a park', 'To change jobs']],
      ['What did the writer discover after moving?', ['The journey had been a useful break', 'The new flat was too noisy', 'The office was badly organised', 'The family preferred the old house']],
      ['Why does the writer walk the long way home?', ['To disconnect from work', 'To get fit', 'To save money', 'To avoid colleagues']]]],
  ['weather', 'tech', 'Why forecasts get it wrong',
    `Everyone remembers the picnic that was ruined by a storm nobody had predicted. Few of us remember the hundreds of days when the forecast was right. Yet forecasting has improved enormously: today, a prediction for five days ahead is about as accurate as one for three days ahead was some decades ago.

The difficulty is that the weather is extremely sensitive. A tiny difference in temperature today can lead to a completely different situation next week. For this reason, forecasters do not make just one calculation. They make dozens, each starting from slightly different conditions, and compare the results. If nearly all of them show rain, they can be confident. If only a third do, they will speak of a thirty per cent chance. Many people misunderstand this number. They think that it means a little rain, or rain for part of the day. What it really tells you is how likely you are to need your umbrella.`,
    [['What does the writer say about our memory of forecasts?', ['We mostly remember the mistakes', 'We remember the good ones', 'We forget storms quickly', 'We remember them for five days']],
      ['Why do forecasters make many calculations?', ['To see how sure they can be', 'Because computers are slow', 'To satisfy different customers', 'To correct old forecasts']],
      ['What does "a thirty per cent chance of rain" mean?', ['How probable rain is', 'How heavy the rain will be', 'How long it will rain', 'How large the area of rain is']]]],
  ['tasting', 'work', 'Paid to eat chocolate',
    `Yes, I taste chocolate for a living, and no, I'm not looking for an assistant. I say this because it is the second question everybody asks. The first is whether I'm sick of it. I'm not, although I do dream about crisps.

The work is more serious than it sounds. I can't wear perfume or drink coffee before a session, and if I have a cold, I'm no use to anyone. We taste in the morning, when the mouth is at its best, and we hardly swallow anything. My job is to make sure that the bar you buy today is the same as the one you loved as a child, which is tricky, since no two harvests are alike. If I do it well, nobody notices. The hardest part is eating out with friends. They watch my face when dessert arrives, as if I were a judge. I've learnt to smile before the first spoonful.`,
    [['What is the main aim of the job?', ['To keep the flavour the same', 'To invent new products', 'To find cheaper ingredients', 'To choose the packaging']],
      ['What can stop the writer from working?', ['Having a cold', 'Eating crisps', 'Getting up early', 'Being on a diet']],
      ['Why does the writer smile before tasting a dessert?', ['So as not to worry friends', 'Because it looks delicious', 'To attract the waiter', 'Because it is part of the job']]]],
  ['beachclean', 'travel', 'Two minutes on the beach',
    `It started on a windy morning when Martin was walking his dog. He was angry about the plastic on the beach, and then he was angry with himself for only being angry. So he picked up litter for two minutes, took a photo and put it online.

The number was important, he says now. "If I'd asked people to clean the beach, they'd have done nothing, because it's an impossible job. But everyone has two minutes." Within a year, strangers were sending him photos from other countries. Some scientists have pointed out that cleaning beaches does not solve the problem, since most of the plastic never reaches them. Martin doesn't argue. He believes that the real change takes place in the person who bends down. "Once you've picked up fifty bottle tops," he says, "you never look at a bottle in the same way again." His dog, meanwhile, has learnt to bring him plastic instead of sticks.`,
    [['Why did Martin choose two minutes?', ['Anyone can manage it', 'It is enough to clean a beach', 'His dog gets tired', 'Photos take that long']],
      ['What do some scientists say?', ['Cleaning beaches is not a complete solution', 'Beaches should be closed', 'The photos are not real', 'Plastic is not a problem']],
      ['According to Martin, what is the main result?', ['People change their attitude', 'The sea becomes clean', 'Dogs learn new tricks', 'Companies make fewer bottles']]]],
];

export const B2_READING = readings.map(([id, topic, title, text, questions], r) => ({
  id: `r_b2_${id}`, lvl: 4, topic, title, text,
  questions: questions.map(([q, options], i) => {
    const pos = (r + i * 2 + 1) % options.length;
    const rest = options.slice(1);
    return { q, options: [...rest.slice(0, pos), options[0], ...rest.slice(pos)], answer: pos };
  }),
}));
