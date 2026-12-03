// Ampliación de B2 First. Todo es material original: mismo tipo de tarea, no preguntas oficiales.
// Los huecos se escriben dentro del texto y se numeran solos:
//   UOE1 {correcta|distractor|distractor|distractor}
//   UOE2 {respuesta/otra válida}
//   UOE3 {BASE:respuesta/otra válida}

function parse(list, prefix, toGap) {
  return list.map(([id, title, raw]) => {
    const gaps = [];
    const text = raw.replace(/\{([^}]+)\}/g, (_, g) => { gaps.push(toGap(g)); return `{${gaps.length}}`; });
    return { id: `${prefix}_b2_${id}`, exam: 'b2first', lvl: 4, title, text, gaps };
  });
}

// ---------- Use of English 1 ----------
export const B2_UOE1 = parse([
  ['nighttrain', 'The return of the night train',
    `Not so long ago, night trains seemed to be disappearing from Europe. Cheap flights had {taken|brought|done|given} their place, and many routes were closed because they no longer made a {profit|benefit|wage|salary}. Recently, however, they have made an unexpected {comeback|feedback|setback|payback}. Passengers are increasingly {concerned|interested|keen|fond} about the effect that flying has on the environment. Travelling overnight also allows them to {save|spare|rescue|reserve} money on a hotel. Of course, not everyone {gets|falls|goes|makes} a good night's sleep on board. The beds are narrow, and you may have to {share|divide|part|separate} a compartment with strangers. Even so, regular travellers love waking up in a different country and looking {forward|after|over|through} to a day of exploring.`],
  ['repair', 'Repair cafés',
    `What do you do when your toaster stops working? Most of us simply {throw|turn|break|run} it away and buy a new one. At a repair café, however, volunteers will help you fix it {free|empty|clear|open} of charge. The first one was {set|put|made|built} up in Amsterdam in 2009, and the idea has since spread around the world. Visitors do not just hand {over|out|down|up} their broken objects and wait. They are expected to sit down with an expert and take {part|place|action|care} in the repair. In this way, they {gain|win|earn|beat} useful skills as well as saving money. Organisers {point|show|tell|say} out that the cafés also bring neighbours together. 'A lot of people come because of a toaster and stay for the {company|society|partner|union},' one volunteer says.`],
  ['boredom', 'In praise of boredom',
    `Few people enjoy being bored. As soon as we have nothing to do, we {reach|touch|arrive|hand} for our phones. Yet some psychologists {claim|tell|speak|talk} that boredom can actually be good for us. In one {experiment|experience|expertise|expression}, volunteers were asked to copy numbers from a telephone book before doing a creative {task|duty|labour|career}. They {came|went|got|brought} up with more ideas than people who had gone straight to the second activity. One possible {reason|motive|excuse|purpose} for this is that a bored mind starts to wander and make new connections. This does not {mean|matter|intend|suppose} that we should give up our phones altogether, but it might be {worth|worthy|value|deserved} leaving them in another room now and then.`],
  ['cook', 'Learning to cook at university',
    `When Marc left home to study, he could {hardly|highly|widely|deeply} boil an egg. For the first month he {lived|ate|stayed|kept} on pasta, and by November he was {fed|full|sick|bored} up with it. His flatmate Irene {suggested|offered|told|invited} that they should cook together twice a week, {taking|making|having|doing} it in turns to choose the recipe. At first, things often {went|came|got|made} wrong. They burnt the rice, forgot ingredients and once set {off|up|out|in} the fire alarm. Gradually, though, their dishes improved. Now Marc says that cooking is the {highlight|spotlight|daylight|headlight} of his week, and the best way he knows to relax after a long day in the library.`],
  ['trees', 'City trees',
    `Trees do far more than make a city look attractive. On a hot day, a street with plenty of {shade|shadow|dark|cloud} can be several degrees cooler than the next one. Trees also reduce the {amount|number|figure|sum} of noise that reaches people's homes. However, it can take decades for a tree to reach its {full|whole|complete|entire} size, and many young ones die because nobody {looks|takes|cares|minds} after them. That is why some cities now encourage residents to {adopt|adapt|admit|adjust} a tree. Each family takes {responsibility|charge|control|notice} for watering one during its first summers. The project has had an unexpected result: neighbours who had never spoken have got to {know|realise|learn|recognise} each other. It turns {out|up|over|off} that trees are good for communities as well as for the air.`],
  ['clothes', 'A year without buying clothes',
    `Last January, Elena {set|put|laid|did} herself a challenge: she would not buy any new clothes for a whole year. To begin with, she found it hard to {resist|refuse|reject|deny} the temptation of the winter sales. She {got|made|had|took} rid of her shopping apps and stopped following fashion accounts. After a while, it {occurred|happened|appeared|passed} to her that she had been shopping out of {habit|custom|tradition|use} rather than because she needed anything. She learnt to sew, swapped dresses with her sister and {managed|succeeded|achieved|reached} to save almost a thousand euros. Was there ever a problem? 'Only once, when I had nothing {suitable|convenient|correct|likely} to wear to a wedding,' she says. 'In the {end|finish|last|final}, I borrowed a suit, and everybody loved it.'`],
], 'u1', (g) => ({ options: g.split('|'), answer: 0 }));

