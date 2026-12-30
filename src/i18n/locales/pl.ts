const mines = (count: number) => (count === 1 ? "mina" : count < 5 ? "miny" : "min");

export const pl = {
  meta: {
    title: "Saper",
    description:
      "Saper w przeglądarce: losowe plansze na trzech poziomach trudności, rekordy czasu i sterowanie z klawiatury.",
  },
  title: "Saper",
  subtitle: "Odkryj wszystkie bezpieczne pola i nie trafiaj na minę.",
  author: "JYN, strona główna autora",
  authorUrl: "https://jyn.com.pl/",
  language: "Język",
  toLight: "Włącz jasny motyw",
  toDark: "Włącz ciemny motyw",
  rights: "Wszelkie prawa zastrzeżone.",
  newGame: "Nowa gra",
  modeFlag: "Tryb: stawianie flag",
  modeReveal: "Tryb: odkrywanie",
  levelPicker: {
    label: "Wybór planszy",
    random: "Losowa plansza",
    file: "Plansze z pliku",
    mines: (count: number) => `${count} min`,
  },
  levels: {
    "losowa-latwa": "Łatwy",
    "losowa-srednia": "Średni",
    "losowa-trudna": "Trudny",
    rozgrzewka: "Rozgrzewka",
    spacer: "Spacer",
    rachmistrz: "Pomyłka rachmistrza",
    bliznieta: "Bliźnięta",
    "za-plotem": "Za płotem",
    laka: "Łąka",
    ciasno: "Ciasno",
  } as Record<string, string>,
  status: {
    mines: "Miny",
    time: "Czas",
    record: (time: string) => `rekord ${time}`,
  },
  board: (width: number, height: number) => `Plansza ${width} na ${height}`,
  cell: {
    label: (x: number, y: number, state: string) => `Pole ${x}, ${y}: ${state}`,
    exploded: "mina, wybuch",
    markedMine: "mina oznaczona",
    mine: "mina",
    wrongFlag: "błędna flaga",
    flag: "flaga",
    adjacent: (count: number) => `${count} ${mines(count)} obok`,
    empty: "puste",
    hidden: "zakryte",
  },
  result: {
    won: "Wygrana!",
    time: (time: string) => `Czas: ${time}`,
    record: "Nowy rekord!",
    playAgain: "Zagraj jeszcze raz",
    lost: "Boom! Przegrana.",
    tryAgain: "Spróbuj jeszcze raz.",
  },
  help: {
    leftClick: "Lewy klik",
    reveals: "odkrywa pole",
    rightClick: "Prawy klik",
    or: "lub",
    flags: "stawia flagę",
    chord: "Klik w cyfrę odkrywa sąsiadów, gdy flagi się zgadzają",
    arrows: "poruszanie po planszy",
  },
};

export type Messages = typeof pl;
