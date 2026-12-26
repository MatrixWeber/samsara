// Alle Inhalte. Eine Handlung ist [Text, Folge, [Anhaftung, Unruhe, Klarheit, Gleichmut], öffnendes Muster?].
// Handlungen mit öffnendem Muster erscheinen erst, wenn dieses Muster ausgeprägt ist.

export const MUSTER = ['anhaftung', 'unruhe', 'klarheit', 'gleichmut'];
export const MUSTERNAMEN = { anhaftung: 'Anhaftung', unruhe: 'Unruhe', klarheit: 'Klarheit', gleichmut: 'Gleichmut' };
export const THEMEN = ['Begehren', 'Macht', 'Mitgefühl', 'Verlust', 'Loslassen'];

// Färbung einer Situation: je Thema ein Satz pro vorherrschendem Muster.
export const STIMMEN = [
    {
        anhaftung: 'Etwas in dir hat schon beschlossen, dass es deins ist.',
        unruhe: 'Deine Hände suchen etwas zu tun.',
        klarheit: 'Du merkst, wie der Wunsch kommt, noch bevor er Worte hat.',
        gleichmut: 'Der Wunsch ist da. Er drängt nicht.',
    },
    {
        anhaftung: 'Du spürst, wie gut es in der Hand liegt.',
        unruhe: 'Am liebsten wäre es schon entschieden.',
        klarheit: 'Du siehst, wer gerade wen ansieht.',
        gleichmut: 'Alle warten. Du hast trotzdem Zeit.',
    },
    {
        anhaftung: 'Ein Teil von dir möchte, dass es ohne dich nicht geht.',
        unruhe: 'Eigentlich müsstest du längst woanders sein.',
        klarheit: 'Du erkennst etwas von dir in diesem Gesicht.',
        gleichmut: 'Du musst daran nichts sofort ändern.',
    },
    {
        anhaftung: 'Du zählst, was noch da ist.',
        unruhe: 'Stille wäre jetzt schwer auszuhalten.',
        klarheit: 'Du weißt, was fehlt, und kannst es benennen.',
        gleichmut: 'Es tut weh, und daneben ist noch Platz.',
    },
    {
        anhaftung: 'Deine Finger schließen sich, bevor du darüber nachdenkst.',
        unruhe: 'In Gedanken bist du schon beim Danach.',
        klarheit: 'Du siehst, wie lange du das schon trägst.',
        gleichmut: 'Nichts daran eilt.',
    },
];

// Was aus dem vorigen Leben in die Ausgangslage mitgeht.
export const ERBE = {
    anhaftung: 'Etwas greift hier schon nach Dingen, bevor es ihre Namen kennt.',
    unruhe: 'Etwas ist hier schon unterwegs, bevor es ein Ziel hat.',
    klarheit: 'Etwas schaut hier schon genau hin, bevor es etwas versteht.',
    gleichmut: 'Etwas ist hier schon still, bevor es einen Grund dafür gibt.',
};