// ---------- Use of English 2 ----------
export const B2_UOE2 = parse([
  ['coldwater', 'Swimming in cold water',
    `I used {to} hate cold water. Even in summer, it would take me {at} least ten minutes to get into the pool. So when my neighbour invited me to go swimming in the sea in January, I thought she was joking. In {the} end I agreed, mostly {because/as/since} I could not think of a good excuse. The first minute was awful. The water was {so} cold that I could hardly breathe. But then something strange happened: I started to laugh. When we got out, I felt better {than} I had in months. Since that day, I have gone swimming once {a/every/each/per} week, {whatever} the weather.`],
  ['library', 'The village library',
    `The library in our village almost closed five years ago. There was not {enough/any/much/sufficient} money to pay for a librarian, and the building was {in} need of repair. A group of neighbours decided to do something {about} it. They wrote letters, organised concerts and, thanks {to} a small grant, bought the materials to fix the roof. They did all the work {by} themselves. Today the library is run by volunteers, some of {whom} are over eighty. {As} well as books, visitors can borrow tools, games and even musical instruments. If the neighbours {had} not acted, the building would have been sold.`],
  ['sleep', 'Do we all need eight hours?',
    `Most {of} us have been told that adults need eight hours' sleep. {Although/Though/While/Whilst} this may be true for many people, there is no single number that suits everyone. What matters more is {how} you feel during the day. If you fall asleep as {soon} as you sit down on the sofa, you are probably not getting {enough/sufficient} rest. Experts suggest going to bed {at} the same time every night. It is also a good idea to put your phone away {an/one} hour before bed. If you still cannot sleep, get up and do something quiet {until/till} you feel tired.`],
  ['recipes', 'My grandmother\'s recipes',
    `When my grandmother died, she left me a box full {of} recipes. Unfortunately, none of {them} had exact quantities. 'Add flour until it feels right,' said {one}. I had no idea {what} to do with them, so I called my aunt, {who} had cooked with my grandmother for years. We met every Sunday and made each dish over and {over} again until it tasted just {like} hers. Now we are putting all the recipes together in a book so {that} the whole family can enjoy them.`],
  ['bikes', 'Getting around by bike',
    `Five years ago, hardly {anyone/anybody} in my city cycled to work. There were {no/few} bike lanes, and cyclists had to share the road {with} lorries and buses. Since {then}, a great {deal} has changed. The council has built sixty kilometres of lanes, all of {which} are separated from the traffic. Cycling is {not} only cheaper than driving but often faster too. Of course, there are still people who would {rather/sooner} drive, especially when it rains, but their number is falling every year.`],
  ['strangers', 'Talking to strangers',
    `Would you start a conversation with a stranger on a train? Many people say they would {not/never}. They are afraid {of} being boring, and they assume that the other passenger would prefer to {be} left alone. However, studies suggest that they are often wrong. When people are asked to chat to {someone/somebody} they do not know, they usually enjoy it {more} than they expected. It does not {have/need} to be a deep conversation: a comment about the weather will do. You may never see each {other} again, but a short chat can put both of you {in} a good mood.`],
], 'u2', (g) => g.split('/'));

