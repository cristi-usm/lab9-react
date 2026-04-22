export const stareInitiala = {
  utilizator: "",
  intrebari: [],
  indexCurent: 0,
  raspunsuri: [],
  scor: 0,
  streak: 0,
  maxStreak: 0,
  finalizat: false,
  timpPerIntrebare: 10
};

export function quizReducer(stare, actiune) {
  switch (actiune.tip) {

    case "START_QUIZ": {
      return {
        ...stareInitiala,
        utilizator: actiune.payload.utilizator,
        intrebari: actiune.payload.intrebari,
        timpPerIntrebare: actiune.payload.timp
      };
    }

    case "ANSWER_QUESTION": {
      if (stare.finalizat) return stare;

      const intrebare = stare.intrebari[stare.indexCurent];
      if (!intrebare) return stare;

      const corect =
        actiune.payload !== null &&
        intrebare.raspunsCorect === actiune.payload;

      const streakNou = corect ? stare.streak + 1 : 0;

      const raspunsNou = {
        intrebare: intrebare.intrebare,
        raspunsDat: actiune.payload,
        raspunsCorect: intrebare.raspunsCorect,
        categorie: intrebare.categorie,
        corect
      };

      const indexNou = stare.indexCurent + 1;

      return {
        ...stare,
        scor: corect ? stare.scor + 1 : stare.scor,
        streak: streakNou,
        maxStreak: Math.max(stare.maxStreak, streakNou),
        raspunsuri: [...stare.raspunsuri, raspunsNou],
        indexCurent: indexNou,
        finalizat: indexNou >= stare.intrebari.length
      };
    }

    case "RESET": {
      return stareInitiala;
    }

    default:
      return stare;
  }
}