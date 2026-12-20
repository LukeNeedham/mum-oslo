import type { StoryPage } from '@/domain/model/StoryPage'

type PageText = Pick<
  StoryPage,
  'title' | 'scene' | 'lines' | 'norwegian' | 'english' | 'pronunciation'
>

// Rhymes run AABB: lines 1 and 2 rhyme, then line 3 leads into the Norwegian phrase and rhymes with its ending sound,
// which doubles as a hint for saying it. Spelling stays correct before the rhyme does.
const texts: PageText[] = [
  {
    title: 'The check-in queue',
    scene:
      'A long airport check-in hall. Dad pats his pockets, the two brothers stand frozen in the queue, and Mum waits calmly at the desk with her passport out.',
    lines: [
      'The airport’s loud, the check-in line is long,',
      'Dad’s lost the passports, and it all feels wrong,',
      'But Mum just smiles, she knows exactly what to do:',
    ],
    norwegian: '«God morgen! Vi skal til Oslo.»',
    english: "(Good morning! We're going to Oslo.)",
    pronunciation: 'goo MOR-en! vee skahl til OSS-loo',
  },
  {
    title: 'The gate',
    scene:
      'A busy departures board and corridor. Dad spins his boarding pass around, the brothers peer at the unreadable board, and Mum strides ahead pointing at a sign.',
    lines: [
      'The board says gates in letters none can read,',
      'Dad frowns and mutters, “This is not what I need,”',
      'Then Mum finds airport staff and speaks to them:',
    ],
    norwegian: '«Unnskyld, hvor er gate fem?»',
    english: '(Excuse me, where is gate five?)',
    pronunciation: 'OON-shild, voor air GAH-teh FEM',
  },
  {
    title: 'The café',
    scene:
      'An airport café counter with a glass case of cinnamon buns and a price board. Dad squints at the buns, the brothers shrug at the prices, Mum steps forward to the barista.',
    lines: [
      'Dad inspects a cinnamon bun, unsure what we should get,',
      'The boys just shrug at prices they have never seen as yet,',
      'But Mum steps boldly forward like she’s native to the set:',
    ],
    norwegian: '«Hvor mye koster dette?»',
    english: '(How much does this cost?)',
    pronunciation: 'voor MEE-eh KOS-ter DET-eh',
  },
  {
    title: 'The train',
    scene:
      'A station platform with a ticket machine full of Norwegian words. Dad jabs at the screen, the brothers look at their phones, Mum holds up four fingers.',
    lines: [
      'The ticket machine blinks in a language unknown,',
      'Dad jabs at the screen, and it answers with a groan,',
      'Mum counts us up and keeps us all on track:',
    ],
    norwegian: '«Fire billetter til sentrum, takk.»',
    english: '(Four tickets to the city centre, please.)',
    pronunciation: 'FEE-reh bil-YET-er til SEN-trum, tahk',
  },
  {
    title: 'The bakery',
    scene:
      'A warm bakery with a steaming coffee machine and trays of pastries. Dad mimes drinking from a cup, the brothers gaze at the cakes, Mum leans calmly on the counter.',
    lines: [
      'The bakery smells of butter, sugar, steam,',
      'The boys just stare at cakes as in a dream,',
      'Dad mimes a cup, gets a blank stare right back:',
    ],
    norwegian: '«Kan jeg få en kaffe, takk?»',
    english: '(May I have a coffee, please?)',
    pronunciation: 'kahn yai FOH en KAH-feh, tahk',
  },
  {
    title: 'Lost',
    scene:
      'A cobbled Oslo street where every direction looks the same. Dad and the brothers point opposite ways at a crumpled map while Mum stops a friendly passer-by.',
    lines: [
      'The streets all look the same, the map’s a mess,',
      'Dad says it’s left, the boys say right, we guess,',
      'So Mum asks someone friendly, who knows it well:',
    ],
    norwegian: '«Unnskyld, hvor er hotellet?»',
    english: '(Excuse me, where is the hotel?)',
    pronunciation: 'OON-shild, voor air hoh-TEL-eh',
  },
  {
    title: 'Rain',
    scene:
      'Heavy rain on a city street. Dad’s hood has blown off and the brothers are soaked, while Mum stands in the doorway of a small shop, dry and smiling.',
    lines: [
      'The sky turns grey and rain begins to pour,',
      'It soaks poor Dad and then it pours some more,',
      'The boys are soaked, and Mum says, “Leave it to me,”',
    ],
    norwegian: '«Har du en paraply?»',
    english: '(Do you have an umbrella?)',
    pronunciation: 'har doo en pah-rah-PLEE',
  },
  {
    title: 'Dinner',
    scene:
      'A cosy dinner table in a Norwegian home, candles lit and dishes steaming. The host beams, Dad and the brothers nod happily, Mum stands with a raised glass.',
    lines: [
      'The table’s full of dishes, warm and bright,',
      'The candles flicker in the evening light,',
      'Dad says “Delicious!” and the host says “Pardon?”',
    ],
    norwegian: '«Tusen takk for maten!»',
    english: '(A thousand thanks for the meal!)',
    pronunciation: 'TOO-sen tahk for MAH-ten',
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