// ---------- Use of English 3 ----------
export const B2_UOE3 = parse([
  ['career', 'A new career at forty',
    `At the age of forty, Daniel made the {SURPRISE:surprising} decision to leave his job in a bank and become a carpenter. His colleagues thought it was a {RISK:risky} move, and some even called it {RESPONSIBLE:irresponsible}. Daniel, however, had been feeling {HAPPY:unhappy} at the bank for years. His {TRAIN:training} lasted two years and was far more demanding than he had imagined. 'I had great {DIFFICULT:difficulty} using some of the machines,' he admits. Today he runs a {SUCCESS:successful} workshop and has three {EMPLOY:employees}.`],
  ['foxes', 'Foxes in the city',
    `Foxes are no longer an {USUAL:unusual} sight in many European cities. Their {ABLE:ability} to eat almost anything has helped them to live alongside humans, and gardens offer them {PROTECT:protection} from larger animals. Some residents find them charming, while others complain that they are {NOISE:noisy} and make a mess. {SCIENCE:Scientists} say that there is little reason to worry, as foxes are rarely {DANGER:dangerous} to people. They do, however, {STRONG:strongly} advise against feeding them. Animals that lose their fear of humans may find it {POSSIBLE:impossible} to survive on their own.`],
  ['speech', 'Speaking in public',
    `Many people dread speaking in public. {FORTUNATE:Fortunately}, it is a skill that improves with practice. The first step is to organise your ideas, as an audience will quickly lose interest in a {CONFUSE:confusing/confused} talk. Next, think carefully about your {INTRODUCE:introduction}, because those first few seconds are what people remember. Try to sound {NATURE:natural} rather than reading from your notes. Do not worry if you make a small mistake, because it is {LIKE:unlikely} that anyone will notice. Feeling {NERVE:nervous} is completely normal. In fact, a little {ANXIOUS:anxiety} can even improve your {PERFORM:performance}.`],
  ['festival', 'A festival by the sea',
    `Every August, a normally {PEACE:peaceful} fishing village is transformed by a music festival. What began as a small {CELEBRATE:celebration} for local families now attracts thousands of {VISIT:visitors}. There is a wide {VARY:variety} of music, from jazz to folk, and most of the concerts are free. However, the festival's {POPULAR:popularity} has brought problems too. Last year, {ACCOMMODATE:accommodation} was so hard to find that some people slept on the beach. The {ORGANISE:organisers/organizers} have promised to deal with this, and they are {HOPE:hopeful} that this year's event will be the best yet.`],
  ['reviews', 'Can you trust online reviews?',
    `Before buying anything, many of us read the reviews. But how {TRUST:trustworthy} are they? Some are written by people who have never used the product, and it can be hard to tell the {DIFFERENT:difference} between a real opinion and a false one. Experts suggest ignoring comments that are {EXTREME:extremely} positive but give no details. A {USE:useful} review normally mentions both the strong points and the {WEAK:weaknesses} of a product. It is also worth checking whether the writer has made other {RECOMMEND:recommendations}. Finally, remember that {SATISFY:dissatisfied/unsatisfied} customers are often more likely to write than happy ones, so a few {COMPLAIN:complaints} do not always mean that a product is bad.`],
  ['marathon', 'Back on her feet',
    `When Nuria crossed the finish line, she could not hide her {EXCITE:excitement}. Three years earlier, after a serious {INJURE:injury}, she had been told that her dream of running a marathon was {REAL:unrealistic}. She refused to accept this and followed her exercise programme with great {DETERMINE:determination}. {INITIAL:Initially}, she could only walk for a few minutes, and her progress was {PAIN:painfully} slow. Her family gave her constant {ENCOURAGE:encouragement}. 'In the end, it was not about {STRONG:strength},' she says. 'It was about patience.'`],
], 'u3', (g) => { const [stem, a] = g.split(':'); return { stem, answers: a.split('/') }; });

