// Страница «Об авторе». Цитаты взяты из текста книги на сайте (подлинник и перевод),
// библиография — со с. 2 издания 1995 года («Tidligere utgivelser»).
export const bibliography = [
  ['Skyggen av urfuglen', 'dikt', 1977],
  ['Etter oss, tegn', 'dikt', 1980],
  ['Forsvinningspunkt', 'dikt', 1981],
  ['René Char: Raseri og mysterium', 'gjendiktninger', 1985],
  ['Det tålmodige', 'dikt', 1987],
  ['Gravgaver', 'prosa', 1988],
  ['Søppelsolen', 'dikt', 1989],
  ['Nei, ikke det', 'historier', 1990],
  ['Fortæring', 'prosastykker', 1991],
  ['Avløsning', 'roman', 1993],
  ['Det verdiløse', 'dikt i utvalg', 1993],
  ['Vente og ikke se', 'historier', 1994],
  ['Stein og speil', 'mixtum compositum', 1995],
];

export const author = {
  ru: {
    title: 'Об авторе',
    lead: 'Тур Ульвен (1953–1995) — норвежский поэт и прозаик, один из самых точных стилистов норвежской литературы конца XX века.',
    sections: [
      {
        h: 'Поэт точности',
        p: [
          'Одни писатели держатся сюжета, его развития и развязки, другие — точности языка на уровне фразы и отдельного слова. Ульвен принадлежал ко вторым. Он начинал как поэт (первая книга, «Skyggen av urfuglen», вышла в 1977 году), а в конце 1980-х пришёл к собственной форме короткой прозы, где каждое описание доведено до предельной ясности.',
          'Его называют мастером «эстетики углубления»: внимание к детали, состоянию, слову у него таково, что мёртвый комар на подоконнике или куча гниющих груш становятся событием. Влияние Ульвена на следующие поколения норвежских писателей очень заметно.',
        ],
      },
      {
        h: '«Stein og speil»',
        p: [
          '«Камень и зеркало» — последняя книга Ульвена. Она вышла в издательстве Gyldendal в 1995 году, в год смерти автора, с подзаголовком mixtum compositum — «смешанный состав». Это 129 коротких фрагментов под четырьмя рубриками: «Выставка», «Концерт», «Представление» и «Интерлюдия». Среди них натюрморты, пейзажи, сны, диалоги, оперные дуэты, максимы и монологи.',
        ],
      },
      {
        h: 'Голоса книги',
        p: ['Ульвен бывает лаконичен, как автор максим:'],
        quote: 'Только тот, кто сам не празднует, слышит шум чужого праздника.',
        after: 'и лиричен:',
        quote2: 'Твоё имя, синие буквы на бумажной массе из мёртвых волокон, которые уже не поднять снова в деревья, шелестящих вдоль тропы, по которой мы шли…',
      },
      {
        h: 'Смерть и красота',
        p: ['Между ясностью, лирикой и мраком Ульвен всегда помнит о смерти и не доверяет утешительной красоте искусства:'],
        quote: 'Если бы настоящее горе было так же прекрасно и возвышенно, как горе в искусстве, как величественный реквием, и мы чувствовали бы боль не больше, чем звуки, льющиеся из инструментов, тогда мы жили бы в горе и разгуле. И не чуяли бы в себе вони заплесневелого цирка и гниющих зверинцев.',
      },
      {
        h: 'Мастер описания',
        p: ['Тленность и распад проходят через всю книгу — и описаны с кристальной точностью:'],
        quote: 'Почти пожар. Куча с испорченными яблоками и серыми грушами бродила и булькала от гниения так, что поднимался пар, и над ней в тёплом воздухе медленно дрожал маленький рой насекомых, чтобы ещё немного оттянуть смерть от холода.',
        after: 'Тур Ульвен умер в 1995 году, в сорок один год. Его книги продолжают жить.',
      },
    ],
    biblioTitle: 'Книги',
  },
  no: {
    title: 'Om forfatteren',
    lead: 'Tor Ulven (1953–1995) var en norsk lyriker og prosaforfatter, en av de mest presise stilistene i norsk litteratur på slutten av 1900-tallet.',
    sections: [
      {
        h: 'Presisjonens dikter',
        p: [
          'Noen forfattere er opptatt av handlingen, dens utvikling og avslutning, andre av språkets presisjon på setnings- og ordnivå. Ulven hørte til de siste. Han debuterte som lyriker med «Skyggen av urfuglen» i 1977 og fant på slutten av 1980-tallet sin egen form for kortprosa, der hver beskrivelse er drevet fram til ytterste klarhet.',
          'En død mygg i vinduskarmen eller en haug råtne pærer blir en hendelse hos Ulven. Hans innflytelse på senere norske forfattere er stor.',
        ],
      },
      {
        h: '«Stein og speil»',
        p: [
          '«Stein og speil» er Ulvens siste bok. Den kom ut på Gyldendal i 1995, samme år som forfatteren døde, med undertittelen mixtum compositum. Boken består av 129 korte tekster under fire overskrifter: Utstilling, Konsert, Forestilling og Mellomspill — stilleben, landskap, drømmer, dialoger, operaduetter, maksimer og monologer.',
        ],
      },
      {
        h: 'Bokens stemmer',
        p: ['Ulven kan være lakonisk som en moralist:'],
        quote: 'Bare den som ikke fester selv, kan høre ståket fra de andres fest.',
        after: 'og lyrisk:',
        quote2: 'Navnet ditt, blå bokstaver på papirets masse av døde fibre, som ikke kan reises opp igjen til trær, hvislende langsmed stien vi fulgte …',
      },
      {
        h: 'Død og skjønnhet',
        p: ['Mellom klarhet, lyrikk og mørke er døden alltid til stede, og kunstens trøstende skjønnhet blir aldri helt trodd:'],
        quote: 'Hvis den virkelige sorgen var like vakker og opphøyd som kunstens, som et storslagent rekviem, og vi ikke kjente mer av smerten enn tonene som flyter ut av instrumentene, da skulle vi leve et liv i sorg og svir. Og ikke kjenne stanken av muggent sirkus og råtnende dyrehaver i oss.',
      },
      {
        h: 'Beskrivelsens mester',
        p: ['Forgjengelighet og forfall går gjennom hele boken — beskrevet med krystallklar presisjon:'],
        quote: 'Nesten brann. Røysa med de ødelagte eplene og gråpærene gjæret og putret av forråtnelse så dampen slo opp, og en liten sverm av insekter vibrerte sakte i varmluften over for å utsette kuldedøden enda litt.',
        after: 'Tor Ulven døde i 1995, 41 år gammel. Bøkene hans lever videre.',
      },
    ],
    biblioTitle: 'Bøker',
  },
};
