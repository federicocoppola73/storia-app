import type { Localized } from './challenges';

export type WorldFact = { year: number; title: Localized; text: Localized };

/** "Oggi nel mondo": un fatto al giorno dal mondo dei libri, scelto in base al giorno dell'anno (vedi pickFactOfTheDay). */
export const WORLD_FACTS: WorldFact[] = [
  {
    year: 1321,
    title: { it: 'Muore Dante Alighieri', en: 'Dante Alighieri dies', es: 'Muere Dante Alighieri', fr: 'Mort de Dante Alighieri', de: 'Dante Alighieri stirbt' },
    text: {
      it: 'Nel settembre 1321 Dante Alighieri muore a Ravenna, poco dopo aver terminato la Divina Commedia, il poema che lo rende il padre della letteratura italiana.',
      en: 'In September 1321 Dante Alighieri dies in Ravenna, shortly after finishing the Divine Comedy, the poem that makes him the father of Italian literature.',
      es: 'En septiembre de 1321 muere en Rávena Dante Alighieri, poco después de terminar la Divina Comedia, el poema que lo convierte en el padre de la literatura italiana.',
      fr: 'En septembre 1321, Dante Alighieri meurt à Ravenne, peu après avoir terminé la Divine Comédie, le poème qui fait de lui le père de la littérature italienne.',
      de: 'Im September 1321 stirbt Dante Alighieri in Ravenna, kurz nach der Vollendung der Göttlichen Komödie, des Gedichts, das ihn zum Vater der italienischen Literatur macht.',
    },
  },
  {
    year: 1455,
    title: { it: 'La Bibbia di Gutenberg', en: 'The Gutenberg Bible', es: 'La Biblia de Gutenberg', fr: 'La Bible de Gutenberg', de: 'Die Gutenberg-Bibel' },
    text: {
      it: 'Intorno al 1455 Johannes Gutenberg stampa a Magonza la Bibbia con i caratteri mobili: è uno dei primi grandi libri stampati in Europa.',
      en: 'Around 1455 Johannes Gutenberg prints the Bible with movable type in Mainz: it is one of the first great printed books in Europe.',
      es: 'Hacia 1455 Johannes Gutenberg imprime en Maguncia la Biblia con tipos móviles: es uno de los primeros grandes libros impresos en Europa.',
      fr: 'Vers 1455, Johannes Gutenberg imprime la Bible en caractères mobiles à Mayence : c’est l’un des premiers grands livres imprimés d’Europe.',
      de: 'Um 1455 druckt Johannes Gutenberg in Mainz die Bibel mit beweglichen Lettern: Sie ist eines der ersten großen gedruckten Bücher Europas.',
    },
  },
  {
    year: 1605,
    title: { it: 'Esce il Don Chisciotte', en: 'Don Quixote is published', es: 'Sale el Quijote', fr: 'Parution de Don Quichotte', de: 'Don Quijote erscheint' },
    text: {
      it: 'Nel 1605 esce a Madrid la prima parte del Don Chisciotte della Mancia di Miguel de Cervantes, considerato il primo grande romanzo moderno.',
      en: 'In 1605 the first part of Don Quixote by Miguel de Cervantes is published in Madrid, often called the first great modern novel.',
      es: 'En 1605 se publica en Madrid la primera parte del Quijote de Miguel de Cervantes, considerada la primera gran novela moderna.',
      fr: 'En 1605 paraît à Madrid la première partie de Don Quichotte de Miguel de Cervantes, considéré comme le premier grand roman moderne.',
      de: '1605 erscheint in Madrid der erste Teil des Don Quijote von Miguel de Cervantes, oft als erster großer moderner Roman bezeichnet.',
    },
  },
  {
    year: 1623,
    title: { it: 'Il First Folio di Shakespeare', en: 'Shakespeare’s First Folio', es: 'El First Folio de Shakespeare', fr: 'Le First Folio de Shakespeare', de: 'Shakespeares First Folio' },
    text: {
      it: 'Nel 1623, sette anni dopo la morte di Shakespeare, due suoi colleghi attori pubblicano il First Folio, la prima raccolta delle sue opere teatrali: senza di essa metà dei suoi drammi sarebbe andata perduta.',
      en: 'In 1623, seven years after Shakespeare’s death, two of his fellow actors publish the First Folio, the first collection of his plays: without it, half of his plays might have been lost.',
      es: 'En 1623, siete años después de la muerte de Shakespeare, dos compañeros actores publican el First Folio, la primera recopilación de sus obras de teatro: sin ella, la mitad de sus dramas se habría perdido.',
      fr: 'En 1623, sept ans après la mort de Shakespeare, deux de ses camarades acteurs publient le First Folio, le premier recueil de ses pièces : sans lui, la moitié de ses drames aurait été perdue.',
      de: '1623, sieben Jahre nach Shakespeares Tod, veröffentlichen zwei seiner Schauspielkollegen das First Folio, die erste Sammlung seiner Theaterstücke: Ohne sie wäre die Hälfte seiner Dramen verloren gegangen.',
    },
  },
  {
    year: 1818,
    title: { it: 'Esce Frankenstein', en: 'Frankenstein is published', es: 'Se publica Frankenstein', fr: 'Parution de Frankenstein', de: 'Frankenstein erscheint' },
    text: {
      it: 'Il 1° gennaio 1818 esce a Londra, senza il nome dell’autrice, Frankenstein di Mary Shelley, iniziato quando aveva appena diciotto anni.',
      en: 'On 1 January 1818 Frankenstein by Mary Shelley is published in London without the author’s name; she began writing it at the age of eighteen.',
      es: 'El 1 de enero de 1818 se publica en Londres, sin el nombre de la autora, Frankenstein de Mary Shelley, que empezó a escribir con apenas dieciocho años.',
      fr: 'Le 1er janvier 1818 paraît à Londres, sans le nom de l’autrice, Frankenstein de Mary Shelley, qu’elle avait commencé à écrire à dix-huit ans.',
      de: 'Am 1. Januar 1818 erscheint in London ohne Nennung der Autorin Frankenstein von Mary Shelley, das sie mit achtzehn Jahren zu schreiben begann.',
    },
  },
  {
    year: 1827,
    title: { it: 'I promessi sposi', en: 'The Betrothed', es: 'Los novios', fr: 'Les Fiancés', de: 'Die Verlobten' },
    text: {
      it: 'Nel 1827 Alessandro Manzoni pubblica la prima edizione dei Promessi sposi, romanzo che poi riscrive nella lingua fiorentina per l’edizione definitiva.',
      en: 'In 1827 Alessandro Manzoni publishes the first edition of The Betrothed, a novel he later rewrites in Florentine Italian for the definitive edition.',
      es: 'En 1827 Alessandro Manzoni publica la primera edición de Los novios, novela que luego reescribe en lengua florentina para la edición definitiva.',
      fr: 'En 1827, Alessandro Manzoni publie la première édition des Fiancés, roman qu’il réécrit ensuite en langue florentine pour l’édition définitive.',
      de: '1827 veröffentlicht Alessandro Manzoni die erste Ausgabe von Die Verlobten, einen Roman, den er für die endgültige Fassung in florentinischem Italienisch neu schreibt.',
    },
  },
  {
    year: 1843,
    title: { it: 'Canto di Natale', en: 'A Christmas Carol', es: 'Cuento de Navidad', fr: 'Un chant de Noël', de: 'Eine Weihnachtsgeschichte' },
    text: {
      it: 'Il 19 dicembre 1843 Charles Dickens pubblica Canto di Natale: la storia dell’avaro Scrooge e dei tre spiriti diventa un classico delle feste.',
      en: 'On 19 December 1843 Charles Dickens publishes A Christmas Carol: the story of the miser Scrooge and the three spirits becomes a holiday classic.',
      es: 'El 19 de diciembre de 1843 Charles Dickens publica Cuento de Navidad: la historia del avaro Scrooge y los tres espíritus se convierte en un clásico de las fiestas.',
      fr: 'Le 19 décembre 1843, Charles Dickens publie Un chant de Noël : l’histoire de l’avare Scrooge et des trois esprits devient un classique des fêtes.',
      de: 'Am 19. Dezember 1843 veröffentlicht Charles Dickens Eine Weihnachtsgeschichte: Die Geschichte des Geizhalses Scrooge und der drei Geister wird zu einem Klassiker der Festtage.',
    },
  },
  {
    year: 1865,
    title: { it: 'Alice nel Paese delle Meraviglie', en: 'Alice’s Adventures in Wonderland', es: 'Alicia en el país de las maravillas', fr: 'Alice au pays des merveilles', de: 'Alice im Wunderland' },
    text: {
      it: 'Nel 1865 Lewis Carroll pubblica Alice nel Paese delle Meraviglie, nato da una storia inventata per una bambina durante una gita in barca sul Tamigi.',
      en: 'In 1865 Lewis Carroll publishes Alice’s Adventures in Wonderland, born from a story he invented for a little girl during a boat trip on the Thames.',
      es: 'En 1865 Lewis Carroll publica Alicia en el país de las maravillas, nacido de una historia inventada para una niña durante un paseo en barca por el Támesis.',
      fr: 'En 1865, Lewis Carroll publie Alice au pays des merveilles, né d’une histoire inventée pour une petite fille lors d’une promenade en barque sur la Tamise.',
      de: '1865 veröffentlicht Lewis Carroll Alice im Wunderland, entstanden aus einer Geschichte, die er bei einer Bootsfahrt auf der Themse für ein kleines Mädchen erfand.',
    },
  },
  {
    year: 1881,
    title: { it: 'Nasce Pinocchio', en: 'Pinocchio is born', es: 'Nace Pinocho', fr: 'Naissance de Pinocchio', de: 'Pinocchio wird geboren' },
    text: {
      it: 'Il 7 luglio 1881 il Giornale per i bambini pubblica la prima puntata della storia di Pinocchio, scritta da Carlo Collodi.',
      en: 'On 7 July 1881 the Giornale per i bambini publishes the first instalment of the story of Pinocchio, written by Carlo Collodi.',
      es: 'El 7 de julio de 1881 el Giornale per i bambini publica el primer capítulo de la historia de Pinocho, escrita por Carlo Collodi.',
      fr: 'Le 7 juillet 1881, le Giornale per i bambini publie le premier épisode de l’histoire de Pinocchio, écrite par Carlo Collodi.',
      de: 'Am 7. Juli 1881 veröffentlicht das Giornale per i bambini die erste Folge der Geschichte von Pinocchio, geschrieben von Carlo Collodi.',
    },
  },
  {
    year: 1883,
    title: { it: 'L’isola del tesoro', en: 'Treasure Island', es: 'La isla del tesoro', fr: 'L’Île au trésor', de: 'Die Schatzinsel' },
    text: {
      it: 'Il 14 novembre 1883 esce in volume L’isola del tesoro di Robert Louis Stevenson, il romanzo che ha fissato l’immagine dei pirati con mappe e bauli del tesoro.',
      en: 'On 14 November 1883 Treasure Island by Robert Louis Stevenson is published as a book, the novel that shaped our picture of pirates, treasure maps and chests.',
      es: 'El 14 de noviembre de 1883 sale en volumen La isla del tesoro de Robert Louis Stevenson, la novela que fijó la imagen de los piratas con mapas y cofres del tesoro.',
      fr: 'Le 14 novembre 1883 paraît en volume L’Île au trésor de Robert Louis Stevenson, le roman qui a fixé l’image des pirates, des cartes et des coffres au trésor.',
      de: 'Am 14. November 1883 erscheint als Buch Die Schatzinsel von Robert Louis Stevenson, der Roman, der unser Bild von Piraten, Schatzkarten und Schatztruhen geprägt hat.',
    },
  },
  {
    year: 1887,
    title: { it: 'Primo caso di Sherlock Holmes', en: 'Sherlock Holmes’s first case', es: 'Primer caso de Sherlock Holmes', fr: 'Première enquête de Sherlock Holmes', de: 'Sherlock Holmes’ erster Fall' },
    text: {
      it: 'Nel 1887 Sherlock Holmes compare per la prima volta nel romanzo Uno studio in rosso di Arthur Conan Doyle, insieme al dottor Watson.',
      en: 'In 1887 Sherlock Holmes appears for the first time in the novel A Study in Scarlet by Arthur Conan Doyle, together with Dr Watson.',
      es: 'En 1887 Sherlock Holmes aparece por primera vez en la novela Estudio en escarlata de Arthur Conan Doyle, junto al doctor Watson.',
      fr: 'En 1887, Sherlock Holmes apparaît pour la première fois dans le roman Une étude en rouge d’Arthur Conan Doyle, avec le docteur Watson.',
      de: '1887 tritt Sherlock Holmes zum ersten Mal im Roman Eine Studie in Scharlachrot von Arthur Conan Doyle auf, zusammen mit Dr. Watson.',
    },
  },
  {
    year: 1897,
    title: { it: 'Esce Dracula', en: 'Dracula is published', es: 'Se publica Drácula', fr: 'Parution de Dracula', de: 'Dracula erscheint' },
    text: {
      it: 'Il 26 maggio 1897 Bram Stoker pubblica Dracula, il romanzo che dà al vampiro del conte transilvano la forma che conosciamo ancora oggi.',
      en: 'On 26 May 1897 Bram Stoker publishes Dracula, the novel that gives the Transylvanian count the vampire shape we still know today.',
      es: 'El 26 de mayo de 1897 Bram Stoker publica Drácula, la novela que da al conde transilvano la forma de vampiro que aún conocemos.',
      fr: 'Le 26 mai 1897, Bram Stoker publie Dracula, le roman qui donne au comte transylvanien la forme de vampire que nous connaissons encore.',
      de: 'Am 26. Mai 1897 veröffentlicht Bram Stoker Dracula, den Roman, der dem transsilvanischen Grafen die Vampirgestalt gibt, die wir noch heute kennen.',
    },
  },
  {
    year: 1901,
    title: { it: 'Il primo Nobel per la letteratura', en: 'The first Nobel Prize in Literature', es: 'El primer Nobel de Literatura', fr: 'Le premier prix Nobel de littérature', de: 'Der erste Literaturnobelpreis' },
    text: {
      it: 'Nel 1901 il primo premio Nobel per la letteratura va al poeta francese Sully Prudhomme.',
      en: 'In 1901 the first Nobel Prize in Literature goes to the French poet Sully Prudhomme.',
      es: 'En 1901 el primer premio Nobel de Literatura es para el poeta francés Sully Prudhomme.',
      fr: 'En 1901, le premier prix Nobel de littérature est décerné au poète français Sully Prudhomme.',
      de: '1901 geht der erste Nobelpreis für Literatur an den französischen Dichter Sully Prudhomme.',
    },
  },
  {
    year: 1913,
    title: { it: 'Proust inizia la Recherche', en: 'Proust begins the Search', es: 'Proust inicia En busca del tiempo perdido', fr: 'Proust lance la Recherche', de: 'Proust beginnt die Recherche' },
    text: {
      it: 'Il 14 novembre 1913 esce Dalla parte di Swann, primo volume di Alla ricerca del tempo perduto di Marcel Proust, uno dei romanzi più lunghi mai scritti.',
      en: 'On 14 November 1913 Swann’s Way is published, the first volume of In Search of Lost Time by Marcel Proust, one of the longest novels ever written.',
      es: 'El 14 de noviembre de 1913 sale Por el camino de Swann, primer volumen de En busca del tiempo perdido de Marcel Proust, una de las novelas más largas jamás escritas.',
      fr: 'Le 14 novembre 1913 paraît Du côté de chez Swann, premier volume d’À la recherche du temps perdu de Marcel Proust, l’un des plus longs romans jamais écrits.',
      de: 'Am 14. November 1913 erscheint Auf der Suche nach der verlorenen Zeit mit dem ersten Band, Unterwegs zu Swann, von Marcel Proust, einem der längsten Romane, die je geschrieben wurden.',
    },
  },
  {
    year: 1922,
    title: { it: 'Esce l’Ulisse', en: 'Ulysses is published', es: 'Se publica el Ulises', fr: 'Parution d’Ulysse', de: 'Ulysses erscheint' },
    text: {
      it: 'Il 2 febbraio 1922, giorno del quarantesimo compleanno dell’autore, esce a Parigi l’Ulisse di James Joyce, stampato dalla libreria Shakespeare and Company.',
      en: 'On 2 February 1922, the author’s fortieth birthday, Ulysses by James Joyce is published in Paris by the bookshop Shakespeare and Company.',
      es: 'El 2 de febrero de 1922, día del cuarenta cumpleaños del autor, sale en París el Ulises de James Joyce, publicado por la librería Shakespeare and Company.',
      fr: 'Le 2 février 1922, jour des quarante ans de l’auteur, paraît à Paris Ulysse de James Joyce, publié par la librairie Shakespeare and Company.',
      de: 'Am 2. Februar 1922, dem vierzigsten Geburtstag des Autors, erscheint in Paris der Ulysses von James Joyce, herausgegeben von der Buchhandlung Shakespeare and Company.',
    },
  },
  {
    year: 1925,
    title: { it: 'Esce Il grande Gatsby', en: 'The Great Gatsby is published', es: 'Se publica El gran Gatsby', fr: 'Parution de Gatsby le Magnifique', de: 'Der große Gatsby erscheint' },
    text: {
      it: 'Il 10 aprile 1925 F. Scott Fitzgerald pubblica Il grande Gatsby, il racconto dell’America degli anni Venti tra feste, ricchezza e illusioni.',
      en: 'On 10 April 1925 F. Scott Fitzgerald publishes The Great Gatsby, a portrait of 1920s America made of parties, wealth and illusions.',
      es: 'El 10 de abril de 1925 F. Scott Fitzgerald publica El gran Gatsby, el retrato de la América de los años veinte entre fiestas, riqueza e ilusiones.',
      fr: 'Le 10 avril 1925, F. Scott Fitzgerald publie Gatsby le Magnifique, portrait de l’Amérique des années vingt faite de fêtes, de richesse et d’illusions.',
      de: 'Am 10. April 1925 veröffentlicht F. Scott Fitzgerald Der große Gatsby, ein Porträt Amerikas der Zwanzigerjahre mit Partys, Reichtum und Illusionen.',
    },
  },
  {
    year: 1937,
    title: { it: 'Esce Lo Hobbit', en: 'The Hobbit is published', es: 'Se publica El hobbit', fr: 'Parution du Hobbit', de: 'Der Hobbit erscheint' },
    text: {
      it: 'Il 21 settembre 1937 J. R. R. Tolkien pubblica Lo Hobbit: nasce così il viaggio di Bilbo Baggins, che apre la strada al Signore degli Anelli.',
      en: 'On 21 September 1937 J. R. R. Tolkien publishes The Hobbit: Bilbo Baggins’s journey is born and paves the way for The Lord of the Rings.',
      es: 'El 21 de septiembre de 1937 J. R. R. Tolkien publica El hobbit: nace así el viaje de Bilbo Bolsón, que abre el camino a El Señor de los Anillos.',
      fr: 'Le 21 septembre 1937, J. R. R. Tolkien publie Le Hobbit : le voyage de Bilbon Sacquet ouvre la voie au Seigneur des anneaux.',
      de: 'Am 21. September 1937 veröffentlicht J. R. R. Tolkien Der Hobbit: Bilbo Beutlins Reise ebnet den Weg für Der Herr der Ringe.',
    },
  },
  {
    year: 1943,
    title: { it: 'Il Piccolo Principe', en: 'The Little Prince', es: 'El principito', fr: 'Le Petit Prince', de: 'Der kleine Prinz' },
    text: {
      it: 'Il 6 aprile 1943 esce a New York Il Piccolo Principe di Antoine de Saint-Exupéry, uno dei libri più tradotti al mondo.',
      en: 'On 6 April 1943 The Little Prince by Antoine de Saint-Exupéry is published in New York, one of the most translated books in the world.',
      es: 'El 6 de abril de 1943 sale en Nueva York El principito de Antoine de Saint-Exupéry, uno de los libros más traducidos del mundo.',
      fr: 'Le 6 avril 1943 paraît à New York Le Petit Prince d’Antoine de Saint-Exupéry, l’un des livres les plus traduits au monde.',
      de: 'Am 6. April 1943 erscheint in New York Der kleine Prinz von Antoine de Saint-Exupéry, eines der am häufigsten übersetzten Bücher der Welt.',
    },
  },
  {
    year: 1949,
    title: { it: 'Esce 1984', en: 'Nineteen Eighty-Four is published', es: 'Se publica 1984', fr: 'Parution de 1984', de: '1984 erscheint' },
    text: {
      it: 'L’8 giugno 1949 George Orwell pubblica 1984, il romanzo sul Grande Fratello che ha dato al linguaggio parole come “neolingua” e “bispensiero”.',
      en: 'On 8 June 1949 George Orwell publishes Nineteen Eighty-Four, the novel about Big Brother that gave language words such as “Newspeak” and “doublethink”.',
      es: 'El 8 de junio de 1949 George Orwell publica 1984, la novela sobre el Gran Hermano que dio al idioma palabras como «neolengua» y «doblepensar».',
      fr: 'Le 8 juin 1949, George Orwell publie 1984, le roman sur Big Brother qui a donné à la langue des mots comme « novlangue » et « double pensée ».',
      de: 'Am 8. Juni 1949 veröffentlicht George Orwell 1984, den Roman über den Großen Bruder, der der Sprache Wörter wie „Neusprech“ und „Doppeldenk“ schenkte.',
    },
  },
  {
    year: 1954,
    title: { it: 'Esce La Compagnia dell’Anello', en: 'The Fellowship of the Ring is published', es: 'Se publica La Comunidad del Anillo', fr: 'Parution de La Communauté de l’Anneau', de: 'Die Gefährten erscheint' },
    text: {
      it: 'Il 29 luglio 1954 esce La Compagnia dell’Anello, il primo volume del Signore degli Anelli di J. R. R. Tolkien.',
      en: 'On 29 July 1954 The Fellowship of the Ring is published, the first volume of The Lord of the Rings by J. R. R. Tolkien.',
      es: 'El 29 de julio de 1954 sale La Comunidad del Anillo, primer volumen de El Señor de los Anillos de J. R. R. Tolkien.',
      fr: 'Le 29 juillet 1954 paraît La Communauté de l’Anneau, premier tome du Seigneur des anneaux de J. R. R. Tolkien.',
      de: 'Am 29. Juli 1954 erscheint Die Gefährten, der erste Band von Der Herr der Ringe von J. R. R. Tolkien.',
    },
  },
  {
    year: 1967,
    title: { it: 'Cent’anni di solitudine', en: 'One Hundred Years of Solitude', es: 'Cien años de soledad', fr: 'Cent ans de solitude', de: 'Hundert Jahre Einsamkeit' },
    text: {
      it: 'Nel 1967 Gabriel García Márquez pubblica a Buenos Aires Cent’anni di solitudine, la saga della famiglia Buendía nel villaggio immaginario di Macondo.',
      en: 'In 1967 Gabriel García Márquez publishes One Hundred Years of Solitude in Buenos Aires, the saga of the Buendía family in the imaginary village of Macondo.',
      es: 'En 1967 Gabriel García Márquez publica en Buenos Aires Cien años de soledad, la saga de la familia Buendía en el pueblo imaginario de Macondo.',
      fr: 'En 1967, Gabriel García Márquez publie à Buenos Aires Cent ans de solitude, la saga de la famille Buendía dans le village imaginaire de Macondo.',
      de: '1967 veröffentlicht Gabriel García Márquez in Buenos Aires Hundert Jahre Einsamkeit, die Saga der Familie Buendía im erfundenen Dorf Macondo.',
    },
  },
  {
    year: 1995,
    title: { it: 'Giornata mondiale del libro', en: 'World Book Day', es: 'Día Mundial del Libro', fr: 'Journée mondiale du livre', de: 'Welttag des Buches' },
    text: {
      it: 'Nel 1995 l’UNESCO sceglie il 23 aprile come Giornata mondiale del libro e del diritto d’autore, oggi celebrata in moltissimi paesi.',
      en: 'In 1995 UNESCO chooses 23 April as World Book and Copyright Day, now celebrated in many countries.',
      es: 'En 1995 la UNESCO elige el 23 de abril como Día Mundial del Libro y del Derecho de Autor, hoy celebrado en muchísimos países.',
      fr: 'En 1995, l’UNESCO choisit le 23 avril comme Journée mondiale du livre et du droit d’auteur, aujourd’hui célébrée dans de très nombreux pays.',
      de: '1995 wählt die UNESCO den 23. April zum Welttag des Buches und des Urheberrechts, der heute in sehr vielen Ländern gefeiert wird.',
    },
  },
  {
    year: 1997,
    title: { it: 'Esce Harry Potter', en: 'Harry Potter is published', es: 'Se publica Harry Potter', fr: 'Parution de Harry Potter', de: 'Harry Potter erscheint' },
    text: {
      it: 'Il 26 giugno 1997 esce nel Regno Unito Harry Potter e la pietra filosofale di J. K. Rowling: la tiratura iniziale è di poche centinaia di copie.',
      en: 'On 26 June 1997 Harry Potter and the Philosopher’s Stone by J. K. Rowling is published in the United Kingdom, with a first print run of only a few hundred copies.',
      es: 'El 26 de junio de 1997 sale en el Reino Unido Harry Potter y la piedra filosofal de J. K. Rowling, con una primera tirada de pocos cientos de ejemplares.',
      fr: 'Le 26 juin 1997 paraît au Royaume-Uni Harry Potter à l’école des sorciers de J. K. Rowling, avec un premier tirage de quelques centaines d’exemplaires seulement.',
      de: 'Am 26. Juni 1997 erscheint im Vereinigten Königreich Harry Potter und der Stein der Weisen von J. K. Rowling, mit einer ersten Auflage von nur wenigen hundert Exemplaren.',
    },
  },
];

export function pickFactOfTheDay(now: Date = new Date()): WorldFact {
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return WORLD_FACTS[dayOfYear % WORLD_FACTS.length];
}