// ---------- Use of English 4 ----------
// [frase 1, palabra clave, antes del hueco, después del hueco, respuestas válidas]
export const B2_KWT = [
  ['I haven\'t been to the cinema for six months.', 'TIME', 'The', 'to the cinema was six months ago.', ['last time I went', 'last time I was', 'last time that I went']],
  ['She started working here in 2019.', 'BEEN', 'She', 'here since 2019.', ['has been working', 'has been employed']],
  ['A mechanic is repairing my car this week.', 'HAVING', 'I', 'this week.', ['am having my car repaired', 'am having my car fixed']],
  ['Nobody in the team is taller than Ivan.', 'TALLEST', 'Ivan', 'in the team.', ['is the tallest person', 'is the tallest player', 'is the tallest', 'is the tallest member', 'is the tallest one', 'is the tallest man', 'is the tallest boy']],
  ['The exam was easier than I had expected.', 'AS', 'The exam was', 'I had expected.', ['not as difficult as', 'not as hard as', 'not so difficult as', 'not so hard as']],
  ['I regret not telling her the truth.', 'WISH', 'I', 'her the truth.', ['wish I had told']],
  ['It was such a boring film that we left early.', 'SO', 'The film', 'we left early.', ['was so boring that', 'was so boring']],
  ['I think you should see a doctor.', 'WERE', 'If', 'see a doctor.', ['I were you I would', 'I were you I should']],
  ['You can borrow my laptop, but you must be careful with it.', 'LONG', 'You can borrow my laptop', 'are careful with it.', ['as long as you', 'so long as you']],
  ['They cancelled the match because of the rain.', 'CALLED', 'The match', 'because of the rain.', ['was called off']],
  ['I can\'t wait to see you next week.', 'FORWARD', 'I\'m really', 'you next week.', ['looking forward to seeing', 'looking forward to meeting']],
  ['\'Why don\'t we go by bus?\' said Leo.', 'SUGGESTED', 'Leo', 'by bus.', ['suggested going', 'suggested we go', 'suggested that we go', 'suggested we went', 'suggested that we went', 'suggested we should go', 'suggested that we should go', 'suggested travelling', 'suggested that they go', 'suggested they go', 'suggested that they went', 'suggested they went', 'suggested they should go', 'suggested that they should go']],
  ['\'I\'m sorry I\'m late,\' said Eva.', 'APOLOGISED', 'Eva', 'late.', ['apologised for being', 'apologised for arriving', 'apologised for coming', 'apologised for having arrived', 'apologised for having been']],
  ['Getting up early still feels strange to me.', 'USED', 'I', 'up early.', ['am not used to getting']],
  ['My brother doesn\'t eat meat any more.', 'GIVEN', 'My brother', 'meat.', ['has given up eating', 'has given up']],
  ['It\'s possible that Clara missed the train.', 'MIGHT', 'Clara', 'the train.', ['might have missed']],
  ['I\'m sure Tom was tired after the race.', 'MUST', 'Tom', 'tired after the race.', ['must have been', 'must have felt']],
  ['The teacher made us rewrite the essay.', 'WERE', 'We', 'rewrite the essay.', ['were made to']],
  ['My parents didn\'t let me go to the concert.', 'ALLOWED', 'I', 'to the concert by my parents.', ['was not allowed to go']],
  ['There were no tickets left when we arrived.', 'RUN', 'They', 'tickets when we arrived.', ['had run out of']],
  ['She is too shy to sing in public.', 'THAT', 'She is', 'she can\'t sing in public.', ['so shy that']],
  ['You won\'t pass the test if you don\'t practise more.', 'UNLESS', 'You won\'t pass the test', 'more.', ['unless you practise', 'unless you practice', 'unless you do']],
  ['Take an umbrella because it might rain.', 'CASE', 'Take an umbrella', 'rains.', ['in case it']],
  ['I don\'t mind if we eat in or go out.', 'DIFFERENCE', 'It', 'me if we eat in or go out.', ['makes no difference to']],
  ['How long is the journey to Bilbao?', 'TAKE', 'How long', 'get to Bilbao?', ['does it take to', 'does it take you to', 'will it take to', 'does it take us to']],
  ['I had never seen such a beautiful beach before.', 'MOST', 'It was', 'beach I had ever seen.', ['the most beautiful']],
  ['Carla is better at chess than her brother.', 'WELL', 'Carla\'s brother doesn\'t', 'Carla.', ['play chess as well as', 'play chess so well as']],
  ['Someone must finish this report today.', 'HAS', 'This report', 'today.', ['has to be finished', 'has got to be finished', 'has to be completed']],
  ['The police are questioning the two men.', 'BEING', 'The two men', 'by the police.', ['are being questioned']],
  ['Could you tell me the price of this jacket?', 'MUCH', 'Could you tell me', 'costs?', ['how much this jacket', 'how much the jacket']],
  ['\'Where have you put the keys?\' he asked me.', 'WHERE', 'He asked me', 'the keys.', ['where I had put']],
  ['It\'s a long time since I ate out.', 'EATEN', 'I', 'a long time.', ['have not eaten out for', 'have not eaten out in']],
  ['I don\'t have enough money to travel this year.', 'AFFORD', 'I', 'travel this year.', ['cannot afford to', 'am unable to afford to']],
  ['I didn\'t know it was a holiday, so I went to work.', 'KNOWN', 'If', 'it was a holiday, I wouldn\'t have gone to work.', ['I had known', 'I had known that']],
  ['He had an accident because he was driving so fast.', 'BEEN', 'If', 'so fast, he wouldn\'t have had an accident.', ['he had not been driving']],
  ['Mark is the only person who knows the answer.', 'APART', 'Nobody', 'the answer.', ['apart from Mark knows']],
  ['Although she was ill, she finished the race.', 'SPITE', 'She finished the race', 'ill.', ['in spite of being', 'in spite of feeling']],
  ['You should book soon because seats are limited.', 'BETTER', 'You', 'soon because seats are limited.', ['had better book']],
  ['A friend let us stay at her flat for the night.', 'PUT', 'A friend', 'the night at her flat.', ['put us up for']],
  ['Anna takes care of her nephews on Fridays.', 'LOOKED', 'Anna\'s nephews', 'her on Fridays.', ['are looked after by']],
  ['We have to postpone the meeting until Monday.', 'OFF', 'The meeting', 'until Monday.', ['has to be put off', 'must be put off', 'needs to be put off']],
  ['Luis and I went to the same school.', 'AS', 'I went to', 'Luis.', ['the same school as']],
  ['It isn\'t worth waiting any longer.', 'POINT', 'There', 'any longer.', ['is no point in waiting', 'is no point waiting', 'is not any point waiting', 'is little point in waiting']],
  ['Was it difficult for you to find the office?', 'DIFFICULTY', 'Did you', 'the office?', ['have difficulty finding', 'have any difficulty finding', 'have difficulty in finding', 'have any difficulty in finding', 'have much difficulty finding', 'have much difficulty in finding']],
  ['People say that this restaurant is the best in town.', 'SUPPOSED', 'This restaurant', 'the best in town.', ['is supposed to be']],
  ['Sara succeeded in convincing her boss.', 'MANAGED', 'Sara', 'her boss.', ['managed to convince', 'managed to persuade']],
  ['I prefer walking to driving.', 'THAN', 'I would', 'drive.', ['rather walk than', 'sooner walk than']],
  ['Nobody has told me about the change of plan.', 'BEEN', 'I', 'about the change of plan.', ['have not been told', 'have not been informed']],
  ['I last ate meat at Christmas.', 'SINCE', 'I', 'Christmas.', ['have not eaten meat since']],
  ['The museum is open every day except Monday.', 'ONLY', 'Monday is', 'the museum is closed.', ['the only day', 'the only day that', 'the only day when', 'the only day on which']],
].map(([s1, key, before, after, answers], i) => ({
  id: `u4_b2_${String(i + 1).padStart(2, '0')}`, exam: 'b2first', lvl: 4, s1, key, before, after, answers,
}));

