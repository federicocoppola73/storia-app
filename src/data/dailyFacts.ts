export type DailyFact = {
  id: string;
  category: 'author' | 'book' | 'world';
  eventDate: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  sourceUrl: string;
  imageUrl?: string;
};

// Fatti dal mondo dei libri mostrati con il premio giornaliero; ognuno rimanda a una fonte (Wikipedia).
export const DAILY_FACTS: DailyFact[] = [
  {
    id: 'boccaccio-decameron', category: 'author', eventDate: '1353-01-01',
    title: 'Boccaccio finisce il Decameron', titleEn: 'Boccaccio finishes the Decameron',
    description: 'Intorno al 1353 Giovanni Boccaccio porta a termine il Decameron: cento novelle raccontate da dieci giovani rifugiati fuori Firenze durante la peste.',
    descriptionEn: 'Around 1353 Giovanni Boccaccio completes the Decameron: one hundred tales told by ten young people sheltering outside Florence during the plague.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Decameron',
  },
  {
    id: 'marco-polo-milione', category: 'book', eventDate: '1298-01-01',
    title: 'Marco Polo racconta il Milione', titleEn: 'Marco Polo tells his travels',
    description: 'Intorno al 1298, prigioniero a Genova, Marco Polo detta a Rustichello da Pisa il racconto dei suoi viaggi in Asia, il Milione.',
    descriptionEn: 'Around 1298, a prisoner in Genoa, Marco Polo dictates the account of his travels in Asia to Rustichello da Pisa, known as the Travels of Marco Polo.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Travels_of_Marco_Polo',
  },
  {
    id: 'ariosto-orlando-1516', category: 'book', eventDate: '1516-01-01',
    title: 'Esce l’Orlando furioso', titleEn: 'Orlando Furioso is published',
    description: 'Nel 1516 Ludovico Ariosto pubblica a Ferrara la prima edizione dell’Orlando furioso, il grande poema cavalleresco del Rinascimento.',
    descriptionEn: 'In 1516 Ludovico Ariosto publishes the first edition of Orlando Furioso in Ferrara, the great chivalric poem of the Renaissance.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Orlando_Furioso',
  },
  {
    id: 'dante-1321', category: 'author', eventDate: '1321-09-14',
    title: 'Muore Dante Alighieri', titleEn: 'Dante Alighieri dies',
    description: 'Nella notte tra il 13 e il 14 settembre 1321 muore a Ravenna Dante Alighieri, autore della Divina Commedia.',
    descriptionEn: 'On the night of 13–14 September 1321 Dante Alighieri, author of the Divine Comedy, dies in Ravenna.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Dante_Alighieri',
  },
  {
    id: 'first-folio-1623', category: 'book', eventDate: '1623-11-08',
    title: 'Il First Folio di Shakespeare', titleEn: 'Shakespeare’s First Folio',
    description: 'Nel 1623 viene pubblicato il First Folio, la prima raccolta delle opere teatrali di Shakespeare: contiene 36 drammi, tra cui La tempesta e Macbeth.',
    descriptionEn: 'In 1623 the First Folio is published, the first collection of Shakespeare’s plays: it contains 36 plays, including The Tempest and Macbeth.',
    sourceUrl: 'https://en.wikipedia.org/wiki/First_Folio',
  },
  {
    id: 'austen-pride-1813', category: 'book', eventDate: '1813-01-28',
    title: 'Esce Orgoglio e pregiudizio', titleEn: 'Pride and Prejudice is published',
    description: 'Il 28 gennaio 1813 esce Orgoglio e pregiudizio di Jane Austen, pubblicato senza il nome dell’autrice: sul frontespizio compare solo “dall’autrice di Ragione e sentimento”.',
    descriptionEn: 'On 28 January 1813 Pride and Prejudice by Jane Austen is published without the author’s name: the title page says only “by the author of Sense and Sensibility”.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Pride_and_Prejudice',
  },
  {
    id: 'austen-death-1817', category: 'author', eventDate: '1817-07-18',
    title: 'Muore Jane Austen', titleEn: 'Jane Austen dies',
    description: 'Il 18 luglio 1817 muore a Winchester Jane Austen, a 41 anni; i suoi ultimi due romanzi escono dopo la sua morte.',
    descriptionEn: 'On 18 July 1817 Jane Austen dies in Winchester, aged 41; her last two novels are published after her death.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Jane_Austen',
  },
  {
    id: 'manzoni-promessi-sposi-1827', category: 'book', eventDate: '1827-01-01',
    title: 'Manzoni pubblica I promessi sposi', titleEn: 'Manzoni publishes The Betrothed',
    description: 'Nel 1827 Alessandro Manzoni pubblica a Milano la prima edizione dei Promessi sposi, ambientati nella Lombardia del Seicento.',
    descriptionEn: 'In 1827 Alessandro Manzoni publishes the first edition of The Betrothed in Milan, set in seventeenth-century Lombardy.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Betrothed_(Manzoni_novel)',
  },
  {
    id: 'hugo-notre-dame-1831', category: 'book', eventDate: '1831-01-01',
    title: 'Esce Notre-Dame de Paris', titleEn: 'Notre-Dame de Paris is published',
    description: 'Nel 1831 Victor Hugo pubblica Notre-Dame de Paris, il romanzo di Quasimodo ed Esmeralda che riaccende l’interesse per la cattedrale.',
    descriptionEn: 'In 1831 Victor Hugo publishes The Hunchback of Notre-Dame, the novel of Quasimodo and Esmeralda that revives interest in the cathedral.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Hunchback_of_Notre-Dame',
  },
  {
    id: 'poe-raven-1845', category: 'book', eventDate: '1845-01-29',
    title: 'Poe pubblica Il corvo', titleEn: 'Poe publishes The Raven',
    description: 'Il 29 gennaio 1845 il New York Evening Mirror pubblica Il corvo di Edgar Allan Poe, che gli dà una fama immediata.',
    descriptionEn: 'On 29 January 1845 the New York Evening Mirror publishes The Raven by Edgar Allan Poe, which brings him instant fame.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Raven',
  },
  {
    id: 'melville-moby-dick-1851', category: 'book', eventDate: '1851-10-18',
    title: 'Esce Moby Dick', titleEn: 'Moby-Dick is published',
    description: 'Il 18 ottobre 1851 esce a Londra Moby Dick di Herman Melville; all’epoca vende poco e il successo arriva solo dopo la morte dell’autore.',
    descriptionEn: 'On 18 October 1851 Moby-Dick by Herman Melville is published in London; it sells poorly at first and becomes famous only after the author’s death.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Moby-Dick',
  },
  {
    id: 'hugo-miserables-1862', category: 'book', eventDate: '1862-04-03',
    title: 'Esce I miserabili', titleEn: 'Les Misérables is published',
    description: 'Nel 1862 Victor Hugo pubblica I miserabili, il grande romanzo sull’ex forzato Jean Valjean e sulla Francia dell’Ottocento.',
    descriptionEn: 'In 1862 Victor Hugo publishes Les Misérables, the great novel about the former convict Jean Valjean and nineteenth-century France.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Les_Mis%C3%A9rables',
  },
  {
    id: 'dostoevskij-crimine-1866', category: 'book', eventDate: '1866-01-01',
    title: 'Dostoevskij pubblica Delitto e castigo', titleEn: 'Dostoevsky publishes Crime and Punishment',
    description: 'Nel 1866 la rivista Il messaggero russo pubblica a puntate Delitto e castigo di Fëdor Dostoevskij, la storia dello studente Raskolnikov.',
    descriptionEn: 'In 1866 the journal The Russian Messenger begins serialising Crime and Punishment by Fyodor Dostoevsky, the story of the student Raskolnikov.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Crime_and_Punishment',
  },
  {
    id: 'alcott-little-women-1868', category: 'book', eventDate: '1868-09-30',
    title: 'Esce Piccole donne', titleEn: 'Little Women is published',
    description: 'Nel 1868 Louisa May Alcott pubblica la prima parte di Piccole donne, ispirata alla sua famiglia e alle sue tre sorelle.',
    descriptionEn: 'In 1868 Louisa May Alcott publishes the first part of Little Women, inspired by her own family and her three sisters.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Little_Women',
  },
  {
    id: 'tolstoj-guerra-pace-1869', category: 'book', eventDate: '1869-01-01',
    title: 'Tolstoj conclude Guerra e pace', titleEn: 'Tolstoy finishes War and Peace',
    description: 'Nel 1869 Lev Tolstoj completa Guerra e pace, il romanzo sulle guerre napoleoniche in Russia a cui lavorava da anni.',
    descriptionEn: 'In 1869 Leo Tolstoy completes War and Peace, the novel about the Napoleonic wars in Russia that he had worked on for years.',
    sourceUrl: 'https://en.wikipedia.org/wiki/War_and_Peace',
  },
  {
    id: 'verne-80-giorni-1872', category: 'book', eventDate: '1872-11-06',
    title: 'Il giro del mondo in 80 giorni', titleEn: 'Around the World in Eighty Days',
    description: 'Il 6 novembre 1872 il quotidiano Le Temps comincia a pubblicare a puntate Il giro del mondo in 80 giorni di Jules Verne.',
    descriptionEn: 'On 6 November 1872 the daily Le Temps begins serialising Around the World in Eighty Days by Jules Verne.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Around_the_World_in_Eighty_Days',
  },
  {
    id: 'twain-tom-sawyer-1876', category: 'book', eventDate: '1876-01-01',
    title: 'Esce Tom Sawyer', titleEn: 'Tom Sawyer is published',
    description: 'Nel 1876 Mark Twain pubblica Le avventure di Tom Sawyer, ispirato alla sua infanzia sulle rive del Mississippi.',
    descriptionEn: 'In 1876 Mark Twain publishes The Adventures of Tom Sawyer, inspired by his childhood on the banks of the Mississippi.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Adventures_of_Tom_Sawyer',
  },
  {
    id: 'wilde-dorian-gray-1890', category: 'book', eventDate: '1890-07-01',
    title: 'Esce Il ritratto di Dorian Gray', titleEn: 'The Picture of Dorian Gray is published',
    description: 'Nel luglio 1890 Oscar Wilde pubblica Il ritratto di Dorian Gray sulla rivista Lippincott’s Monthly Magazine; il libro esce l’anno dopo.',
    descriptionEn: 'In July 1890 Oscar Wilde publishes The Picture of Dorian Gray in Lippincott’s Monthly Magazine; the book version follows the next year.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Picture_of_Dorian_Gray',
  },
  {
    id: 'kafka-metamorfosi-1915', category: 'book', eventDate: '1915-10-01',
    title: 'Kafka pubblica La metamorfosi', titleEn: 'Kafka publishes The Metamorphosis',
    description: 'Nell’ottobre 1915 Franz Kafka pubblica La metamorfosi, che comincia con Gregor Samsa trasformato in un enorme insetto.',
    descriptionEn: 'In October 1915 Franz Kafka publishes The Metamorphosis, which begins with Gregor Samsa turned into a huge insect.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Metamorphosis',
  },
  {
    id: 'penguin-1935', category: 'world', eventDate: '1935-07-30',
    title: 'Nascono i Penguin Books', titleEn: 'Penguin Books is founded',
    description: 'Nel 1935 l’editore Allen Lane lancia i Penguin Books: libri tascabili economici che portano la lettura a un pubblico molto più largo.',
    descriptionEn: 'In 1935 the publisher Allen Lane launches Penguin Books: cheap paperbacks that bring reading to a much wider public.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Penguin_Books',
  },
  {
    id: 'christie-orient-express-1934', category: 'book', eventDate: '1934-01-01',
    title: 'Esce Assassinio sull’Orient Express', titleEn: 'Murder on the Orient Express is published',
    description: 'Il 1° gennaio 1934 esce nel Regno Unito Assassinio sull’Orient Express di Agatha Christie, con il detective Hercule Poirot.',
    descriptionEn: 'On 1 January 1934 Murder on the Orient Express by Agatha Christie is published in the United Kingdom, starring the detective Hercule Poirot.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Murder_on_the_Orient_Express',
  },
  {
    id: 'pirandello-nobel-1934', category: 'author', eventDate: '1934-01-01',
    title: 'Pirandello vince il Nobel', titleEn: 'Pirandello wins the Nobel Prize',
    description: 'Nel 1934 Luigi Pirandello riceve il premio Nobel per la letteratura, autore di Il fu Mattia Pascal e Sei personaggi in cerca d’autore.',
    descriptionEn: 'In 1934 Luigi Pirandello is awarded the Nobel Prize in Literature; he is the author of The Late Mattia Pascal and Six Characters in Search of an Author.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Luigi_Pirandello',
  },
  {
    id: 'levi-se-questo-1947', category: 'book', eventDate: '1947-01-01',
    title: 'Primo Levi pubblica Se questo è un uomo', titleEn: 'Primo Levi publishes If This Is a Man',
    description: 'Nel 1947 Primo Levi pubblica Se questo è un uomo, la sua testimonianza sul campo di Auschwitz, in una prima edizione di poche migliaia di copie.',
    descriptionEn: 'In 1947 Primo Levi publishes If This Is a Man, his testimony of the Auschwitz camp, in a first edition of just a couple of thousand copies.',
    sourceUrl: 'https://en.wikipedia.org/wiki/If_This_Is_a_Man',
  },
  {
    id: 'strega-1947', category: 'world', eventDate: '1947-01-01',
    title: 'Il primo Premio Strega', titleEn: 'The first Strega Prize',
    description: 'Nel 1947 si assegna il primo Premio Strega, oggi il più importante premio letterario italiano: lo vince Ennio Flaiano con Tempo di uccidere.',
    descriptionEn: 'In 1947 the first Strega Prize is awarded, now the most important Italian literary prize: it goes to Ennio Flaiano for Tempo di uccidere.',
    sourceUrl: 'https://en.wikipedia.org/wiki/Strega_Prize',
  },
  {
    id: 'salinger-holden-1951', category: 'book', eventDate: '1951-07-16',
    title: 'Esce Il giovane Holden', titleEn: 'The Catcher in the Rye is published',
    description: 'Il 16 luglio 1951 J. D. Salinger pubblica Il giovane Holden, la storia del sedicenne Holden Caulfield.',
    descriptionEn: 'On 16 July 1951 J. D. Salinger publishes The Catcher in the Rye, the story of the sixteen-year-old Holden Caulfield.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Catcher_in_the_Rye',
  },
  {
    id: 'kerouac-on-the-road-1957', category: 'book', eventDate: '1957-09-05',
    title: 'Esce Sulla strada', titleEn: 'On the Road is published',
    description: 'Il 5 settembre 1957 esce Sulla strada di Jack Kerouac, il romanzo della Beat Generation, scritto in poche settimane su un lungo rotolo di carta.',
    descriptionEn: 'On 5 September 1957 On the Road by Jack Kerouac is published, the novel of the Beat Generation, written in a few weeks on a long scroll of paper.',
    sourceUrl: 'https://en.wikipedia.org/wiki/On_the_Road',
  },
  {
    id: 'gattopardo-1958', category: 'book', eventDate: '1958-11-01',
    title: 'Esce postumo Il Gattopardo', titleEn: 'The Leopard is published after the author’s death',
    description: 'Nel 1958 esce da Feltrinelli Il Gattopardo di Giuseppe Tomasi di Lampedusa, pubblicato dopo la sua morte e dopo essere stato rifiutato da altri editori.',
    descriptionEn: 'In 1958 The Leopard by Giuseppe Tomasi di Lampedusa is published by Feltrinelli after his death and after being turned down by other publishers.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Leopard_(novel)',
  },
  {
    id: 'lee-mockingbird-1960', category: 'book', eventDate: '1960-07-11',
    title: 'Esce Il buio oltre la siepe', titleEn: 'To Kill a Mockingbird is published',
    description: 'L’11 luglio 1960 esce Il buio oltre la siepe di Harper Lee, il romanzo dell’avvocato Atticus Finch che vince il premio Pulitzer.',
    descriptionEn: 'On 11 July 1960 To Kill a Mockingbird by Harper Lee is published, the novel of the lawyer Atticus Finch that wins the Pulitzer Prize.',
    sourceUrl: 'https://en.wikipedia.org/wiki/To_Kill_a_Mockingbird',
  },
  {
    id: 'eco-nome-rosa-1980', category: 'book', eventDate: '1980-01-01',
    title: 'Esce Il nome della rosa', titleEn: 'The Name of the Rose is published',
    description: 'Nel 1980 Umberto Eco pubblica Il nome della rosa, un giallo ambientato in un’abbazia medievale che diventa un successo mondiale.',
    descriptionEn: 'In 1980 Umberto Eco publishes The Name of the Rose, a mystery set in a medieval abbey that becomes a worldwide success.',
    sourceUrl: 'https://en.wikipedia.org/wiki/The_Name_of_the_Rose',
  },
];