export const MENSCHEN = [
    {
        id: 'marlene', name: 'Marlene', muster: 'anhaftung',
        lage: 'Marlene wächst in einem Gasthaus an der Passstraße auf. Jeder Stuhl hat eine Geschichte, und jede wird immer wieder erzählt, damit nichts verloren geht.',
        situationen: [
            {
                text: 'Ein Gast bleibt den ganzen Sommer. Im September sagt er, dass er weiterzieht. Er fragt nicht, ob du mitkommst.',
                handlungen: [
                    ['Ihm für den Winter ein Zimmer anbieten, ohne Miete.', 'Er bleibt bis November. Du achtest auf jedes Geräusch seiner Koffer.', [3, 1, 0, -1]],
                    ['Ihm sagen, dass du ihn gern hierbehalten würdest.', 'Er schweigt lange. Dann packt er, und ihr wisst beide, was war.', [0, -1, 2, 1]],
                    ['Die Küche übernehmen und bis zur Abreise zu tun haben.', 'Als du wieder in die Stube kommst, ist der Tisch am Fenster neu gedeckt.', [0, 3, -1, 0]],
                    ['Den letzten Abend mit ihm verbringen und nicht nach dem Winter fragen.', 'Der Abend wird lang. Am Morgen fehlt er dir, und der Kaffee ist heiß.', [-2, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Die Eltern geben dir die Schlüssel. Dein Bruder hat zehn Jahre mitgearbeitet. Er gratuliert dir und sieht dabei die Schlüssel an.',
                handlungen: [
                    ['Ihm sofort die Hälfte versprechen, damit Ruhe ist.', 'Er nickt. Was genau die Hälfte ist, bleibt noch jahrelang offen.', [-1, 3, -1, 0]],
                    ['Ihn fragen, was er sich vorgestellt hatte.', 'Es wird ein unbequemes Gespräch. Danach steht mehr im Raum als vorher.', [-1, 0, 2, 1]],
                    ['Die Schlüssel einstecken. Einer muss das Haus zusammenhalten.', 'Das Haus läuft. Dein Bruder klopft jetzt an, bevor er ins Büro kommt.', [3, 0, 0, -1]],
                    ['Die Schlüssel auf den Tisch legen und abwarten, was geschieht.', 'Lange nimmt sie niemand. Zum ersten Mal reden alle am selben Tisch.', [-2, -1, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Im Schneesturm steht eine Familie vor der Tür, die nicht zahlen kann. Das Haus ist voll. Frei ist nur das Zimmer deiner Großmutter, das du nie vermietest.',
                handlungen: [
                    ['Das Zimmer öffnen und dabei merken, wie schwer es dir fällt.', 'Die Kinder schlafen unter der alten Decke. Du liegst lange wach.', [-2, 0, 2, 1]],
                    ['Decken in der Gaststube verteilen und das Zimmer nicht erwähnen.', 'Alle haben es warm. Oben bleibt eine Tür geschlossen, von der nur du weißt.', [3, 0, 1, -1]],
                    ['Im Tal anrufen, bis jemand anderes sie aufnimmt.', 'Nach neun Anrufen findet sich ein Bett. Die Familie fährt wieder in den Schnee.', [1, 3, -1, 0]],
                    ['Das Zimmer öffnen und dich zu ihnen setzen.', 'Die Kinder fragen, wem das Bild an der Wand gehört. Du erzählst, und es ist nur eine Geschichte.', [-2, -2, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Ein Brand zerstört die alte Stube. Niemand ist verletzt. Das Gästebuch mit achtzig Jahren Einträgen ist verbrannt.',
                handlungen: [
                    ['Noch in derselben Woche mit dem Neubau beginnen.', 'Im Frühjahr steht die Stube. An den Geruch von Rauch erinnerst du dich erst Jahre später.', [0, 3, -1, 0]],
                    ['Stammgäste anschreiben und das Buch Eintrag für Eintrag nachbilden.', 'Das neue Buch wird dick. An manchen Stellen weißt du nicht mehr, was wirklich dort stand.', [3, 1, 0, -1]],
                    ['Die Asche durchsehen, bis du weißt, was weg ist.', 'Eine Türklinke ist geblieben. Alles andere kannst du jetzt aufzählen.', [0, -2, 2, 1]],
                    ['Ein leeres Buch auslegen und nichts dazu erklären.', 'Die erste Eintragung lautet: „Schöne Aussicht.“', [-2, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Deine Tochter will das Gasthaus nicht. Ein Käufer möchte Ferienwohnungen daraus machen. Deine Knie sagen dir jeden Morgen, dass es Zeit wird.',
                handlungen: [
                    ['Der Tochter von den Großeltern erzählen, bis sie es sich noch einmal überlegt.', 'Sie übernimmt für ein Jahr. Ihr sprecht viel über das Haus und wenig über sie.', [3, 1, -1, -1]],
                    ['Mit ihr durch alle Räume gehen und dann verkaufen.', 'In der Küche lacht ihr. Auf der Treppe ist es still. Den Vertrag unterschreibst du allein.', [-2, -1, 2, 1]],
                    ['Schnell verkaufen und am selben Tag abreisen.', 'Unten im Tal fällt dir auf, dass du den Schlüssel noch in der Tasche hast.', [-1, 3, -1, 0]],
                    ['Den Käufer selbst entscheiden lassen, was aus den Stühlen wird.', 'Zwei behält er. Einen nimmt ein Wanderer mit, der die Geschichte dazu nicht kennt.', [-3, -1, 1, 2], 'klarheit'],
                ],
            },
        ],
    },
    {
        id: 'ines', name: 'Ines', muster: 'anhaftung',
        lage: 'Ines hat eine Stimme, nach der sich Menschen umdrehen. Früh lernt sie, wie sich ein Raum anfühlt, der zuhört, und wie einer, der es nicht tut.',
        situationen: [
            {
                text: 'Nach dem ersten großen Auftritt will man dich wieder hören, aber genau so wie an diesem Abend: dasselbe Kleid, dieselben Lieder.',
                handlungen: [
                    ['Den Abend bis in jede Geste wiederholen.', 'Der Beifall kommt an derselben Stelle. Du wartest schon vorher darauf.', [3, 1, -1, -1]],
                    ['Zusagen und offen sagen, dass es anders klingen wird.', 'Ein paar Plätze bleiben leer. Du hörst dich an diesem Abend selbst.', [-1, 0, 2, 1]],
                    ['Jeden anderen Auftritt annehmen, der angeboten wird.', 'Du singst in elf Städten. An die Namen der Säle erinnerst du dich nicht.', [1, 3, -1, 0]],
                    ['Ein Jahr lang nur dort singen, wo niemand dich kennt.', 'In einer Schulaula hustet jemand durch das ganze Lied. Du singst es zu Ende.', [-2, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Du sollst entscheiden, wer im Ensemble das Solo bekommt. Die Jüngste singt es besser als du.',
                handlungen: [
                    ['Eine Abstimmung ansetzen, damit es nicht an dir liegt.', 'Das Ergebnis ist knapp. Alle fragen dich, was du gewählt hast.', [0, 3, -1, 0]],
                    ['Ihr das Solo geben und sagen, dass es dir schwerfällt.', 'Sie weiß nicht, wohin mit den Augen. Dann beginnt die Probe.', [-2, 0, 2, 1]],
                    ['Es selbst singen. Das Publikum kommt deinetwegen.', 'Das Publikum kommt. Die Jüngste singt in der zweiten Reihe jedes Wort mit.', [3, 0, 1, -1]],
                    ['Es ihr geben und während des Solos im Saal sitzen.', 'Von hier unten hast du das Stück noch nie gehört.', [-2, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Eine frühere Freundin bittet dich, bei der Beerdigung ihres Vaters zu singen. Ihr habt seit Jahren kaum gesprochen. An dem Tag hast du ein wichtiges Vorsingen.',
                handlungen: [
                    ['Eine Aufnahme schicken und Blumen dazu.', 'Sie bedankt sich mit einer Karte. Das Vorsingen verläuft durchschnittlich.', [1, 3, -1, 0]],
                    ['Hinfahren und so singen, dass es niemand vergisst.', 'Alle sprechen dich darauf an. Deine Freundin steht am Rand und nickt.', [3, 0, 0, -1]],
                    ['Hinfahren und sie vorher fragen, was ihr Vater gern gehört hat.', 'Es ist ein albernes Lied über eine Ziege. Du singst es ernst.', [-1, -1, 2, 1]],
                    ['Hinfahren und nur mitsingen, wenn alle singen.', 'Im gemeinsamen Klang ist deine Stimme kaum zu finden. Ihr geht nebeneinander hinaus.', [-3, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Nach einer Krankheit kehrt die Höhe deiner Stimme nicht zurück. Der Arzt ist freundlich und sieht auf seine Unterlagen.',
                handlungen: [
                    ['Die alten Aufnahmen hören und danach üben, jeden Tag.', 'An manchen Tagen bist du fast dort. „Fast“ wird ein häufiges Wort.', [3, 1, 0, -1]],
                    ['Dir die neue Stimme anhören, ohne sie zu vergleichen, so gut es geht.', 'Es geht nicht immer. Sie ist rauer und kennt andere Lieder.', [-1, -1, 2, 1]],
                    ['Eine Tournee organisieren, bei der andere singen.', 'Der Plan hat vierzig Seiten. Zum Singen bleibt keine Zeit, und das kommt dir gelegen.', [0, 3, 0, -1]],
                    ['Eine Zeit lang gar nicht singen und schauen, was dann da ist.', 'Es wird stiller, als du dachtest. Im März pfeifst du beim Abwasch.', [-2, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Ein Archiv möchte deine Kleider, Briefe und Aufnahmen. Man bittet dich, auszuwählen, wie man sich an dich erinnern soll.',
                handlungen: [
                    ['Alles auf einmal abgeben, ohne es noch einmal anzusehen.', 'Der Schrank ist leer. Nachts fällt dir ein Brief ein, der dabei gewesen sein muss.', [-1, 3, -1, 0]],
                    ['Alles durchsehen, auch die Verrisse, und beides hingeben.', 'Die Archivarin fragt, ob du sicher bist. Du sagst, es sei beides passiert.', [-2, 0, 2, 1]],
                    ['Die besten Stücke auswählen und Begleittexte dazu schreiben.', 'Die Vitrine wird schön. Du besuchst sie öfter, als du zugibst.', [3, 0, 0, -1]],
                    ['Das Archiv auswählen lassen.', 'Sie nehmen ein Notenblatt mit einem Kaffeefleck. Du hättest es weggeworfen.', [-3, -1, 1, 2], 'gleichmut'],
                ],
            },
        ],
    },
    {
        id: 'jonas', name: 'Jonas', muster: 'unruhe',
        lage: 'Jonas zieht als Kind sieben Mal um. Später baut er Hallen auf, jede Woche in einer anderen Stadt. Seine Tasche packt er in vier Minuten.',
        situationen: [
            {
                text: 'In einer Hafenstadt lernst du jemanden kennen. Am Freitag fragt dich dieser Mensch, ob du am Montag noch da bist. Die nächste Baustelle wartet.',
                handlungen: [
                    ['Sagen, dass du dich meldest, und den Frühzug nehmen.', 'Auf der Fahrt schreibst du drei Nachrichten. Du schickst eine davon ab, sie ist die kürzeste.', [0, 3, -1, 0]],
                    ['Kündigen und bleiben, gleich am Freitag.', 'Der Montag ist schön. Ab Mittwoch fragst du täglich, ob alles in Ordnung ist.', [3, 1, -1, -1]],
                    ['Sagen, dass du nicht weißt, wie man bleibt.', 'Das ist keine Antwort auf die Frage. Ihr geht trotzdem noch einmal um den Hafen.', [0, -1, 2, 1]],
                    ['Bis Montag bleiben und am Montag weitersehen.', 'Es regnet das ganze Wochenende. Keiner von euch plant etwas.', [-1, -2, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Du wirst Vorarbeiter. Am ersten Tag verlangt der Bauherr, dass die Halle zwei Tage früher steht. Die Leute sehen dich an.',
                handlungen: [
                    ['Beweisen, dass es mit dir geht.', 'Es geht. Von da an gilt der frühere Termin als normal.', [3, 1, -1, -1]],
                    ['Vorrechnen, was zwei Tage weniger bedeuten, und dann schweigen.', 'Der Bauherr telefoniert draußen. Am Ende wird es ein Tag.', [0, -1, 2, 1]],
                    ['Selbst mit anpacken, am schnellsten von allen.', 'Die Halle steht. Wer sie geleitet hat, kann danach niemand genau sagen.', [0, 3, 0, -1]],
                    ['Die Leute fragen, bevor du ihm antwortest.', 'Der Älteste sagt Nein. Du gibst sein Nein weiter und stehst daneben.', [-2, -1, 2, 1], 'klarheit'],
                ],
            },
            {
                text: 'Ein Kollege sitzt abends allein im Bauwagen. Er sagt, es sei nichts. Seine Hände zittern.',
                handlungen: [
                    ['Dich dazusetzen und sagen, was du siehst.', 'Er antwortet nicht gleich. Dann erzählt er von seinem Sohn.', [0, -2, 2, 1]],
                    ['Einen Witz machen und ihn mit in die Kneipe nehmen.', 'Ihr lacht viel. Am Morgen ist er vor allen anderen auf dem Gerüst.', [0, 3, -1, 0]],
                    ['Ab jetzt jeden Abend nach ihm sehen.', 'Nach zwei Wochen sagt er, es gehe wieder. Du kommst weiterhin.', [3, 1, 0, -1]],
                    ['Dich dazusetzen und nichts sagen.', 'Ihr hört den Regen auf dem Blech. Irgendwann schiebt er dir die Thermoskanne hin.', [-1, -2, 0, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Dein Vater stirbt, während du auf Montage bist. Du erfährst es zwischen zwei Schichten.',
                handlungen: [
                    ['Die Schicht noch zu Ende bringen.', 'Jede Schraube sitzt. Am Abend weißt du nicht, wie du ins Zimmer gekommen bist.', [0, 3, 0, -1]],
                    ['Seine Werkstatt übernehmen und alles so lassen, wie es war.', 'Du zahlst Miete für einen Raum, in dem niemand arbeitet. Der Kalender zeigt weiter den Mai.', [3, 0, -1, 0]],
                    ['Das Werkzeug hinlegen und es jemandem sagen.', 'Der Satz klingt fremd. Jemand holt dir einen Stuhl.', [0, -2, 2, 1]],
                    ['Zu Fuß zum Bahnhof gehen, auch wenn es weit ist.', 'Zwei Stunden lang geschieht nichts anderes, als dass du gehst und er tot ist.', [-1, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Dein Rücken macht nicht mehr mit. Man bietet dir einen Platz im Büro an, immer am selben Schreibtisch, mit Blick auf den Hof.',
                handlungen: [
                    ['Ablehnen und noch einmal ganz neu anfangen, woanders.', 'Die neue Stadt hat auch einen Hof. Du kennst ihn nach einer Woche.', [0, 3, -1, 0]],
                    ['Zusagen und die gepackte Tasche unter den Tisch stellen.', 'Sie steht dort elf Jahre. Manchmal stößt du mit dem Fuß dagegen.', [3, 1, 1, -1]],
                    ['Zusagen und die Tasche auspacken.', 'Unten liegt eine Fahrkarte, die du nie benutzt hast. Den Rest räumst du ins Regal.', [-2, -2, 2, 1]],
                    ['Eine Weile am Fenster sitzen, bevor du antwortest.', 'Im Hof wird ein Lastwagen beladen. Er fährt ab, und du siehst ihm nach.', [-1, -3, 1, 2], 'gleichmut'],
                ],
            },
        ],
    },
    {
        id: 'samira', name: 'Samira', muster: 'unruhe',
        lage: 'Samira ist das Kind, das man schickt, wenn es schnell gehen muss. Später arbeitet sie in der Notaufnahme. Dort fällt nicht auf, dass sie nie sitzt.',
        situationen: [
            {
                text: 'Du könntest eine Stelle auf dem Land bekommen: kleine Praxis, Garten, feste Zeiten. Du hast dir das oft ausgemalt. Jetzt liegt der Vertrag vor dir.',
                handlungen: [
                    ['Unterschreiben und den Garten schon vor dem Umzug planen.', 'Der Garten auf dem Papier ist vollkommen. Der echte hat Schnecken.', [3, 1, -1, 0]],
                    ['Dir eingestehen, dass du Angst vor den ruhigen Abenden hast.', 'Der Vertrag liegt noch drei Tage da. Du liest ihn jetzt anders.', [-1, -1, 2, 1]],
                    ['Erst noch die Schichten übernehmen, die gerade offen sind.', 'Es sind immer welche offen. Die Praxis nimmt jemand anderen.', [0, 3, -1, 0]],
                    ['Hinfahren und einen Abend lang dort sitzen.', 'Um neun ist es dunkel. Ein Hund bellt, dann nicht mehr.', [-1, -2, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Du leitest jetzt die Schicht. Ein junger Arzt hat eine falsche Dosis verordnet, dir ist es rechtzeitig aufgefallen. Außer euch weiß es niemand.',
                handlungen: [
                    ['Es korrigieren und weitermachen, der Flur ist voll.', 'Dem Patienten geht es gut. Der junge Arzt sieht dich den ganzen Abend von der Seite an.', [0, 3, -1, 0]],
                    ['Ab jetzt jede seiner Verordnungen selbst prüfen.', 'Es passiert kein Fehler mehr. Er fragt dich inzwischen auch, wann er Pause machen darf.', [3, 1, 0, -1]],
                    ['Mit ihm die Tür schließen und den Hergang durchgehen.', 'Es dauert zwölf Minuten. Einen Teil des Fehlers findet ihr im Dienstplan, den du geschrieben hast.', [-1, -1, 3, 0]],
                    ['Ihn den Fehler in der Runde selbst berichten lassen und danebenstehen.', 'Seine Stimme trägt nicht ganz. Danach erzählen zwei andere von ihren.', [-2, -1, 2, 2], 'klarheit'],
                ],
            },
            {
                text: 'Eine alte Frau kommt jede Woche in die Notaufnahme. Ihr fehlt medizinisch nichts. Heute hält sie deine Hand fest.',
                handlungen: [
                    ['Ihr deine private Nummer geben.', 'Sie ruft an, sonntags, dann auch mittwochs. Du gehst jedes Mal ran.', [3, 1, 0, -1]],
                    ['Ihr einen Termin beim Sozialdienst besorgen und weitergehen.', 'Der Termin ist in sechs Wochen. Deine Hand ist noch warm, als du den nächsten Vorhang öffnest.', [0, 3, 0, 0]],
                    ['Fünf Minuten sitzen bleiben und ihr sagen, dass es fünf sind.', 'Sie erzählt schnell. Nach fünf Minuten lässt sie selbst los.', [-1, -2, 2, 1]],
                    ['Die Hand halten, bis eine von euch loslässt.', 'Im Flur ruft jemand deinen Namen. Es übernimmt ein anderer.', [-1, -3, 0, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Nach einem langen Dienst verlässt dich dein Partner. Er sagt, er habe es dir dreimal angekündigt. Du erinnerst dich an keines davon.',
                handlungen: [
                    ['Die drei Male suchen, bis du sie findest.', 'Beim zweiten standest du mit dem Mantel in der Tür. Du siehst es jetzt vor dir.', [0, -1, 3, 0]],
                    ['Für die nächsten vier Wochenenden Dienste eintragen.', 'Der Plan ist voll. Zu Hause steht noch seine Tasse in der Spüle, ein paar Tage lang.', [0, 3, -1, 0]],
                    ['Versprechen, dass sich ab morgen alles ändert.', 'Er hört zu. Dann sagt er, das sei das vierte Mal, diesmal von dir.', [3, 1, -1, -1]],
                    ['Ihn gehen lassen und dich auf den Boden im Flur setzen.', 'Die Fliesen sind kalt. Du sitzt, bis das Licht im Treppenhaus ausgeht, und dann noch etwas.', [-2, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Am letzten Arbeitstag bekommst du Blumen. Um sechs endet die Schicht. Um halb sechs kommen vier Verletzte.',
                handlungen: [
                    ['Bis zum Ende bleiben, bis alle versorgt sind.', 'Es wird zwei Uhr. Die Blumen stehen in einem Messbecher, und jemand fragt, ob du morgen kommst.', [2, 2, 0, -1]],
                    ['Die Blumen nehmen und durch den Hinterausgang gehen.', 'Du gehst schnell. An der Ampel merkst du, dass du noch den Kittel trägst.', [-1, 3, -1, 0]],
                    ['Übergeben, was du weißt, und um sechs gehen.', 'Die Übergabe ist genau. An der Tür drehst du dich um, und alle haben zu tun.', [-2, -1, 2, 1]],
                    ['Um sechs gehen und dich draußen auf die Bank setzen.', 'Ein Wagen fährt vor, dann ein zweiter. Du siehst zu, wie sie dich nicht brauchen.', [-2, -3, 1, 2], 'gleichmut'],
                ],
            },
        ],
    },
    {
        id: 'vera', name: 'Vera', muster: 'klarheit',
        lage: 'Vera sieht als Kind den Riss in der Tasse, bevor sie bricht. Später prüft sie Brücken. Man holt sie, wenn etwas nicht stimmt, und selten, wenn gefeiert wird.',
        situationen: [
            {
                text: 'Du verliebst dich. Nach wenigen Wochen siehst du ziemlich genau, woran es scheitern könnte.',
                handlungen: [
                    ['Es ihm sagen, wie du es siehst.', 'Er fragt, ob das ein Gutachten sei. Dann fragt er, was du dir wünschst.', [0, -1, 2, 0]],
                    ['Alles so einrichten, dass genau das nicht passiert.', 'Es passiert nicht. Ihr habt für vieles eine Regel.', [3, 1, 0, -1]],
                    ['Dich zurückziehen, bevor es wehtut.', 'Du behältst recht, denn so lässt sich nichts widerlegen.', [0, 3, 0, -1]],
                    ['Es wissen und trotzdem zum Essen gehen.', 'Er kommt zu spät und hat eine Melone dabei. Damit hattest du nicht gerechnet.', [-1, -2, 1, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Dein Bericht kann eine Brücke sperren, von der ein ganzes Tal lebt. Der Schaden ist da. Wie lange sie noch hält, weiß niemand, auch du nicht.',
                handlungen: [
                    ['Weitere Messungen anfordern und die Entscheidung vertagen.', 'Die Messungen laufen. Jeden Morgen fahren Busse über die Brücke, und du kennst den Fahrplan.', [0, 3, 0, -1]],
                    ['Sperren und ins Tal fahren, um es dort selbst zu sagen.', 'Niemand bietet dir einen Stuhl an. Eine Frau will genau wissen, was du gesehen hast.', [-1, -1, 2, 1]],
                    ['Sperren und keine Rückfragen zulassen. Du hast gemessen.', 'Die Brücke ist zu. Dein Name fällt im Tal noch lange, ohne Vornamen.', [3, 0, 1, -2]],
                    ['In den Bericht schreiben, was du nicht weißt, und trotzdem sperren.', 'Der Satz wird gegen dich verwendet. Du würdest ihn wieder schreiben.', [-2, -1, 2, 2], 'klarheit'],
                ],
            },
            {
                text: 'Eine Kollegin hat einen Riss übersehen. Sie weint in deinem Büro. Du hättest ihn gesehen, und das weiß sie.',
                handlungen: [
                    ['Ihr erklären, woran man ihn erkennt.', 'Deine Erklärung stimmt. Sie schreibt mit und sieht dich nicht an.', [2, 1, 1, -1]],
                    ['Ihr von dem Riss erzählen, den du einmal übersehen hast.', 'Du hast das noch niemandem erzählt. Sie hört auf zu weinen und fragt nach dem Jahr.', [-2, 0, 2, 1]],
                    ['Ihr freigeben und den Fall selbst abschließen.', 'Abends ist alles erledigt. Ihr Schreibtisch sieht aus, als wäre nichts gewesen.', [1, 3, -1, 0]],
                    ['Nichts richtigstellen und warten, bis sie wieder spricht.', 'Das Telefon klingelt, und du lässt es klingeln.', [-1, -2, 1, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Deine Mutter erkennt dich nicht mehr. Sie hält dich für eine Frau von früher, mit der sie sich gut verstanden hat.',
                handlungen: [
                    ['Sie jedes Mal berichtigen, freundlich.', 'Für einen Moment stimmt es wieder. Dann fragt sie, ob du den Zug noch erreichst.', [3, 0, 0, -1]],
                    ['Seltener kommen und die Pflege gut organisieren.', 'Die Akte ist lückenlos. Unter „Besuche“ steht ein Strich.', [0, 3, 0, -1]],
                    ['Sie fragen, wer diese Frau war.', 'Ihr habt zusammen Kirschen gestohlen. Von deiner Mutter wusstest du das nicht.', [-2, -1, 2, 1]],
                    ['An diesem Nachmittag die andere Frau sein.', 'Ihr lacht über jemanden namens Otto. Auf dem Heimweg weinst du, und beides ist wahr.', [-3, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Deine erste Brücke wird abgerissen. Sie ist nicht kaputt, sie wird nur nicht mehr gebraucht. Man lädt dich ein, zuzusehen.',
                handlungen: [
                    ['Ein Gegengutachten schreiben.', 'Es ist tadellos. Der Abriss verschiebt sich um ein halbes Jahr.', [3, 1, 0, -1]],
                    ['Hinfahren und zusehen, bis das Mittelstück unten ist.', 'Es dauert länger, als du berechnet hättest. Danach sieht man den Fluss.', [-2, -1, 2, 1]],
                    ['Absagen, du hast an dem Tag einen anderen Termin.', 'Der andere Termin ist kurz. Um elf siehst du auf die Uhr.', [0, 3, 0, 0]],
                    ['Nicht hinfahren, weil es auch ohne dich geschieht.', 'Um elf gießt du die Pflanzen. Später fragst du dich kurz, ob es laut war.', [-2, -2, 0, 3], 'klarheit'],
                ],
            },
        ],
    },
    {
        id: 'emil', name: 'Emil', muster: 'klarheit',
        lage: 'Emil ist das jüngste von fünf Kindern und hört am Tisch, was niemand sagt. Später dolmetscht er. Er verleiht seine Stimme an Leute, die sich nicht verstehen.',
        situationen: [
            {
                text: 'Du willst seit Langem ein eigenes Buch schreiben. Eine berühmte Autorin bietet dir an, stattdessen ihres zu übersetzen.',
                handlungen: [
                    ['Annehmen und das eigene Buch nachts schreiben.', 'Nachts schreibst du in ihrem Tonfall. Du merkst es nach hundert Seiten.', [1, 3, 0, -1]],
                    ['Ablehnen und sagen, dass du auf dein eigenes wartest.', 'Sie wünscht dir Glück. Zu Hause liegt das Heft, und jetzt gibt es keinen anderen Grund mehr.', [0, -1, 2, 1]],
                    ['Annehmen. Dein Name steht dann neben ihrem.', 'Er steht dort, kleiner. Du prüfst in jeder Buchhandlung, wie das Buch liegt.', [3, 0, -1, -1]],
                    ['Drei Sätze ins eigene Heft schreiben, bevor du antwortest.', 'Der dritte ist gut. Was du ihr antwortest, ist danach nicht mehr so wichtig.', [-2, -2, 2, 2], 'klarheit'],
                ],
            },
            {
                text: 'Bei einer Verhandlung sagt ein Minister etwas, das den Raum kippen könnte. Nur du hast es verstanden. Alle warten auf deine Übersetzung.',
                handlungen: [
                    ['Es milder übersetzen.', 'Die Verhandlung geht weiter. Du weißt als Einziger, worauf sie jetzt steht.', [3, 0, 1, -1]],
                    ['Es genau so übersetzen, wie er es gesagt hat.', 'Stühle rücken. Jemand geht hinaus, und nach einer Stunde kommt er zurück.', [-1, -1, 2, 1]],
                    ['Um eine Pause bitten, die Technik mache Probleme.', 'In der Pause redet jeder mit jedem. Danach sagt der Minister den Satz noch einmal.', [0, 3, 0, 0]],
                    ['Ihn fragen, ob er das so gesagt haben möchte.', 'Er sieht dich zum ersten Mal an. Dann sagt er es selbst, langsamer.', [-2, -1, 2, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Du dolmetschst für einen Mann, der um Asyl bittet. Seine Geschichte hat eine Lücke. Du ahnst, was darin liegt, und die Beamtin fragt nicht danach.',
                handlungen: [
                    ['Übersetzen, was gesagt wurde, und schnell zum nächsten Termin.', 'Im Protokoll steht die Lücke als Absatz. Am Nachmittag hast du noch vier Gespräche.', [0, 3, 0, -1]],
                    ['Ihm nach dem Gespräch deine Hilfe anbieten, bei allem.', 'Er nimmt sie an. Bald sprichst du für ihn auch dort, wo er selbst sprechen könnte.', [3, 1, 0, -1]],
                    ['Laut sagen, dass an dieser Stelle eine Pause war.', 'Die Beamtin legt den Stift hin. Der Mann schaut auf den Tisch und redet weiter.', [-1, -1, 2, 1]],
                    ['Die Pause so lange stehen lassen, wie er sie gelassen hat.', 'Es sind acht Sekunden. Niemand im Raum tut so, als wären sie nicht da.', [-1, -2, 1, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Dein ältester Bruder bricht den Kontakt ab. In seinem Brief steht, du hättest immer alles gewusst und nie etwas gesagt.',
                handlungen: [
                    ['Den Brief so oft lesen, bis du jeden Satz widerlegen kannst.', 'Du kannst ihn auswendig. Einen Satz lässt du beim Aufsagen aus.', [3, 1, 0, -1]],
                    ['Ihm schreiben, dass er damit recht hat.', 'Es kommt keine Antwort. Du hast den Brief trotzdem abgeschickt.', [-1, -1, 3, 1]],
                    ['Einen Auftrag im Ausland annehmen.', 'Dort nennt dich niemand Bruder. In der neuen Sprache gibt es dafür zwei Wörter.', [0, 3, -1, 0]],
                    ['Den Brief hinlegen und ihm sein Schweigen lassen.', 'Zu Weihnachten bleibt ein Platz frei. Ihr esst, und jemand erwähnt ihn.', [-2, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Du verlierst nach und nach dein Gehör. In den Kabinen sitzen jetzt andere. Eine junge Dolmetscherin bittet dich um deine Wörterlisten aus vierzig Jahren.',
                handlungen: [
                    ['Ihr die Listen geben und auf die Fehler darin hinweisen.', 'Es sind mehr, als du dachtest. Sie markiert einige als „schön falsch“.', [-2, -1, 2, 1]],
                    ['Ihr sagen, dass sie noch nicht fertig sind.', 'Du arbeitest weiter daran. Es kommen Wörter hinzu, die niemand mehr benutzt.', [3, 1, -1, -1]],
                    ['Ihr die Kisten vor die Tür stellen und nicht öffnen, als sie klingelt.', 'Du hörst die Klingel nicht, sagst du später. Das könnte sogar stimmen.', [-1, 3, 0, 0]],
                    ['Ihr die Listen geben und mit ihr schweigend Tee trinken.', 'Sie rührt um. Du siehst den Löffel und weißt noch, wie das klingt.', [-3, -1, 1, 2], 'gleichmut'],
                ],
            },
        ],
    },
    {
        id: 'oskar', name: 'Oskar', muster: 'gleichmut',
        lage: 'Oskar kommt an einem Fluss zur Welt, der jedes Frühjahr über die Ufer tritt. Später fährt er die Fähre: hinüber, zurück, vierzigmal am Tag.',
        situationen: [
            {
                text: 'Eine Frau fährt jeden Morgen mit. Du freust dich auf sie. Eines Tages sagt sie, dass sie in der Stadt eine Wohnung sucht, groß genug für zwei.',
                handlungen: [
                    ['Lachen und über den Wasserstand reden.', 'Der Wasserstand ist normal. Ab dem nächsten Monat nimmt sie den Bus.', [0, 3, -1, 0]],
                    ['Ihr sagen, dass du dich jeden Morgen auf sie freust und den Fluss nicht verlassen willst.', 'Beides ist wahr und passt nicht zusammen. Sie fährt an dem Tag zweimal hin und zurück.', [0, -1, 2, 1]],
                    ['Mitgehen und den Fluss nie wieder erwähnen.', 'Die Wohnung liegt im vierten Stock. Du weißt immer, in welcher Richtung das Wasser ist.', [3, 1, -1, -1]],
                    ['Sie fragen, ob sie dir die Wohnung zeigt.', 'Sie ist hell. Ihr steht in der leeren Küche, und keiner entscheidet heute etwas.', [-1, -2, 1, 2], 'klarheit'],
                ],
            },
            {
                text: 'Bei Hochwasser entscheidest du allein, ob die Fähre fährt. Drüben winkt ein Mann, der dringend herüber muss. Er ruft etwas, das du nicht verstehst.',
                handlungen: [
                    ['Fahren. Auf diesem Fluss kennst du jede Strömung.', 'Es geht gut. Der Mann hat nur seine Tasche vergessen. Im Dorf erzählt man noch lange von der Fahrt.', [3, 1, -1, -1]],
                    ['Nicht fahren und am Ufer stehen bleiben, wo er dich sehen kann.', 'Er winkt noch eine Weile. Dann setzt er sich, und du setzt dich auch.', [-1, -1, 1, 2]],
                    ['Das Schild umdrehen und ins Haus gehen.', 'Von drinnen hört man nur den Regen. Beim Abendessen denkst du an sein Rufen.', [0, 3, -1, 0]],
                    ['Mit der Lampe Zeichen geben, bis klar ist, worum es geht.', 'Es dauert eine Stunde und ist mühsam. Am Ende wisst ihr beide, dass es Zeit hat.', [-1, -2, 3, 1], 'klarheit'],
                ],
            },
            {
                text: 'Ein Junge fährt den ganzen Tag hin und her, ohne auszusteigen. Er hat einen Rucksack dabei und sagt, er warte auf jemanden.',
                handlungen: [
                    ['Ihn fahren lassen und dir nichts anmerken lassen.', 'Am Abend steigt er aus und bedankt sich. Du erfährst nie, wohin er wollte.', [0, 2, -1, 1]],
                    ['Ihn mit nach Hause nehmen und ihm das Boot erklären.', 'Er kommt den ganzen Sommer. Als seine Mutter ihn abholt, erklärst du ihr, was er braucht.', [3, 0, 0, -1]],
                    ['Ihm sagen, dass die letzte Fahrt um acht ist, und fragen, was dann ist.', 'Er weiß es nicht. Ihr findet bis acht eine Telefonnummer.', [-1, -1, 2, 1]],
                    ['Ihm das Seil in die Hand geben und mit ihm weiterfahren.', 'Bei der sechsten Überfahrt fängt er von selbst an zu erzählen.', [-1, -2, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Dein bester Freund ertrinkt. Es ist derselbe Fluss, auf dem du morgen früh um sechs wieder fahren sollst.',
                handlungen: [
                    ['Um sechs fahren wie immer und niemandem etwas sagen.', 'Alle sagen, wie ruhig du bist. Du hältst das Seil fester als sonst.', [0, 3, 0, -1]],
                    ['An der Stelle ein Zeichen aufstellen und jeden Tag dort anhalten.', 'Die Fahrgäste gewöhnen sich an die Pause. Nach Jahren fragt ein Kind, worauf ihr wartet.', [3, 0, 0, 0]],
                    ['Um sechs am Steg stehen und sagen, dass du heute nicht fährst.', 'Einige sind verärgert. Einer nimmt die Mütze ab, und dann wissen es alle.', [-1, -2, 2, 1]],
                    ['Fahren und an der Stelle weinen, vor allen.', 'Niemand sagt etwas. Die Fähre kommt drüben an.', [-2, -2, 2, 2], 'klarheit'],
                ],
            },
            {
                text: 'Eine Brücke wird gebaut. Im Herbst fährt die Fähre zum letzten Mal. Das Dorf plant ein Fest und will, dass du eine Rede hältst.',
                handlungen: [
                    ['Den Bau verzögern, wo immer es geht.', 'Du gewinnst einen Winter. In diesem Winter fahren drei Leute mit.', [3, 1, 0, -1]],
                    ['In der Rede sagen, was dir fehlen wird und was nicht.', 'Bei den kalten Morgen im Februar lachen alle. Bei den anderen Dingen nicht.', [-2, -1, 2, 1]],
                    ['Am Tag vor dem Fest aufhören und wegfahren.', 'Das Fest findet statt. Jemand hält eine Rede über dich, die ungefähr stimmt.', [-1, 3, 0, 0]],
                    ['Die letzte Fahrt machen, festbinden und zu Fuß über die Brücke gehen.', 'Von oben sieht der Fluss schmaler aus. In der Mitte bleibst du kurz stehen.', [-3, -1, 1, 2], 'gleichmut'],
                ],
            },
        ],
    },
    {
        id: 'noor', name: 'Noor', muster: 'gleichmut',
        lage: 'Noor wächst neben einem Friedhof auf und spielt dort Verstecken. Später pflegt sie die Gräber. Sie weiß, welche Namen noch Besuch bekommen.',
        situationen: [
            {
                text: 'Man bietet dir die Leitung eines berühmten Schaugartens an. Du würdest endlich Rosen pflanzen, die jemand bestaunt.',
                handlungen: [
                    ['Zusagen und die seltensten Sorten bestellen.', 'Sie blühen im zweiten Jahr. Du stehst vor der Öffnungszeit davor und zählst.', [3, 1, 0, -1]],
                    ['Dir ansehen, was an dem Angebot dich so freut.', 'Es sind weniger die Rosen als das Bestaunen. Das zu wissen, macht die Antwort nicht leichter.', [-1, -1, 3, 0]],
                    ['Den Brief in die Schublade legen, bis die Frist vorbei ist.', 'Die Frist läuft im Juni ab. Die Schublade klemmt seitdem ein wenig.', [0, 3, -1, 0]],
                    ['Eine einzige dieser Rosen auf ein Grab ohne Besuch pflanzen.', 'Sie blüht im Juni. Eine Amsel sieht sie und vielleicht zwei Leute.', [-2, -1, 1, 2], 'gleichmut'],
                ],
            },
            {
                text: 'Zwei Familien streiten um eine Grabstelle. Beide haben Papiere. Die Verwaltung überlässt dir die Entscheidung, weil du den Ort am besten kennst.',
                handlungen: [
                    ['Beide Familien an die Stelle bitten und die Papiere vorlesen.', 'Beim Vorlesen fällt ein Name, den beide kennen. Der Streit wird leiser, vorbei ist er nicht.', [-1, -1, 2, 1]],
                    ['Die Sache an die Verwaltung zurückgeben.', 'Sie wandert durch drei Büros. Unterdessen mähst du um die Stelle herum.', [0, 3, 0, 0]],
                    ['Nach deinem Gefühl entscheiden. Du kennst diesen Boden.', 'Eine Familie dankt dir jedes Jahr. Die andere geht seitdem durch das hintere Tor.', [3, 0, 0, -1]],
                    ['Beiden sagen, dass du es nicht weißt, und mit ihnen dort bleiben.', 'Nach einer Weile setzt sich jemand auf die Mauer. Der erste Vorschlag kommt von einem Kind.', [-1, -2, 1, 3], 'klarheit'],
                ],
            },
            {
                text: 'Ein Mann beschimpft dich, weil das Grab seiner Frau ungepflegt sei. Es ist gepflegt. Er war seit einem Jahr nicht da.',
                handlungen: [
                    ['Ihm die Pflegeliste zeigen.', 'Jeder Eintrag stimmt. Er liest sie bis zum Ende und wird dabei kleiner.', [2, 1, 1, -1]],
                    ['Dich entschuldigen und zum nächsten Grab gehen.', 'Er schimpft noch kurz mit deinem Rücken. Dann hörst du nichts mehr und siehst nicht hin.', [0, 3, -1, 0]],
                    ['Ihn fragen, wie es im letzten Jahr war.', 'Er sagt, das gehe dich nichts an. Dann sagt er es doch.', [-1, -1, 2, 1]],
                    ['Ihm die Gießkanne geben.', 'Er gießt viel zu viel. Du lässt ihn.', [-2, -2, 1, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Deine Schwester stirbt. Zum ersten Mal hebst du ein Grab aus für jemanden, mit dem du hier Verstecken gespielt hast.',
                handlungen: [
                    ['Es selbst ausheben, so sorgfältig wie noch keines.', 'Die Kanten sind gerade. Du kommst später noch oft mit der Schere, auch wenn nichts zu schneiden ist.', [3, 0, 1, -1]],
                    ['Einen Kollegen bitten und mit den anderen am Rand stehen.', 'Du kennst jeden Handgriff und machst keinen davon. Dadurch siehst du zum ersten Mal die Gesichter.', [-1, -1, 2, 1]],
                    ['Es ausheben wie jedes andere und danach Laub harken.', 'Es ist viel Laub. Man lobt dich für deine Fassung.', [0, 3, -1, 0]],
                    ['Mittendrin aufhören und dich hineinsetzen, eine Zigarettenlänge.', 'Von hier unten ist der Himmel rechteckig. Hier hätte sie dich nie gefunden.', [-2, -2, 1, 3], 'gleichmut'],
                ],
            },
            {
                text: 'Der alte Teil des Friedhofs wird zum Park. Die Steine kommen weg, auch der deiner Schwester. Du darfst einen behalten.',
                handlungen: [
                    ['Ihren Stein mitnehmen und bei dir im Hof aufstellen.', 'Er steht gut dort. Wenn du umziehst, muss er mit.', [3, 0, 0, 0]],
                    ['Keinen nehmen und dir an dem Tag freinehmen.', 'Du fährst ans Meer. Am Montag ist der Rasen schon gesät.', [-1, 3, 0, 0]],
                    ['Alle Namen noch einmal laut lesen und keinen Stein nehmen.', 'Es dauert bis zum Abend. Bei einigen weißt du nicht, wie man sie ausspricht.', [-2, 0, 2, 1]],
                    ['Beim Umgraben helfen und abwarten, was die Kinder daraus machen.', 'Sie zählen an der alten Eiche bis zwanzig. Eins hat sich sehr gut versteckt.', [-3, -1, 1, 2], 'klarheit'],
                ],
            },
        ],
    },
];