// ---------- Listening ----------
// [transcripción, pregunta, opciones (la primera es la correcta)]
export const B2_LISTEN = [
  ['Hi, it\'s Dan. I\'ve just got to the restaurant and it\'s closed for a private party. There\'s a nice Italian place round the corner, so I\'ll get us a table there. Don\'t worry about the time, I know you\'re stuck in traffic.', 'Why is Dan calling?', ['To tell a friend about a change of place', 'To say that he will be late', 'To cancel the meal']],
  ['People think being a pilot is glamorous, and the views are certainly amazing. What nobody tells you is how hard it is to keep in touch with friends, because you\'re always away when they\'re free. The long hours I don\'t mind at all.', 'What does the speaker find difficult about the job?', ['Maintaining friendships', 'Working long hours', 'Being afraid of heights']],
  ['I nearly didn\'t watch that series because the first reviews were terrible. The plot is a bit silly, I admit, but the acting is so good that you forgive everything else.', 'What does the speaker like about the series?', ['The performances', 'The story', 'The music']],
  ['Attention, passengers. The ten fifteen service to Leeds will now leave from platform four instead of platform nine. The train is on time. Passengers for York should change at Leeds, as usual.', 'What has changed?', ['The platform', 'The departure time', 'The route to York']],
  ['When I moved here, I expected to miss the nightlife, but I\'m usually asleep by eleven. What I really miss is being able to walk everywhere. Here, you need the car even to buy bread.', 'What does the speaker miss about the city?', ['Not needing a car', 'Going out at night', 'The shops']],
  ['The doctor said there was nothing seriously wrong with my back. She didn\'t give me any medicine. She just told me to get up from my desk every half hour and to swim if I can.', 'What did the doctor advise?', ['Moving more often', 'Taking some tablets', 'Changing jobs']],
  ['I bought this coat online and it\'s lovely, the colour is exactly like the photo. The problem is that it\'s far too big, even though I ordered my usual size. I\'d like to exchange it, not get my money back.', 'What does the customer want?', ['The same coat in a smaller size', 'A refund', 'A different colour']],
  ['My grandfather taught me to fish when I was six. I don\'t think I ever caught much. What I loved was listening to his stories while we waited. I still go sometimes, just to remember him.', 'Why does the speaker still go fishing?', ['It brings back memories', 'It is a cheap hobby', 'It is easy to catch fish there']],
  ['We interviewed two candidates. Laura has more experience, but Pablo asked much better questions, and he\'d clearly researched the company. Experience is something he can get here, so we\'ve offered him the job.', 'Why did Pablo get the job?', ['He was well prepared', 'He had more experience', 'He asked for a lower salary']],
  ['I used to study with music on because I thought it helped me concentrate. Then I tried a week in total silence, and I finished everything in half the time. I was quite annoyed, to be honest!', 'What did the speaker discover?', ['Silence works better for studying', 'Music improves concentration', 'Studying at night is faster']],
  ['The walking tour lasts two hours and starts outside the cathedral, not at the tourist office as it says in the old leaflet. You don\'t have to book, but groups are limited to fifteen, so do come early.', 'What advice is given to visitors?', ['Arrive in good time', 'Book in advance', 'Go to the tourist office first']],
  ['My sister and I share a flat, and people assume we must argue about cleaning. Actually, she\'s tidier than I am and she never complains. What drives me mad is that she borrows my clothes without asking.', 'What annoys the speaker about his or her sister?', ['She takes things without permission', 'She is untidy', 'She complains a lot']],
  ['I\'d read that the island was overcrowded, so I went in October. The sea was still warm and there was hardly anyone on the beach. The only thing is that half the restaurants had already closed for the winter.', 'What was the disadvantage of going in October?', ['Many places to eat were shut', 'The sea was cold', 'The beaches were crowded']],
  ['Can I just remind everyone that the car park will be closed on Friday for repairs? The office is open as normal, so please come by public transport or share a car and park in the next street.', 'What should staff do on Friday?', ['Travel to work differently', 'Work from home', 'Leave the office early']],
  ['I started writing my blog to practise English, nothing more. I never thought anyone would read it. Now I get messages from all over the world, and a publisher has even asked me to write a cookbook.', 'Why did the speaker start the blog?', ['To improve a language', 'To become famous', 'To sell recipes']],
  ['The flat is bright and the neighbours seem friendly. The rent is a little more than I wanted to pay, but I could manage it. It\'s the kitchen I\'m not sure about: there\'s no room for a table.', 'What worries the speaker about the flat?', ['The size of the kitchen', 'The price', 'The neighbours']],
  ['Our coach isn\'t the kind who shouts. If we lose, he waits until the next day and then asks each of us what we\'d do differently. I\'ve learnt more from him than from anyone.', 'What does the speaker admire about the coach?', ['The way he deals with defeat', 'His loud voice', 'The number of games he wins']],
  ['I\'m calling about the bicycle you\'ve advertised. I live quite far away, so before I come and see it, could you tell me whether the brakes have been changed? The price seems very fair.', 'What does the caller want to know?', ['The condition of part of the bicycle', 'Whether the price can be reduced', 'Where the bicycle can be seen']],
  ['I\'ve worked in this bookshop for thirty years. They told us computers would finish us, and then electronic books. But we\'re still here, and lately it\'s been teenagers who keep us busy. I never expected that!', 'What surprises the speaker?', ['The number of young customers', 'The price of electronic books', 'The closure of other shops']],
  ['We thought about flying, but with three children and all that luggage it\'s a nightmare. The train would\'ve been perfect, only there isn\'t a direct one. So we\'re driving, and we\'ll stop for a night halfway.', 'How is the family going to travel?', ['By car', 'By train', 'By plane']],
  ['The thing about learning the piano as an adult is that nobody forces you to practise. At first I thought that was great. Then I realised I hadn\'t touched it for three weeks. So now I have a lesson every Monday.', 'Why does the speaker have weekly lessons?', ['To stay motivated', 'To prepare for a concert', 'To learn difficult pieces']],
  ['Good evening. Tonight\'s talk was going to be given by Professor Hill, who unfortunately has lost her voice. She has sent us her slides, and her colleague Doctor Reed has kindly agreed to present them instead.', 'What is different about tonight\'s talk?', ['The speaker', 'The subject', 'The time']],
  ['I don\'t regret leaving university. I know that shocks people. I wasn\'t lazy, and my marks were fine. I simply realised that I was studying law to please my parents, not myself.', 'Why did the speaker leave university?', ['It was not a personal choice to study law', 'The marks were too low', 'It was too expensive']],
  ['If you\'re making this soup for the first time, don\'t be tempted to add more salt while it\'s cooking. The cheese you put in at the end is already quite salty. Taste it then, and decide.', 'When should you decide about the salt?', ['After adding the cheese', 'While the soup is cooking', 'Before you start']],
  ['The new sports centre is fantastic. I was worried it\'d be expensive, but it costs less than my old gym. I just wish it opened before eight, because I like to exercise on my way to work.', 'What would the speaker like to change?', ['The opening hours', 'The price', 'The equipment']],
  ['I went to the exhibition because my friend had a spare ticket. I\'m not really into photography. But there was one picture of an old woman laughing, and I must have stood there for twenty minutes.', 'How did the speaker feel about the exhibition?', ['Unexpectedly moved', 'Bored by most of it', 'Annoyed at the price']],
  ['We\'ve been neighbours for years, but we only became friends last winter, when the lift broke down. We were stuck in there for two hours with one bar of chocolate. We\'ve had dinner together every month since.', 'How did the two people become friends?', ['Through an unexpected incident', 'Through their work', 'Through a mutual friend']],
  ['I know you wanted the report today, and it\'s almost finished. But I\'ve just noticed that the figures for March are missing. I\'d rather send it tomorrow and be sure that it\'s right. Is that OK with you?', 'What is the speaker asking for?', ['More time', 'Help with the figures', 'A different task']],
  ['Everyone says you should keep your phone out of the bedroom. I tried, and I did sleep better. But I missed an important call from my mother, so now I leave it in the hall with the volume up.', 'Where does the speaker keep the phone at night now?', ['Outside the bedroom', 'Next to the bed', 'Switched off in the kitchen']],
  ['This week\'s competition is very simple. Send us a photo you\'ve taken of your town. It doesn\'t matter if it\'s old or new, or taken on a phone. But it must be your own, and there mustn\'t be any people in it.', 'Which photo would be accepted?', ['An old picture of an empty street', 'A picture of friends in the square', 'A professional picture from a magazine']],
  ['My first day was a disaster. I got lost, I spilt coffee on the manager and I forgot everyone\'s name. The funny thing is that the manager still tells that story, and now we\'re good friends.', 'How does the speaker feel about the first day now?', ['Amused', 'Ashamed', 'Angry']],
  ['They\'re going to build two hundred flats next to the park. I\'m not against new homes. We need them. But nobody has explained where all those children will go to school, when ours is already full.', 'What is the speaker\'s main concern?', ['A lack of school places', 'The loss of the park', 'The price of the flats']],
  ['I love my electric car. It\'s quiet, and it costs almost nothing to run. On long trips, though, you have to plan. You can\'t just drive until you feel like stopping. I hadn\'t really thought about that.', 'What does the speaker say about long trips?', ['They need to be organised', 'They are very expensive', 'They are too noisy']],
  ['The company offered me a promotion, with more money and a bigger office. I asked for the weekend to think about it. In the end I said no, because I\'d have spent all day in meetings instead of designing.', 'Why did the speaker refuse the promotion?', ['To continue doing enjoyable work', 'The salary was too low', 'The office was too far away']],
  ['This is a message for Mr Ortega. Your glasses are ready, sir. You can collect them any day before six. If possible, please come yourself rather than sending someone, so that we can check they fit properly.', 'What is Mr Ortega asked to do?', ['Go to the shop in person', 'Phone before six', 'Send someone with the money']],
  ['We stayed with a local family instead of in a hotel. My accent improved a lot, and the food was incredible. But what I\'ll always remember is their daughter teaching me to dance in the kitchen.', 'What was the best part of the stay for the speaker?', ['A moment with the family', 'The food', 'The progress in the language']],
  ['I used to think that volunteers were people with lots of free time. Then I met Rosa, who has two jobs and still helps at the food bank every Saturday. I felt I had no excuse, so I joined too.', 'Why did the speaker become a volunteer?', ['Somebody else\'s example', 'A lot of free time', 'An advertisement']],
  ['The concert was supposed to be outside, but they moved it indoors because of the wind. To be fair, the sound was much better that way. It\'s a pity so many people never found out and went to the wrong place.', 'What does the speaker criticise?', ['The lack of information', 'The quality of the sound', 'The choice of music']],
  ['Before you book that cheap flight, look at which airport it goes to. I paid thirty euros for mine, and then fifty for the bus to the city centre. I\'d have saved money by taking the train.', 'What is the speaker\'s advice?', ['Check the total cost of the journey', 'Always travel by train', 'Book flights early']],
  ['My daughter wants to be a professional gamer. Her teachers are horrified, but I\'ve seen how hard she trains. I\'ve told her I\'ll support her, as long as she finishes school first.', 'What is the parent\'s attitude?', ['Supportive, but with a condition', 'Completely against the idea', 'Not interested']],
  ['Right, team, good news. The client loves the design. They\'ve asked for just one thing. They\'d like the text to be larger, because many of their customers are older. The colours and the photos stay as they are.', 'What has to be changed?', ['The size of the text', 'The colours', 'The photos']],
  ['I gave up coffee for a month because I wasn\'t sleeping well. The first week was awful. After that I had more energy than ever. I do drink it again now, but only one cup, and never after lunch.', 'What does the speaker do now?', ['Drinks a limited amount of coffee', 'Never drinks coffee', 'Drinks coffee after lunch']],
  ['The hotel looked perfect in the photos. And the room was, in fact, just as beautiful. What the photos didn\'t show was the motorway behind it. We hardly slept for three nights.', 'What was wrong with the hotel?', ['It was noisy', 'The room was not like the photos', 'It was dirty']],
  ['I don\'t think children get too much homework. I think they get the wrong kind. Ten minutes reading something they\'ve chosen is worth more than an hour copying sentences.', 'What does the speaker think about homework?', ['It should be of a different type', 'It should disappear', 'There should be more of it']],
  ['I\'m a nurse, and I work nights. My friends feel sorry for me, but I actually asked for it. The ward is calmer, you have time to talk to the patients, and I\'m home to take my son to school.', 'Why is the speaker happy to work at night?', ['The speaker prefers the conditions', 'The speaker is paid more', 'The speaker has no choice']],
  ['When they told me I\'d won the prize, I thought it was a joke, because I\'d forgotten that I\'d even entered. It was my brother who reminded me that he\'d filled in the form for me.', 'Who entered the speaker in the competition?', ['The speaker\'s brother', 'The speaker', 'A colleague']],
  ['The guide was lovely, and she clearly knew her history. But she spoke so quietly that those of us at the back missed most of it. Somebody should give her a microphone.', 'What was the problem with the tour?', ['It was hard to hear the guide', 'The guide was not prepared', 'The group was too slow']],
  ['We\'ve decided to get a dog from the rescue centre. My husband wanted a puppy, but we\'re both out in the mornings, so an older, calmer dog makes more sense. We\'re meeting one on Saturday.', 'What kind of dog does the couple want now?', ['An adult dog', 'A puppy', 'A very active dog']],
  ['I\'ve read all her novels, and I\'d been looking forward to this one for months. It\'s well written, as always. It\'s just that I guessed the ending by page fifty, and that had never happened before.', 'What disappointed the speaker about the novel?', ['It was predictable', 'It was badly written', 'It was too long']],
  ['Hello, I\'ve got an appointment with the dentist at four. My meeting\'s been moved, so I can\'t make it today. Would tomorrow be possible? Any time would suit me, but I\'d prefer not to wait until next week.', 'What does the caller want to do?', ['Have the appointment a day later', 'Cancel the appointment completely', 'Come earlier today']],
  ['I run a small bakery. Last year we began selling yesterday\'s bread at half price, mainly to avoid waste. I was afraid that people would stop buying the fresh bread. Instead, we\'ve got more customers than ever.', 'What was the speaker afraid of?', ['Selling less fresh bread', 'Wasting more food', 'Having too many customers']],
  ['My advice for the speaking test? Don\'t learn answers by heart, because examiners notice at once. And don\'t panic if you forget a word. Explain it another way. That\'s exactly what you do in real life.', 'What should you do if you forget a word?', ['Say it in different words', 'Ask the examiner to translate', 'Use a memorised answer']],
  ['The bridge has been closed since Monday. The council says it\'ll reopen by the weekend, but I spoke to one of the workers this morning, and he laughed. He thinks it\'ll be another month at least.', 'What does the worker believe?', ['The repairs will take longer than announced', 'The bridge will open at the weekend', 'The bridge will never reopen']],
  ['I was never good at sport at school, so when a friend invited me to go climbing, I expected to hate it. What I didn\'t realise is that it\'s like solving a puzzle. You use your head as much as your arms.', 'What surprised the speaker about climbing?', ['How much thinking it involves', 'How dangerous it is', 'How strong you have to be']],
].map(([script, q, options], i) => ({
  id: `l_b2_${String(i + 1).padStart(2, '0')}`, exam: 'b2first', lvl: 4, script, q, options, answer: 0,
}));

