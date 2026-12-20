'use strict';
/* Codex entries: Darius Ancin and the characters you can play, nobody else.
   Darius Ancin's entry is Nostra Tactics 2's, word for word. The Wanderer had no entry there; theirs is drawn from Nostra Tactics 2's
   campaigns. Josiah Richards's comes from Nostra Tactics 1, Ad-Nostra and Sendai (github.com/YCPDZN/cheafpicfiction-Josiah-Sendai, whose canon ending is
   Chapter 4A, Sendai Hospital: the Prime Secretary's slow clap for this timeline's Josiah Richards; that Josiah died in 2047) (Cabinet Secretary 2024 to 2025, Prime Minister 2025, Prime Secretary from 2025). Haksal Chompjak is new to this game: his entry follows
   the Cheafpicfiction wiki's Emperor Haksal Chompjak I, born in 2800 AD as of this game (the wiki says 2700), with his weapon as in Free mode.
   A secret character's entry is hidden until he is unlocked, as he is in Free mode (secret:'open' or 'won', the same as in CHARS).
   Each page is facts (label, value) and an optional quote, or paragraphs. Keep a text page under about 95 words so it fits the screen. */
const CODEX=[
{who:'wanderer',name:'THE WANDERER',rank:'Exploration Division',
 brief:'Pulled off the ice and sold out. Now the war follows them across Sol.',
 pages:[
 {h:'PROFILE',facts:[['Name','Unknown'],['Service','Exploration Division'],['Ship','The Nostra, NV1'],['Weapon','Survival knife'],['Companions','Orion Mascar, Nico Brown and Kizna'],['Enemies','Thomas Hawthorne and Croxian Mascar']],
  q:'I do not know where I came from. I know where I am going.'},
 {h:'THE STRANGER ON THE ROAD',p:['In 2125 a stranger collapsed on the road outside Ad-Nostra. Orion Mascar carried them home and asked no questions.',
  'They remember no name and no home. What they have is a long black ship called the Nostra, a survival knife, and the habit of walking towards trouble.',
  'The night Nico Brown’s son was born, lions broke into her farmhouse. Orion and the wanderer drove them off.']},
 {h:'THE ICE',p:['Thomas Hawthorne wanted the wanderer, and sent Croxian Mascar to the Antarctic ice to fetch them. They reached the ferry anyway.',
  'From there the war followed them across Sol: out of New London as the city locked down, up Olympus Mons on Mars, to Janira Prime, to Eris and to Mercury, with Orion and Nico beside them.']},
 {h:'THE BLACK SHIP',p:['At Carax, a black ship flying Federation colours burned the Nostra.',
  'The wanderer had trusted Darius Ancin. Hawthorne had tried to warn them, and they had not listened. They know now who put them on the ice.']}]},
{who:'darius',name:'DARIUS ANCIN',rank:'President of the Human Federation of Sol',
 brief:'He cleared the rubble as a boy, and never stopped building.',
 pages:[
 {h:'PROFILE',facts:[['Species','Human'],['Born','2085 AD'],['Alignment','Lawful Good'],['Party','Earth People’s Party'],['Office','President, Human Federation of Sol, since 2123'],['Allies','Eris, the Chompy Empire and the Grek'],['Rival','Thomas Hawthorne']],
  q:'You fought a war for this Federation’s laws. You don’t get to set them aside.'},
 {h:'THE RUBBLE GENERATION',p:['Darius was born in 2085 AD, five years into the Third World War. His father was a civil servant of the Federation, in public administration. His mother worked in healthcare.',
  'He grew up in the war and the hard years after it. His generation cleared the rubble, rebuilt the cities and swore it would never happen again.']},
 {h:'AN ENGLISHMAN',p:['Ancin is a rare name, and a Spanish one: the family is of Spanish descent.',
  'People who met him often took him for Eastern European. He always put them right. He was an Englishman, he told them, through and through.']},
 {h:'THE LANDSLIDE',p:['By 2123 the Earth First Party, a militant far-right movement with a cabal in Antarctica, was on the rise. To stop it, President Talik al-Maakam of the Earth Socialist Party called a snap election.',
  'Darius’s Earth People’s Party, of the centre right and the right, won it by a landslide, and he became President of the Human Federation of Sol.',
  'He has spent his presidency turning xenos into allies: Eris, the Chompy Empire and the Grek.']},
 {h:'THE MAN BESIDE HIM',p:['In 2123 Darius appointed Thomas Hawthorne, an independent who belonged to no party, as his head of government, and installed him as Prime Minister. He never explained why.',
  'In 2125 Nico Brown stood up in the House of Commons and exposed what Hawthorne had been doing in his name. Darius took the government back. Hawthorne took Terra Imperia.',
  'Both grew up in the rubble. One swore it would never happen again. The other swore it would never happen to him.']},
 {h:'WHAT HE DOES NOT KNOW',p:['What Darius does not know is what Hawthorne did with those two years. From 2123 to 2125, behind the President’s back, he went to the Earth First Party’s cabal in Antarctica and convinced it to stand down and work for him.',
  'In the same two years the Earth First Party changed its name. Darius noticed. He never found out why.']}]},
{who:'haksal',secret:'open',name:'HAKSAL CHOMPJAK',rank:'150th Emperor of the Chompy Empire',
 brief:'Emperor Haksal I, of the Later Chompy Empire. The amethyst crown answers him.',
 pages:[
 {h:'PROFILE',facts:[['Species','Chompy'],['Born','Aridaxx, 2800 AD'],['Era','The Later Chompy Empire'],['Father','Emperor Hak Chompjak V'],['Brother','Zakal Chompjak'],['Ancestor','Shakhak Chompjak, the demigod who founded the Chompy Empire'],['Weapon','The amethyst crown'],['Alignment','Lawful Good']],
  q:'We must pacify this universe from all evil!'},
 {h:'EMPEROR HAKSAL I',p:['Haksal Chompjak is the son of Hak Chompjak V, the Emperor who ruled through fear, lost his sight on Carax, and came back to rule by listening. He was born on Aridaxx in 2800 AD, centuries after the wars of the 2100s.',
  'He became Emperor Haksal I, the 150th Chompy Emperor, and the first emperor of the Gigaquadrantic Hegemony. He never stopped mourning his brother Zakal, and he swore to avenge him.']},
 {h:'THE AMETHYST CROWN',p:['The crystals of the amethyst crown answer Haksal. He flings its shards at range, and when he is cornered he raises a wall of them. His armour is heavy, and he is slow to turn.']}]},
{who:'richards',secret:'won',name:'JOSIAH RICHARDS',rank:'The Prime Secretary',
 brief:'An entity with no name, only a title. He has never needed to raise a hand.',
 pages:[
 {h:'PROFILE',facts:[['Name','Josiah Richards'],['Born','Norwich, 1980 AD'],['Office','Cabinet Secretary, 2024 to 2025'],['Then','Prime Minister, 2025'],['Now','The Prime Secretary, from 2025: both offices in one'],['Sons','Lord Zark and Archamus'],['Counterpart','The Josiah Richards of this timeline, a civil servant, who died in 2047'],['Weapon','His word, as golden chains']]},
 {h:'TWO OFFICES, ONE MAN',p:['Josiah Richards was born in Norwich in 1980 AD. He was Cabinet Secretary from 2024 to 2025, and Prime Minister in 2025. That same year the two offices were merged into one, and he became the Prime Secretary.',
  'His family went on running things from behind desks. In the next generation Gareth Williams was Cabinet Secretary in the 2050s, and Gareth’s son, Josiah Williams I, led British Command through the Third World War.']},
 {h:'THE PRIME SECRETARY',p:['He reset reality back to the Big Bang, and two sons were born in that reset: Lord Zark, the Prime Evil, and Archamus, the Prime Good.',
  'He works from somewhere called the BC Government Complex in Hendon, a place unknown to this reality. Where he appears at all, he appears as golden chains.',
  'Josiah Williams II dreams of him. In the dreams he tells him to gather allies for the next war.']},
 {h:'SENDAI, 2018',p:['The Josiah Richards of this timeline was a civil servant at the Cabinet Office. In November 2018, on leave, he went to Sendai to hunt Tajiri Juko, and found demon spirits instead.',
  'A curse spirit\u2019s beam took his golden chains, and Ryomen Sukuna rose from his grave. Josiah woke in Sendai Hospital and got out alive, but his chains would not come, and he broke down.',
  'At the end of the corridor a man stood watching, gold-eyed and silent. He clapped, slowly, and was gone. That Josiah died in 2047.']},
 {h:'HIS WORD',p:['He has never needed to raise a hand. What he says, at any distance, comes to pass, and whoever stands against him finds himself agreeing.','In battle his word takes the shape he takes: golden chains. They lash out across a field, bind whoever they touch and drag them to him, rise out of the ground to hold a crowd, and fall from the sky when he says it is so.']}]}];
