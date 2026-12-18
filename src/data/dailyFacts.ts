export type DailyFact = {
  id: string;
  category: 'person' | 'war' | 'event';
  eventDate: string;   // AAAA-MM-GG, con anno negativo per l'era avanti Cristo (es. -0044-03-15)
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  sourceUrl: string;
  imageUrl?: string;
};

/** Fatti storici scritti a mano per il premio giornaliero; gli altri giorni li copre oggi.json (vedi todayInHistory.ts). */
export const DAILY_FACTS: DailyFact[] = [
  {
    id: 'storia-03-15-44', category: 'event', eventDate: '-0044-03-15',
    title: 'Le idi di marzo', titleEn: 'The Ides of March',
    description: 'Il 15 marzo del 44 a.C. Giulio Cesare viene ucciso a Roma da un gruppo di senatori, davanti alla statua di Pompeo.',
    descriptionEn: 'On 15 March 44 BC Julius Caesar is killed in Rome by a group of senators, in front of the statue of Pompey.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Assassination_of_Julius_Caesar',
  },
  {
    id: 'storia-12-25-800', category: 'event', eventDate: '0800-12-25',
    title: 'Carlo Magno imperatore', titleEn: 'Charlemagne becomes emperor',
    description: 'Il 25 dicembre dell’800 a Roma papa Leone III incorona Carlo Magno imperatore: rinasce un impero in Occidente.',
    descriptionEn: 'On 25 December 800 in Rome Pope Leo III crowns Charlemagne emperor: an empire is revived in the West.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Coronation_of_Charlemagne',
  },
  {
    id: 'storia-10-14-1066', category: 'event', eventDate: '1066-10-14',
    title: 'La battaglia di Hastings', titleEn: 'The Battle of Hastings',
    description: 'Il 14 ottobre 1066 Guglielmo il Conquistatore sconfigge il re Harold a Hastings e si prepara a diventare re d’Inghilterra.',
    descriptionEn: 'On 14 October 1066 William the Conqueror defeats King Harold at Hastings and goes on to become King of England.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Battle_of_Hastings',
  },
  {
    id: 'storia-06-15-1215', category: 'event', eventDate: '1215-06-15',
    title: 'La Magna Carta', titleEn: 'Magna Carta',
    description: 'Il 15 giugno 1215 re Giovanni d’Inghilterra accetta a Runnymede la Magna Carta: per la prima volta il potere del re ha dei limiti scritti.',
    descriptionEn: 'On 15 June 1215 King John of England agrees to Magna Carta at Runnymede: for the first time the king’s power has written limits.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Magna_Carta',
  },
  {
    id: 'storia-05-29-1453', category: 'event', eventDate: '1453-05-29',
    title: 'Cade Costantinopoli', titleEn: 'Constantinople falls',
    description: 'Il 29 maggio 1453 i Turchi di Maometto II conquistano Costantinopoli: finisce l’Impero romano d’Oriente, dopo oltre mille anni.',
    descriptionEn: 'On 29 May 1453 the Ottoman Turks under Mehmed II take Constantinople: the Eastern Roman Empire ends after more than a thousand years.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople',
  },
  {
    id: 'storia-10-12-1492', category: 'event', eventDate: '1492-10-12',
    title: 'Colombo approda alle Bahamas', titleEn: 'Columbus lands in the Bahamas',
    description: 'Il 12 ottobre 1492 Cristoforo Colombo sbarca su un’isola dei Caraibi: per gli europei iniziano i viaggi verso le Americhe.',
    descriptionEn: 'On 12 October 1492 Christopher Columbus lands on a Caribbean island: for Europeans the voyages to the Americas begin.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Voyages_of_Christopher_Columbus',
  },
  {
    id: 'storia-10-31-1517', category: 'event', eventDate: '1517-10-31',
    title: 'Le tesi di Lutero', titleEn: 'Luther’s theses',
    description: 'Il 31 ottobre 1517, secondo la tradizione, Martin Lutero affigge a Wittenberg le sue 95 tesi: è l’inizio della Riforma protestante.',
    descriptionEn: 'On 31 October 1517, according to tradition, Martin Luther posts his 95 theses in Wittenberg: the start of the Protestant Reformation.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Ninety-five_Theses',
  },
  {
    id: 'storia-07-04-1776', category: 'event', eventDate: '1776-07-04',
    title: 'La Dichiarazione d’Indipendenza', titleEn: 'The Declaration of Independence',
    description: 'Il 4 luglio 1776 le tredici colonie americane approvano a Filadelfia la Dichiarazione d’Indipendenza dalla Gran Bretagna.',
    descriptionEn: 'On 4 July 1776 the thirteen American colonies adopt the Declaration of Independence from Great Britain in Philadelphia.',
    sourceUrl: 'https://en.wikipedia.org/wiki/United_States_Declaration_of_Independence',
  },
  {
    id: 'storia-07-14-1789', category: 'event', eventDate: '1789-07-14',
    title: 'La presa della Bastiglia', titleEn: 'The storming of the Bastille',
    description: 'Il 14 luglio 1789 i parigini assaltano la Bastiglia, la fortezza-prigione simbolo del potere del re: inizia la Rivoluzione francese.',
    descriptionEn: 'On 14 July 1789 Parisians storm the Bastille, the prison fortress that symbolised royal power: the French Revolution begins.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Storming_of_the_Bastille',
  },
  {
    id: 'storia-12-02-1804', category: 'event', eventDate: '1804-12-02',
    title: 'Napoleone si incorona imperatore', titleEn: 'Napoleon crowns himself emperor',
    description: 'Il 2 dicembre 1804 a Notre-Dame Napoleone Bonaparte si incorona imperatore dei francesi, davanti al papa Pio VII.',
    descriptionEn: 'On 2 December 1804 at Notre-Dame Napoleon Bonaparte crowns himself Emperor of the French, in front of Pope Pius VII.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Coronation_of_Napoleon_I',
  },
  {
    id: 'storia-06-18-1815', category: 'event', eventDate: '1815-06-18',
    title: 'La battaglia di Waterloo', titleEn: 'The Battle of Waterloo',
    description: 'Il 18 giugno 1815 a Waterloo, in Belgio, Napoleone viene sconfitto da Wellington e Blücher: è la fine del suo impero.',
    descriptionEn: 'On 18 June 1815 at Waterloo, in Belgium, Napoleon is defeated by Wellington and Blücher: the end of his empire.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Battle_of_Waterloo',
  },
  {
    id: 'storia-03-17-1861', category: 'event', eventDate: '1861-03-17',
    title: 'Nasce il Regno d’Italia', titleEn: 'The Kingdom of Italy is born',
    description: 'Il 17 marzo 1861 il Parlamento proclama Vittorio Emanuele II re d’Italia: nasce il Regno d’Italia, con Torino capitale.',
    descriptionEn: 'On 17 March 1861 Parliament proclaims Victor Emmanuel II King of Italy: the Kingdom of Italy is born, with Turin as its capital.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Kingdom_of_Italy',
  },
  {
    id: 'storia-06-28-1914', category: 'event', eventDate: '1914-06-28',
    title: 'L’attentato di Sarajevo', titleEn: 'The Sarajevo assassination',
    description: 'Il 28 giugno 1914 a Sarajevo viene ucciso l’arciduca Francesco Ferdinando d’Austria: un mese dopo inizia la Prima guerra mondiale.',
    descriptionEn: 'On 28 June 1914 in Sarajevo Archduke Franz Ferdinand of Austria is assassinated: a month later the First World War begins.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Assassination_of_Archduke_Franz_Ferdinand',
  },
  {
    id: 'storia-04-25-1945', category: 'event', eventDate: '1945-04-25',
    title: 'Il 25 aprile 1945', titleEn: '25 April 1945',
    description: 'Il 25 aprile 1945 il Comitato di Liberazione Nazionale Alta Italia proclama l’insurrezione generale contro l’occupazione nazista e la Repubblica Sociale: oggi è la festa della Liberazione.',
    descriptionEn: 'On 25 April 1945 the Italian resistance’s National Liberation Committee calls a general insurrection against the Nazi occupation and the Social Republic: today it is Italy’s Liberation Day.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Liberation_Day_(Italy)',
  },
  {
    id: 'storia-07-20-1969', category: 'event', eventDate: '1969-07-20',
    title: 'Il primo uomo sulla Luna', titleEn: 'The first man on the Moon',
    description: 'Il 20 luglio 1969 Neil Armstrong e Buzz Aldrin, della missione Apollo 11, sono i primi esseri umani a camminare sulla Luna.',
    descriptionEn: 'On 20 July 1969 Neil Armstrong and Buzz Aldrin of the Apollo 11 mission become the first humans to walk on the Moon.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Apollo_11',
  },
  {
    id: 'storia-11-09-1989', category: 'event', eventDate: '1989-11-09',
    title: 'Cade il Muro di Berlino', titleEn: 'The Berlin Wall falls',
    description: 'Il 9 novembre 1989 la Germania Est apre i confini e i berlinesi attraversano il Muro, che divideva la città da 28 anni.',
    descriptionEn: 'On 9 November 1989 East Germany opens its borders and Berliners cross the Wall that had divided their city for 28 years.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall',
  },
];