// ---------- Speaking ----------
export const B2_SPEAK = [
  'What kind of music do you enjoy listening to, and when do you listen to it?',
  'Tell us about a place you would love to visit one day.',
  'Do you prefer to spend your holidays at the beach or in the mountains? Why?',
  'How do you usually celebrate your birthday?',
  'Tell us about a friend who is important to you.',
  'What did you enjoy most about your primary school?',
  'Is there a sport you would like to try? Why?',
  'Do you enjoy cooking, or do you prefer eating out?',
  'Tell us about a film or a series you have enjoyed recently.',
  'What do you think you will be doing in five years\' time?',
  'Do you prefer to buy things online or in shops? Why?',
  'How has the place where you live changed in recent years?',
  'What is the most useful thing you have learnt this year?',
  'Do you find it easy to get up in the morning?',
  'Some people say it is better to live with friends than with family. What do you think?',
  'Should museums be free for everyone? Why, or why not?',
  'Do you think people read less than they used to? Why?',
  'What can young people do to protect the environment?',
  'Is it a good idea to take a year off before university? Why?',
  'Do you think social media helps people to make friends?',
  'What makes someone a good leader?',
  'Would you rather have an interesting job or a well-paid one? Why?',
].map((q, i) => ({ id: `sp_b2_${String(i + 1).padStart(2, '0')}`, exam: 'b2first', lvl: 4, q }));

