import type { StoryPage } from '@/domain/model/StoryPage'

type PageText = Pick<
  StoryPage,
  'title' | 'scene' | 'lines' | 'norwegian' | 'english' | 'pronunciation' | 'sign'
>

// Rhymes run AABB: lines 1 and 2 rhyme, then line 3 leads into the Norwegian phrase and rhymes with its last word, which
// doubles as a hint for saying it. Every page ends on a different Norwegian word, never one used before (a test checks).
const texts: PageText[] = [
  {
    title: 'Arrivals',
    scene:
      'The arrivals hall of an airport. Dad and the two brothers stand lost among suitcases, while Mum looks up and points confidently at a hanging sign. The sign is left blank in the picture.',
    sign: { text: 'Utgang', x: 600, y: 860, size: 96 },
    lines: [
      'We’re through the gate, into the arrivals hall,',
      'But not a single sign makes sense at all,',
      'Then Mum looks up, points high, and out it rang:',
    ],
    norwegian: '«Se! Utgang!»',
    english: '(Look! Exit!)',
    pronunciation: 'SEH! OOT-gang',
  },
  {
    title: 'The train',
    scene:
      'A busy station platform with a ticket machine. Dad jabs at its screen, the brothers look on helplessly, and Mum counts four heads and a pile of bags.',
    lines: [
      'The platform’s packed, the train is nearly here,',
      'Dad jabs the ticket screen, and nothing’s clear,',
      'Mum counts four heads and every bulging pack:',
    ],
    norwegian: '«Fire billetter til sentrum, takk.»',
    english: '(Four tickets to the city centre, please.)',
    pronunciation: 'FEE-reh bil-YET-er til SEN-trum, tahk',
  },
  {
    title: 'The café',
    scene:
      'A café in the town centre. The menu board is a blur of squiggles nobody can read. Dad and the brothers stare at it, stuck, while Mum calmly orders at the counter, a single coffee with milk just for herself.',
    lines: [
      'The café menu’s long, and none of us can read,',
      'We stare in silence, hungry, tired, in need,',
      'But Mum just orders hers, with effortless skill:',
    ],
    norwegian: '«En kaffe med melk, vær så snill.»',
    english: '(A coffee with milk, please.)',
    pronunciation: 'en KAH-feh meh MELK, vair saw SNILL',
  },
  {
    title: 'Lost',
    scene:
      'A steep, cobbled Oslo street, grey and crooked. Dad turns a map upside down, the brothers peer at it, and Mum stops a friendly passer-by.',
    lines: [
      'The streets are crooked, cobbled, steep and grey,',
      'Dad’s map has led us wrong the whole long way,',
      'So Mum stops someone kind and starts to say:',
    ],
    norwegian: '«Unnskyld, kan du hjelpe meg?»',
    english: '(Excuse me, can you help me?)',
    pronunciation: 'OON-shil, kahn doo YEL-peh MAI',
  },
  {
    title: 'The hotel',
    scene:
      'A grand hotel reception. The clerk is mid-sentence, talking fast. Mum nods firmly as if she understands everything, while Dad and the brothers stand behind her, completely lost.',
    lines: [
      'The clerk talks fast; the words go flying by,',
      'Mum nods and nods and doesn’t bat an eye,',
      'She’s followed every word, from root to stem:',
    ],
    norwegian: '«Snakker du engelsk? Det er for dem.»',
    english: '(Do you speak English? It’s for them.)',
    pronunciation: 'SNAH-ker doo ENG-elsk? deh air for DEM',
  },
  {
    title: 'Rain',
    scene:
      'A street at dusk as heavy rain starts. Dad and the brothers are caught in it, hoods blown back, while Mum is already pointing at a small lit shop with its door open.',
    lines: [
      'We’re walking out to dinner, nice and dry,',
      'When big grey clouds roll slowly through the sky,',
      'The rain pours down on us, but Mum, with glee:',
    ],
    norwegian: '«Har du en paraply?»',
    english: '(Do you have an umbrella?)',
    pronunciation: 'har doo en pah-rah-PLEE',
  },
  {
    title: 'Dinner',
    scene:
      'A cosy restaurant table. Dad, pale and worried, studies a menu he cannot read, the brothers look on, and Mum waves the waiter over with a brisk smile.',
    lines: [
      'Dad studies the menu, worried through and through,',
      'Which dish has meat in? He hasn’t got a clue,',
      'So Mum calls the waiter over, quick and brisk:',
    ],
    norwegian: '«Har dere noe vegetarisk?»',
    english: '(Do you have anything vegetarian?)',
    pronunciation: 'har DEH-reh NOO-eh veh-geh-TAH-risk',
  },
  {
    title: 'Goodnight',
    scene:
      'A hotel room at night with four single beds and a low lamp. Dad, the brothers and Mum are tucked in, sleepy. Mum has a hand on the lamp switch and is saying goodnight to her own family.',
    lines: [
      'Four beds, four pillows, and the lights are low,',
      'We’re keen for tomorrow, but we’re nodding slow,',
      'There’s no one Norwegian here, but Mum won’t stop a jot:',
    ],
    norwegian: '«God natt, sov godt!»',
    english: '(Goodnight, sleep well!)',
    pronunciation: 'goo NAHT, sov GOT',
  },
]

const pages: StoryPage[] = texts.map((text, index) => {
  const number = index + 1
  const id = String(number).padStart(2, '0')
  return {
    ...text,
    number,
    id,
    artUrl: `/assets/page-${id}.png`,
    audioUrl: `/audio/page-${id}.mp3`,
  }
})

/** The content of the storybook. Written here by hand: there is no backend. */
export const StoryProvider = {
  title: 'Confident Mum',
  subtitle: 'A very small guide to Norwegian, as used by Mum',
  /** Where the QR codes point until the page is open on a real address (the print page uses the address it is opened on). */
  baseUrl: 'https://mum-oslo.vercel.app',
  pages,
  getPage(number: number): StoryPage | undefined {
    return pages.find((page) => page.number === number)
  },
}
