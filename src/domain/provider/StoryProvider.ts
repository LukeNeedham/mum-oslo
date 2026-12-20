import type { StoryPage } from '@/domain/model/StoryPage'

type PageText = Pick<
  StoryPage,
  'title' | 'scene' | 'lines' | 'norwegian' | 'english' | 'pronunciation'
>

// Every English line is set up to lead into the Norwegian one: the last words of the three lines rhyme (A B A),
// and the Norwegian phrase lands on the B sound where it can. Spelling stays correct before the rhyme does.
const texts: PageText[] = [
  {
    title: 'The check-in queue',
    scene:
      'A long airport check-in hall. Dad pats his pockets, the two brothers stand frozen in the queue, and Mum waits calmly at the desk with her passport out.',
    lines: [
      'The airport’s loud, the check-in line is long,',
      'Dad’s lost the passports, nobody has a clue,',
      'But Mum walks up and hums a little song:',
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
      'Dad scowls at all the gates and curses them,',
      'Till Mum strides up and says she’ll take the lead:',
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
      'The boys just shrug in panic at the pricing on the shelf,',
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
      'Dad jabs at the screen and gives it a whack,',
      'The boys check their phones, feeling lost and alone:',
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
      'Dad mimes a cup; the barista’s face goes slack,',
      'But Mum leans in, as calm as in a dream:',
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
      'Dad says it’s left, the boys say right: who can tell?',
      'So Mum asks someone friendly, nothing less:',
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
      'Dad’s hood blows off, the boys are soaked, all three,',
      'Till Mum strides in beside the shop-front door:',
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
      'Dad praises dinner, and the host says “Pardon?”,',
      'So Mum stands up and says, to end the night:',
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