// ---------- Writing ----------
export const B2_WRITING = [
  { id: 'w_b2_article_place', type: 'Article',
    task: 'You see this announcement on an English-language website:\n\n"ARTICLES WANTED\nA place that makes me happy\nWhat is it like? Why is it special to you? Would other people enjoy it?\nWe will publish the best articles."\n\nWrite your article.',
    phrases: ['Have you ever …?', 'What makes it so special is …', 'The moment you arrive, …', 'I can\'t imagine …', 'Why not see it for yourself?'] },
  { id: 'w_b2_review_series', type: 'Review',
    task: 'You see this announcement in an international magazine:\n\n"REVIEWS WANTED\nHave you seen a series or a film that surprised you? Tell us what it is about, what surprised you and who you would recommend it to."\n\nWrite your review.',
    phrases: ['Set in …, it tells the story of …', 'What surprised me most was …', 'The acting is outstanding.', 'My only criticism is …', 'I would highly recommend it to …'] },
  { id: 'w_b2_report_sports', type: 'Report',
    task: 'The director of the school where you study English wants to encourage more students to do sport. She has asked you to write a report.\n\nDescribe the sports activities available now, explain why some students do not take part, and recommend some improvements.',
    phrases: ['The aim of this report is to …', 'At present, …', 'According to several students, …', 'The main reason for this is …', 'I would therefore recommend …'] },
  { id: 'w_b2_essay_tourism', type: 'Essay',
    task: 'In your English class you have been talking about travel. Now your teacher has asked you to write an essay.\n\n"Does tourism do more good than harm to a place?"\n\nNotes — write about:\n1. jobs\n2. the environment\n3. ........ (your own idea)',
    phrases: ['There is no doubt that …', 'One clear benefit is …', 'Nevertheless, …', 'Furthermore, …', 'On balance, I believe that …'] },
  { id: 'w_b2_letter_job', type: 'Letter',
    task: 'You see this advertisement:\n\n"SUMMER STAFF NEEDED\nWe are looking for friendly people to work at our international summer camp for children. Do you speak English? Do you have experience with children? Why would you be right for the job?"\n\nWrite your letter of application.',
    phrases: ['I am writing to apply for …', 'As for my experience, …', 'I consider myself to be …', 'I would be available from …', 'I look forward to hearing from you.'] },
].map((w) => ({ exam: 'b2first', min: 140, max: 190, ...w }));
