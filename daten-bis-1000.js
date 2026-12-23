// Erweiterung 850–1000. Ergänzt PERSONEN, EHEN, REICHE und EREIGNISSE aus daten.js.
// Personenzeile: id|Name|geboren|gestorben|Vater|Mutter|Notiz      ~ vor der id = Frau, ? = Abstammung unsicher, # = namentlich unbekannt
function personenLesen(zeilen) {
  for (const z of zeilen.split("\n").filter(Boolean)) {
    const [kopf, n, b, d, v, m, t = ""] = z.split("|"), [, zeichen, id] = /^([~?#]*)(.+)$/.exec(kopf), x = {};
    if (PERSONEN[id]) throw Error("doppelte Person: " + id);
    if (zeichen.includes("~")) x.f = 1;
    if (zeichen.includes("?")) x.u = 1;
    if (zeichen.includes("#")) x.x = 1;
    PERSONEN[id] = [n, b, d, v, m, t, x];
  }
}
personenLesen(`
~hemma|Hemma||876|||
karlmannb|Karlmann von Bayern|um 830|880|ludwigd|hemma|
ludwigj|Ludwig der Jüngere|um 835|882|ludwigd|hemma|
karl3|Karl III. der Dicke|839|888|ludwigd|hemma|Vereinte das Reich Karls des Großen noch einmal für kurze Zeit. 887 wurde er gestürzt.
arnulfk|Arnulf von Kärnten|um 850|899|karlmannb||Unehelicher Sohn Karlmanns. Stürzte seinen Onkel Karl III.
ludwigkind|Ludwig das Kind|893|911|arnulfk||Mit sechs Jahren König. Mit ihm endeten die Karolinger im Osten.
konrad1|Konrad I.||918|||Herzog von Franken. Auf dem Sterbebett soll er seinen Gegner Heinrich als Nachfolger empfohlen haben.
heinrich1|Heinrich I.|um 876|936|ottoerl|hadwigb|Der erste König aus der sächsischen Familie der Liudolfinger.
~mathilde|Mathilde|||||
otto1|Otto I. der Große|912|973|heinrich1|mathilde|Besiegte 955 die Ungarn auf dem Lechfeld und wurde 962 Kaiser.
otto2|Otto II.|955|983|otto1|adelheid|Heiratete die Byzantinerin Theophanu, eine Nichte des Kaisers Johannes.
otto3|Otto III.|980|1002|otto2|theophanu|Mit drei Jahren König, mit 16 Kaiser. Besuchte im Jahr 1000 Polen.
~eadgyth|Edgitha|um 910|946|edward|aelfflaede|Tochter des englischen Königs Eduard, Halbschwester Æthelstans.
~adelheid|Adelheid von Burgund|um 931|999|rudolf2|berthas|Erst Königin von Italien, dann als Frau Ottos I. Kaiserin.
~theophanu|Theophanu|um 960|991|konstskleros|sophiaph|Nichte des Kaisers Johannes Tzimiskes. Regierte das Reich für ihren kleinen Sohn.
liudolf|Liudolf||866|||Stammvater der Liudolfinger, aus denen später die Ottonen wurden.
~oda|Oda||913|||
brun|Brun||880|liudolf|oda|Fiel im Kampf gegen die Wikinger.
ottoerl|Otto der Erlauchte||912|liudolf|oda|
~hadwigb|Hadwig||903|||
~liutgards|Liutgard von Sachsen||885|liudolf|oda|
billung|Hermann Billung||973|||Verwaltete Sachsen für Otto I.
bernhard1|Bernhard I. von Sachsen||1011|billung||
luitpold|Luitpold||907|||Markgraf in Bayern. Fiel gegen die Ungarn.
~kunigunde|Kunigunde|||||
arnulfb|Arnulf der Böse||937|luitpold|kunigunde|
eberhardb|Eberhard||um 940|arnulfb||Otto I. setzte ihn ab.
berthold|Berthold||947|luitpold|kunigunde|
~judithb|Judith von Bayern|925||arnulfb||
heinrichb1|Heinrich I. von Bayern|um 920|955|heinrich1|mathilde|Lehnte sich gegen seinen Bruder Otto auf und versöhnte sich später mit ihm.
heinrichb2|Heinrich der Zänker|951|995|heinrichb1|judithb|Verlor Bayern nach einem Aufstand gegen Otto II. und bekam es 985 zurück.
liudolfs|Liudolf von Schwaben|930|957|otto1|eadgyth|
ottos|Otto von Schwaben|954|982|liudolfs||
heinrichb3|Heinrich III. der Jüngere||989|berthold||
heinrichb4|Heinrich IV. (später Kaiser Heinrich II.)|973|1024|heinrichb2|giselab|Wurde 1002 deutscher König.

~irmingardt|Irmingard von Tours||851|||
lothar2|Lothar II.|um 835|869|lothar|irmingardt|Sein Reich hieß nach ihm Lotharingien, daraus wurde Lothringen. Sein Streit um eine Scheidung beschäftigte Papst und Bischöfe.
~waldrada|Waldrada|||||
karlprov|Karl von der Provence|um 845|863|lothar|irmingardt|
~berthat|Bertha von Tuszien|um 863|925|lothar2|waldrada|
boso|Boso von Vienne||887|bivin||Der erste König seit langem, der kein Karolinger war.
bivin|Bivin|||||
~richildis|Richildis|845||bivin||
~irmingardi|Irmingard von Italien|um 852||ludwig2||
ludwigblind|Ludwig der Blinde|um 880|928|boso|irmingardi|Sein Rivale Berengar ließ ihn 905 blenden.
hugoarles|Hugo von Italien|um 880|948|theobalda|berthat|
theobalda|Theobald von Arles|||||
rudolf1|Rudolf I. von Hochburgund||912|||
rudolf2|Rudolf II. von Hochburgund|880|937|rudolf1||
~berthas|Bertha von Schwaben|um 907||||
konradb|Konrad von Burgund|um 925|993|rudolf2|berthas|
~mathildef|Mathilde von Frankreich|943||ludwigue|gerberga|
rudolf3|Rudolf III.|um 970|1032|konradb|mathildef|
~giselab|Gisela von Burgund|um 955|1007|konradb||
~berthab|Bertha von Burgund|um 964||konradb|mathildef|

~irmintrud|Irmentrud|823|869|||
~judithf|Judith von Westfranken|um 844||karlk|irmintrud|Königin von Wessex an der Seite zweier Könige. Brannte dann mit Balduin von Flandern durch.
stammler|Ludwig der Stammler|846|879|karlk|irmintrud|
karlkind|Karl das Kind|847|866|karlk|irmintrud|
~ansgard|Ansgard|||||
ludwig3w|Ludwig III.|um 864|882|stammler|ansgard|Regierte gemeinsam mit seinem Bruder Karlmann.
karlmannw|Karlmann II.|um 866|884|stammler|ansgard|Starb nach einem Jagdunfall.
~adelheidp|Adelheid von Paris|||||
einfalt|Karl III. der Einfältige|879|929|stammler|adelheidp|Kam erst nach dem Tod seines Vaters zur Welt. Überließ Rollo das Land, aus dem die Normandie wurde.
~eadgifu|Eadgifu|um 902||edward|aelfflaede|Floh nach dem Sturz ihres Mannes mit ihrem Sohn nach England.
ludwigue|Ludwig IV. der Überseeische|921|954|einfalt|eadgifu|Wuchs am Hof seines Onkels Æthelstan in England auf.
~gerberga|Gerberga|um 913||heinrich1|mathilde|
lotharf|Lothar von Frankreich|941|986|ludwigue|gerberga|
~emmai|Emma von Italien|um 948||lotharit|adelheid|
ludwig5|Ludwig V.|um 967|987|lotharf|emmai|Der letzte Karolinger auf dem westfränkischen Thron. Starb nach einem Sturz bei der Jagd.
robertst|Robert der Tapfere||866|||Stammvater der Familie, aus der die Kapetinger hervorgingen.
odo|Odo von Paris||898|robertst||Verteidigte Paris gegen die Wikinger.
robert1|Robert I.|um 866|923|robertst||Fiel in der Schlacht gegen Karl den Einfältigen.
~beatrix|Beatrix von Vermandois|||heribert1||
~emmaf|Emma von Frankreich|um 894||robert1||
richardj|Richard der Gerichtsherr||921|bivin||
rudolff|Rudolf von Burgund||936|richardj||Kam als Schwiegersohn Roberts I. auf den Thron.
hugom|Hugo der Große|um 898|956|robert1|beatrix|Der mächtigste Mann im Westfrankenreich, aber nie König.
~eadhild|Eadhild|||edward|aelfflaede|
~hadwigs|Hadwig von Sachsen|um 914||heinrich1|mathilde|
capet|Hugo Capet|um 940|996|hugom|hadwigs|Begründete die Dynastie der Kapetinger. Neffe Ottos des Großen.
~adelheida|Adelheid von Aquitanien|um 945||wilhelm3|gerloc|
robert2|Robert II. der Fromme|um 972|1031|capet|adelheida|Musste sich auf Druck des Papstes von seiner Frau Bertha trennen, weil sie zu nah verwandt waren.
pippinv|Pippin von Vermandois|um 817||bernhard||
heribert1|Heribert I.|||pippinv||
heribert2|Heribert II. von Vermandois|um 884|943|heribert1||Nahm Karl den Einfältigen gefangen.
~adelar|Adela|||robert1||
~liutgardv|Liutgard von Vermandois|um 915||heribert2|adelar|
~adelav|Adela von Vermandois|um 912||heribert2|adelar|

rollo|Rollo||um 930|||Wikingerführer. Bekam 911 das Land um Rouen vom westfränkischen König.
~poppa|Poppa|||||
wilhelmn|Wilhelm Langschwert||942|rollo|poppa|Wurde bei einer Verhandlung mit Arnulf von Flandern ermordet.
~gerloc|Gerloc (Adela)|||rollo|poppa|
~sprota|Sprota|||||
richard1|Richard I. der Furchtlose|um 932|996|wilhelmn|sprota|
~emmap|Emma von Paris|um 943||hugom|hadwigs|
~gunnor|Gunnor|||||
richard2|Richard II. der Gute||1026|richard1|gunnor|
~hawise|Hawise|um 977||richard1|gunnor|
balduin1|Balduin I. Eisenarm||879|||Entführte Judith, die Tochter Karls des Kahlen, und heiratete sie.
balduin2|Balduin II.|um 865|918|balduin1|judithf|
~aelfthryth|Ælfthryth|um 877|929|alfred|ealhswith|
arnulf1f|Arnulf I. der Große|um 893|965|balduin2|aelfthryth|
balduin3|Balduin III.|um 940|962|arnulf1f|adelav|Regierte zusammen mit seinem Vater und starb vor ihm.
~mathildeb|Mathilde Billung|||billung||
arnulf2f|Arnulf II.|um 960|987|balduin3|mathildeb|
~rozala|Rozala von Italien|um 955||berengar2|willa|Nach Arnulfs Tod Frau Roberts II. von Frankreich.
balduin4|Balduin IV.|980|1035|arnulf2f|rozala|
nominoe|Nominoë||851|||Gilt als Vater der bretonischen Unabhängigkeit.
erispoe|Erispoë||857|nominoe||Sein Cousin Salomon ermordete ihn.
salomon|Salomon||874|||Cousin Erispoës.
alan1|Alan der Große||907|||
#xalan|Tochter Alans des Großen|||alan1||
alan2|Alan II. Schiefbart||952||xalan|Vertrieb mit englischer Hilfe die Wikinger aus der Bretagne.
conan1|Conan I.||992|||
gottfried|Gottfried I.|um 980|1008|conan1||
ramnulf1|Ramnulf I.||866|||
ramnulf2|Ramnulf II.||890|ramnulf1||
wilhelm1a|Wilhelm I. der Fromme||918|||Gründete 910 das Kloster Cluny.
~adelinda|Adelinda|||||
wilhelm2a|Wilhelm II. der Jüngere||926||adelinda|Neffe Wilhelms I.
acfred|Acfred||927||adelinda|
ebalus|Ebalus||um 935|ramnulf2||Unehelicher Sohn Ramnulfs II.
raimundp|Raimund Pons|||||
raimund2|Raimund II.|||||
wilhelm3|Wilhelm III. Werghaupt||963|ebalus||
wilhelm4|Wilhelm IV. Eisenarm||995|wilhelm3|gerloc|
wilhelm5|Wilhelm V. der Große|969|1030|wilhelm4||

~giselaf|Gisela|um 820||ludwigf|judith|
eberhardf|Eberhard von Friaul||um 866|||
berengar1|Berengar I.|um 845|924|eberhardf|giselaf|Ein Enkel Ludwigs des Frommen. Kämpfte jahrzehntelang mit wechselnden Rivalen um Italien.
~giselai|Gisela von Friaul|||berengar1||
adalberti|Adalbert I. von Ivrea|||||
~ermengardt|Ermengard von Tuszien||||berthat|
berengar2|Berengar II.|um 900|966|adalberti|giselai|Hielt Adelheid gefangen. Otto I. kam ihr zu Hilfe und nahm ihm später das Reich ab.
bosot|Boso von Tuszien|||theobalda|berthat|
~willa|Willa von Tuszien|||bosot||
lotharit|Lothar von Italien|um 926|950|hugoarles||
?guido3|Guido von Spoleto||894|guido|itta|Kaiser. Manche Quellen nennen ihn einen Sohn Lamberts I.
~ageltrude|Ageltrude|||adelchisb||
lambertk|Lambert von Spoleto|um 880|898|guido3|ageltrude|Schon als Kind Kaiser. Starb bei der Jagd.
lamberts|Lambert I. von Spoleto||um 880|guido|itta|
suppo2|Suppo II.|||||
guido2s|Guido II.|||lamberts||
guido4|Guido IV.||um 898|||Regierte eine Zeit lang auch Benevent.
alberich1|Alberich I.||um 925|||
~marozia|Marozia|||||Die mächtigste Frau Roms. Mutter eines Papstes und Großmutter eines weiteren.
alberich2|Alberich II.|um 912|954|alberich1|marozia|Herrschte als Stadtherr über Rom und bestimmte, wer Papst wurde.
bonifaz1|Bonifatius I.|||||
theobald1|Theobald I. von Spoleto||936|||
anskar|Anskar von Ivrea||940|adalberti|ermengardt|
sarlio|Sarlio|||||
hubert|Hubert von Tuszien|||hugoarles||Unehelicher Sohn Hugos von Italien.
bonifaz2|Bonifatius II.||953|||
~willas|Willa von Spoleto|||bonifaz2||
theobald2|Theobald II.|||bonifaz2||
transamund3|Transamund III.|||||
transamund4|Transamund IV.|||||
hugot|Hugo von Tuszien||1001|hubert|willas|
ademar|Ademar|||||
radelgar|Radelgar||854|radelchis||
adelchisb|Adelchis von Benevent||878|radelchis||Nahm 871 Kaiser Ludwig II. gefangen.
gaideris|Gaideris|||radelgar||
radelchis2|Radelchis II.|||adelchisb||
aiulf2|Aiulf II.||891|adelchisb||
orsob|Orso|||aiulf2||
atenulf1|Atenulf I.||910|||Vereinte Capua und Benevent.
landulf1|Landulf I.||943|atenulf1||
landulf2|Landulf II.||961|landulf1||
pandulf1|Pandulf Eisenkopf||981|landulf2||Verbündeter Ottos des Großen. Herrschte über fast ganz Süditalien.
landulf3|Landulf III.||um 969|landulf2||
landulf4|Landulf IV.||982|pandulf1||Fiel im Kampf gegen die Sarazenen.
pandulf2|Pandulf II.||1014|landulf3||

benedikt3|Benedikt III.||858|||
nikolaus1|Nikolaus I.||867|||Verweigerte König Lothar II. die Scheidung.
hadrian2|Hadrian II.||872|||
johannes8|Johannes VIII.||882|||
marinus1|Marinus I.||884|||
hadrian3|Hadrian III.||885|||
stephan5|Stephan V.||891|||
formosus|Formosus||896|||Nach seinem Tod ließ ein Nachfolger seine Leiche vor Gericht stellen.
bonifatius6|Bonifatius VI.||896|||Papst für etwa zwei Wochen.
stephan6|Stephan VI.||897|||Hielt die „Leichensynode“ gegen Formosus ab.
romanus|Romanus||897|||
theodor2|Theodor II.||897|||Papst für etwa drei Wochen.
johannes9|Johannes IX.||900|||
benedikt4|Benedikt IV.||903|||
leo5p|Leo V.||903|||
sergius3|Sergius III.||911|||Ob er der Vater von Johannes XI. war, ist umstritten.
anastasius3|Anastasius III.||913|||
lando|Lando||914|||
johannes10|Johannes X.||928|||Marozia ließ ihn stürzen.
leo6p|Leo VI.||928|||
stephan7|Stephan VII.||931|||
johannes11|Johannes XI.||935||marozia|Seine Mutter Marozia machte ihn zum Papst.
leo7p|Leo VII.||939|||
stephan8|Stephan VIII.||942|||
marinus2|Marinus II.||946|||
agapet2|Agapet II.||955|||
johannes12|Johannes XII.|um 937|964|alberich2||Mit etwa 18 Jahren Papst. Krönte Otto I. zum Kaiser.
benedikt5|Benedikt V.||965|||
leo8p|Leo VIII.||965|||
johannes13|Johannes XIII.||972|||
benedikt6|Benedikt VI.||974|||Wurde ermordet.
benedikt7|Benedikt VII.||983|||
johannes14|Johannes XIV.||984|||
johannes15|Johannes XV.||996|||
konradrot|Konrad der Rote||955|||
~liutgardo|Liutgard|931|953|otto1|eadgyth|
ottow|Otto von Worms|um 948|1004|konradrot|liutgardo|
gregor5|Gregor V.|972|999|ottow||Der erste deutsche Papst. Urenkel Ottos des Großen.
silvester2|Silvester II.|um 946|1003|||Als Gerbert von Aurillac ein berühmter Gelehrter und Lehrer Ottos III.

orso1|Orso I. Partecipazio||881|||
giovanni2|Giovanni II. Partecipazio|||orso1||
candiano1|Pietro I. Candiano||887|||Fiel nach wenigen Monaten im Kampf.
tribuno|Pietro Tribuno||912|||
orso2|Orso II. Partecipazio||932|||
candiano2|Pietro II. Candiano||939|candiano1||
badoer|Pietro Partecipazio||942|orso2||
candiano3|Pietro III. Candiano||959|candiano2||
candiano4|Pietro IV. Candiano||976|candiano3||Wurde bei einem Aufstand getötet, der auch den Dogenpalast in Brand setzte.
~waldradat|Waldrada von Tuszien|||hubert|willas|
orseolo1|Pietro I. Orseolo|928|987|||Verließ heimlich die Stadt und wurde Mönch.
vitale|Vitale Candiano||979|candiano3||
memmo|Tribuno Memmo||991|||
~marina|Marina Candiano|||candiano4||
orseolo2|Pietro II. Orseolo|961|1009|orseolo1||

basil1|Basileios I.|um 811|886|||Ein Bauernsohn, der Michael III. ermorden ließ und die Makedonische Dynastie gründete.
~eudokia|Eudokia Ingerina||882|||
?leo6b|Leo VI. der Weise|866|912|basil1|eudokia|Manche hielten ihn für einen Sohn Michaels III.
alexander|Alexander|um 870|913|basil1|eudokia|
~zoe|Zoe Karbonopsina|||||
konst7|Konstantin VII.|905|959|leo6b|zoe|Schrieb Bücher über Hofzeremoniell und Staatskunst.
romanos1|Romanos I. Lekapenos|um 870|948|||Schwiegervater und Mitkaiser Konstantins VII. Seine eigenen Söhne stürzten ihn.
~helena|Helena Lekapene|um 910|961|romanos1||
christoph|Christophoros Lekapenos||931|romanos1||
~mariab|Maria (Irene) Lekapene|||christoph||
romanos2|Romanos II.|938|963|konst7|helena|
~theophanok|Theophano|um 941||||Frau zweier Kaiser und Mutter eines dritten.
~theodorap|Theodora|||konst7|helena|
bardasph|Bardas Phokas|||||
nikeph2|Nikephoros II. Phokas|um 912|969|bardasph||Ein Feldherr, der die Witwe seines Vorgängers heiratete. Sein Neffe Johannes ermordete ihn.
leoph|Leon Phokas|||bardasph||
~sophiaph|Sophia Phokaina|||leoph||
#~xphokaina|Schwester des Nikephoros Phokas|||bardasph||
joh1|Johannes I. Tzimiskes|um 925|976||xphokaina|
#xskleros|Vater der Geschwister Skleros|||||
konstskleros|Konstantin Skleros|||xskleros||
~mariaskl|Maria Skleraina|||xskleros||
basil2|Basileios II.|958|1025|romanos2|theophanok|Regierte fast fünfzig Jahre. Später bekam er den Beinamen „Bulgarentöter“.
~annab|Anna von Byzanz|963|1011|romanos2|theophanok|

boris1|Boris I.||907|presian||Ließ sich 864 taufen und machte Bulgarien christlich.
wladimirb|Wladimir||nach 893|boris1||Wollte zum alten Glauben zurück. Sein Vater ließ ihn absetzen und blenden.
simeon|Simeon I. der Große|um 865|927|boris1||Nahm den Titel Zar an. Unter ihm war Bulgarien am größten.
peter1|Peter I.||970|simeon||
boris2|Boris II.||977|peter1|mariab|
romanb|Roman||997|peter1|mariab|
samuel|Samuel||1014|||
mutimir|Mutimir||891|vlastimir||
gojnik|Gojnik|||vlastimir||
strojimir|Strojimir|||vlastimir||
pribislav|Pribislav|||mutimir||
petars|Petar Gojniković||917|gojnik||
bran_s|Bran|||mutimir||
pavle|Pavle|||bran_s||
zaharija|Zaharija|||pribislav||
klonimir|Klonimir|||strojimir||
caslav|Časlav|||klonimir||
domagoj|Domagoj||876|||
iljko|Sohn des Domagoj|||domagoj||Sein Name Iljko ist nicht sicher.
zdeslav|Zdeslav||879|trpimir||
branimir|Branimir||um 892|||Der Papst erkannte unter ihm Kroatien als eigenes Fürstentum an.
muncimir|Muncimir||um 910|trpimir||
?tomislav|Tomislav||um 928|muncimir||Gilt als erster König Kroatiens.
trpimir2|Trpimir II.||935|||
kresimir1|Krešimir I.||945|trpimir2||
miroslav|Miroslav||949|kresimir1||
kresimir2|Michael Krešimir II.||969|kresimir1||
~jelena|Helena von Zadar||976|||
drzislav|Stjepan Držislav||997|kresimir2|jelena|
svetoslav|Svetoslav Suronja|||drzislav||
gojslav|Gojslav|||drzislav||
pribina|Pribina||861|||Wurde aus Nitra vertrieben und bekam Land am Plattensee.
kocel|Kocel||um 876|pribina||Förderte die Slawenapostel Kyrill und Method.
braslav|Braslav|||||

#xmojmir|Vater Mojmirs|||||
mojmir1|Mojmir I.||846|xmojmir||
#xrast|Geschwisterteil Mojmirs|||xmojmir||
rastislav|Rastislav||nach 870|xrast||Neffe Mojmirs. Holte Kyrill und Method ins Land.
#xsvat|Geschwisterteil Rastislavs|||xrast||
svatopluk|Svatopluk I.||894|xsvat||Neffe Rastislavs, den er an die Franken auslieferte.
mojmir2|Mojmir II.||um 906|svatopluk||
borivoj|Bořivoj I.||um 889|||Der erste sicher bekannte Přemyslide.
~ludmila|Ludmila||921|||Wurde als Heilige verehrt.
spytihnev|Spytihněv I.||915|borivoj|ludmila|
vratislav|Vratislav I.||921|borivoj|ludmila|
~drahomira|Drahomíra|||||
wenzel|Wenzel der Heilige|um 907|935|vratislav|drahomira|Sein Bruder Boleslav ließ ihn ermorden. Schutzpatron Tschechiens.
boleslav1|Boleslav I. der Grausame||972|vratislav|drahomira|
boleslav2|Boleslav II. der Fromme||999|boleslav1||
boleslav3|Boleslav III. der Rote||1037|boleslav2||
~dubrawka|Dubrawka||977|boleslav1||Mit ihr kam das Christentum an den polnischen Hof.
siemowit|Siemowit|||||
lestek|Lestek|||siemowit||
siemomysl|Siemomysł|||lestek||
mieszko|Mieszko I.||992|siemomysl||Ließ sich 966 taufen. Mit ihm beginnt die gut belegte Geschichte Polens.
boleslaw|Bolesław I. der Tapfere|967|1025|mieszko|dubrawka|Empfing im Jahr 1000 Kaiser Otto III. in Gnesen.
?~swieto|Tochter Mieszkos (Świętosława)|||mieszko|dubrawka|Ihr Name und Teile ihrer Geschichte sind unsicher.
almos|Álmos||um 895|||
arpad|Árpád||um 907|almos||Führte die Ungarn in das Karpatenbecken.
jutocsa|Jutocsa|||arpad||
zoltan|Zoltán||um 950|arpad||
fajsz|Fajsz||um 955|jutocsa||
taksony|Taksony||um 972|zoltan||
geza|Géza||997|taksony||
~sarolt|Sarolt|||||
stephanu|Stephan I. der Heilige|um 975|1038|geza|sarolt|Wurde zum Weihnachtsfest 1000 oder Anfang 1001 zum ersten König Ungarns gekrönt.
~giselau|Gisela von Bayern|um 985||heinrichb2|giselab|
rurik|Rurik||um 879|||Der Überlieferung nach Stammvater der Rurikiden.
oleg|Oleg||um 912|||Seine Verwandtschaft mit Rurik ist unsicher.
?igor|Igor||945|rurik||Dass er Ruriks Sohn war, bezweifeln viele Historiker.
~olga|Olga||969|||Rächte ihren ermordeten Mann und ließ sich später taufen. Regierte für ihren Sohn.
swjatoslaw|Swjatoslaw I.||972|igor|olga|
jaropolk|Jaropolk I.||980|swjatoslaw||
wladimir|Wladimir der Große|um 958|1015|swjatoslaw||Ließ 988 die Kiewer Rus taufen und heiratete die Schwester des byzantinischen Kaisers.

horik2|Horik II.|||||Ein Verwandter Horiks I.
sigfred2|Sigfred (und Halfdan)|||||Zwei Brüder, die 873 als Könige erwähnt werden.
gorm|Gorm der Alte||958|||Sein Runenstein steht noch heute in Jelling.
~thyra|Thyra|||||
blauzahn|Harald Blauzahn||um 986|gorm|thyra|Machte die Dänen christlich. Nach ihm ist die Funktechnik Bluetooth benannt.
~tove|Tove|||mstivoj||
sven|Sven Gabelbart||1014|blauzahn||Eroberte 1013 England.
~tyra|Tyra Haraldsdatter|||blauzahn||
~gyda|Gyda Svensdatter|||sven||
nakon|Nakon||um 966|||
mstivoj|Mstivoj||um 990|nakon||Schloss sich 983 dem großen Slawenaufstand an.
mstislav|Mstislaw|||mstivoj||
haraldh|Harald Schönhaar|um 850|um 932|||Einte der Überlieferung nach Norwegen.
erikb|Erik Blutaxt||954|haraldh||Wurde aus Norwegen vertrieben. Ob er derselbe Erik war, der in York regierte, ist umstritten.
?~gunnhild|Gunnhild|||gorm|thyra|Isländische Sagas geben ihr eine andere Herkunft.
haakon|Håkon der Gute|um 920|961|haraldh||Wuchs beim englischen König Æthelstan auf.
graumantel|Harald Graumantel||970|erikb|gunnhild|
haakonj|Håkon Jarl||995|||Regierte Norwegen, ohne sich König zu nennen.
olafgeir|Olaf Haraldsson Geirstadalv|||haraldh||
tryggve|Tryggve Olafsson|||olafgeir||
?olaftr|Olaf Tryggvason|um 963|1000|tryggve||Fiel in der Seeschlacht von Svold. Die Abstammung von Harald Schönhaar ist unsicher.
erikj|Erik Jarl||um 1023|haakonj||
segersaell|Erik der Siegreiche||um 995|||
olofs|Olof Skötkonung|um 980|1022|segersaell||Der erste christliche König Schwedens.

~osburh|Osburh|||||
aethelbaldw|Æthelbald von Wessex||860|aethelwulf|osburh|Heiratete die junge Witwe seines Vaters.
aethelberhtw|Æthelberht von Wessex||865|aethelwulf|osburh|
aethelredw|Æthelred I. von Wessex||871|aethelwulf|osburh|
~aethelswith|Æthelswith||888|aethelwulf|osburh|
alfred|Alfred der Große|um 849|899|aethelwulf|osburh|Hielt Wessex gegen die Wikinger und förderte Schulen und Bücher in der Volkssprache.
~ealhswith|Ealhswith||902|||
edward|Eduard der Ältere|um 874|924|alfred|ealhswith|Seine Töchter heirateten in die wichtigsten Herrscherhäuser Europas ein.
~aelfflaede|Ælfflæd|||||
aethelstan|Æthelstan|um 894|939|edward||Der erste König ganz Englands.
~eadgifuk|Eadgifu von Kent|um 903||||
edmund|Edmund I.|921|946|edward|eadgifuk|
eadred|Eadred|um 923|955|edward|eadgifuk|
~aelfgifus|Ælfgifu von Shaftesbury||944|||
eadwig|Eadwig|um 940|959|edmund|aelfgifus|
edgar|Edgar der Friedfertige|um 943|975|edmund|aelfgifus|
edwardm|Eduard der Märtyrer|um 962|978|edgar||Wurde als Jugendlicher ermordet.
aethelredu|Æthelred der Unberatene|um 966|1016|edgar||Zahlte den Wikingern hohe Summen für den Frieden.
#~xschwester|Schwester Æthelstans|||edward||
burgred|Burgred|||||Floh 874 vor den Wikingern nach Rom.
ceolwulf2|Ceolwulf II.|||||
aethelredm|Æthelred von Mercien||911|||Nannte sich „Herr der Mercier“ und erkannte Alfred als Oberherrn an.
~aethelflaed|Æthelflæd|um 870|918|alfred|ealhswith|Die „Herrin der Mercier“ führte selbst Krieg gegen die Wikinger.
~aelfwynn|Ælfwynn|um 888||aethelredm|aethelflaed|Ihr Onkel Eduard setzte sie nach wenigen Monaten ab.
aella|Ælla||867|||
egbertn|Egbert I. von Northumbrien||873|||
halfdan|Halfdan||877|||Ein Anführer des „Großen Heidnischen Heeres“.
guthred|Guthred||895|||
ragnall|Ragnall||921|||Ein Enkel des Wikingers Ivar.
sitric|Sitric||927|||Ein Enkel des Wikingers Ivar, regierte auch in Dublin.
guthfrith|Guthfrith||934|||
olafg|Olaf Guthfrithson||941|guthfrith||
olafc|Olaf Cuarán||981|sitric||König von York und Dublin.
edmundo|Edmund der Märtyrer||869|||Wikinger töteten ihn. Er wurde als Heiliger verehrt.
guthrum|Guthrum||890|||Verlor gegen Alfred und ließ sich taufen.
eohric|Eohric||902|||
guthrum2|Guthrum II.||917|||

anarawd|Anarawd ap Rhodri||916|rhodrimawr||
cadellr|Cadell ap Rhodri||um 909|rhodrimawr||
idwal|Idwal Foel||942|anarawd||
hyweldda|Hywel Dda||950|cadellr||Auf ihn geht der Überlieferung nach das walisische Gesetzbuch zurück.
iago|Iago ab Idwal|||idwal||
ieuaf|Ieuaf ab Idwal|||idwal||
hywelie|Hywel ap Ieuaf||985|ieuaf||
cadwallon|Cadwallon ab Ieuaf||986|ieuaf||
owain|Owain ap Hywel||988|hyweldda||
maredudd|Maredudd ab Owain||999|owain||
cynanh|Cynan ap Hywel||1005|hywelie||
alpin|Alpín|||||
donald1|Donald I.||862|alpin||
~maelmuire|Máel Muire||913|kenneth||Verheiratet mit zwei irischen Hochkönigen.
konst1s|Konstantin I.||877|kenneth||
aeds|Áed||878|kenneth||
giric|Giric||889|||
donald2|Donald II.||900|konst1s||
konst2s|Konstantin II.||952|aeds||Regierte mehr als vierzig Jahre und wurde dann Mönch.
malcolm1|Malcolm I.||954|donald2||
indulf|Indulf||962|konst2s||
dub|Dub||967|malcolm1||
culen|Culén||971|indulf||
kenneth2|Kenneth II.||995|malcolm1||
konst3s|Konstantin III.||997|culen||
kenneth3|Kenneth III.||1005|dub||

findliath|Áed Findliath||879|caille|gormflaith|
~land|Land|||||
flann|Flann Sinna|847|916|sechnaill|land|
glundub|Niall Glúndub||919|findliath|maelmuire|Fiel im Kampf gegen die Wikinger von Dublin. Auf ihn geht der Name O’Neill zurück.
donn|Donnchad Donn||944|flann||
~ligach|Lígach|||flann||
congalach|Congalach Cnogba||956||ligach|
muirchertach|Muirchertach||943|glundub||
uaneill|Domnall ua Néill||980|muirchertach||
~dunlaith|Dúnlaith|||muirchertach||
domnalld|Domnall mac Donnchada||952|donn||
sechnaill2|Máel Sechnaill II.|um 948|1022|domnalld|dunlaith|Musste 1002 Brian Boru weichen.
~gormlaithf|Gormlaith|||flann||Verheiratet mit einem König von Leinster und einem Hochkönig.
tuathalm|Túathal mac Máele-Brigte||854|||
ruarc|Ruarc mac Brain||862|branf||
muirecan|Muirecán mac Diarmata||863|||
dunlaing|Dúnlaing mac Muiredaig||869|muiredachb||
ailill|Ailill mac Dúnlainge||871|dunlaing||
domnallmu|Domnall mac Muirecáin||884|muirecan||
muiredachl2|Muiredach mac Brain (II.)||885|branf||
cerball|Cerball mac Muirecáin||909|muirecan||
augaire|Augaire mac Aililla||917|ailill||
faelan2|Fáelán mac Muiredaig||942|muiredachl2||
lorcanf|Lorcán mac Fáeláin||943|faelan2||
maelmorda|Máel Mórda mac Muirecáin|||muirecan||
branfionn|Bran Fionn||947|maelmorda||
tuathalu|Túathal mac Augaire||958|augaire||
cellachf|Cellach mac Fáeláin||966|faelan2||
murchadb|Murchad||972|||
~gormflaithm|Gormflaith|um 960|1030|murchadb||Heiratete nacheinander mehrere Könige, darunter Brian Boru.
ugaire|Úgaire mac Túathail||978|tuathalu||
domnallcl|Domnall Claen||984|lorcanf||
donnchadcl|Donnchad mac Domnaill||1003|domnallcl||
olchobarc|Ólchobar mac Cináeda||851|||
ailgenan|Áilgenán mac Donngaile||853|||
gualae|Máel Gualae||859|||
cennf|Cenn Fáelad||872|||
dunchadd|Dúnchad||888|||
dublachtna|Dub Lachtna||895|gualae||
finguine|Finguine||902|||
cormac|Cormac mac Cuilennáin||908|||König, Bischof und Gelehrter.
flaithb|Flaithbertach||944|||
cellachan|Cellachán Caisil||954|||
fathardaig|Máel Fathardaig||957|||
dubda|Dub-dá-Bairenn||959|||
fergraid|Fer Gráid||961|||
donnchadc|Donnchad mac Cellacháin||963|cellachan||
cennetig|Cennétig mac Lorcáin||951|||
mathgamain|Mathgamain||976|cennetig||
maelmuad|Máel Muad||978|||
brian|Brian Boru|um 941|1014|cennetig||Wurde 1002 Hochkönig und fiel 1014 in der Schlacht von Clontarf.
mugron|Mugron mac Máel Cothaid||872|||
conchobart|Conchobar mac Taidg||882|||
aedc|Áed mac Conchobair||888|conchobart||
tadgc|Tadg mac Conchobair||900|conchobart||
cathalc|Cathal mac Conchobair||925|conchobart||
tadgca|Tadg mac Cathail||956|cathalc||
ruairc|Fergal Ua Ruairc||967|||
conchobarta|Conchobar mac Taidg (II.)||973|tadgca||
cathalta|Cathal mac Conchobair (II.)||1010|conchobarta||
lethlobar|Lethlobar mac Loingsig||873|||
ainbith|Ainbíth mac Áedo||882|||
airemon|Airemón mac Áedo||886|||
becc|Bécc mac Airemóin||893|airemon||
muiredacheo|Muiredach mac Eochocáin||895|||
mocheirge|Máel Mocheirge||896|||
aitith|Aitíth mac Laigni||898|||
aedeo|Áed mac Eochocáin||919|||
dubgall|Dubgall mac Áeda||925|aedeo||
loingsech|Loingsech mac Cinn Etig||932|||
eochaidc|Eochaid mac Conaill||937|||
matudana|Matudán mac Áeda||950|aedeo||
ardgal|Ardgal mac Matudáin||970|matudana||
niallu|Niall mac Áeda||971|||
aedl|Áed mac Loingsig||972|loingsech||
eochaida|Eochaid mac Ardgail||1004|ardgal||

alfonso3|Alfons III. der Große|um 848|910|ordono1||Seine Söhne zwangen ihn zur Abdankung und teilten das Reich.
garcial|García I.||914|alfonso3||
ordono2|Ordoño II.|um 873|924|alfonso3||
fruela2|Fruela II.||925|alfonso3||
alfonsofr|Alfons Fróilaz|||fruela2||
alfonso4|Alfons IV. der Mönch||933|ordono2||Ging ins Kloster, bereute es und wurde von seinem Bruder geblendet.
ramiro2|Ramiro II.|um 900|951|ordono2||Besiegte 939 den Kalifen Abd ar-Rahman III. bei Simancas.
ordono3|Ordoño III.||956|ramiro2||
sancho1l|Sancho I. der Dicke|um 932|966|ramiro2|urracas|Verlor den Thron und ließ sich in Córdoba behandeln, um abzunehmen. Dann kehrte er zurück.
ordono4|Ordoño IV. der Böse||um 962|alfonso4|onecas|
ramiro3|Ramiro III.|961|985|sancho1l||
bermudo2|Bermudo II.|um 953|999|ordono3||
alfonso5|Alfons V.|um 994|1028|bermudo2|elvirag|
~elvirag|Elvira García|||garciaf||
garciain|García Íñiguez||882|arista||
fortun|Fortún Garcés||nach 905|garciain||
~oneca|Oneca Fortúnez|um 848||fortun||Verbindet die Könige von Pamplona mit den Kalifen von Córdoba.
~toda|Toda Aznárez|um 876|um 958||oneca|Großtante des Kalifen Abd ar-Rahman III. im weiteren Sinn, genauer die Halbschwester seines Vaters.
sancho1p|Sancho I. Garcés||925|garciaji||
garciaji|García Jiménez|||||
jimeno|Jimeno Garcés||931|garciaji||
garcias1|García Sánchez I.|um 919|970|sancho1p|toda|
~urracas|Urraca Sánchez||956|sancho1p|toda|
~onecas|Oneca Sánchez|||sancho1p|toda|
~sanchas|Sancha Sánchez|||sancho1p|toda|
sancho2p|Sancho II. Abarca||994|garcias1||
garcias2|García Sánchez II.||um 1000|sancho2p|urracaf|
rodrigo|Rodrigo||873|||
porcelos|Diego Rodríguez Porcelos||885|rodrigo||Gründete Burgos.
munio|Munio Núñez|||||
gonzalof|Gonzalo Fernández|||||
nunof|Nuño Fernández|||||
fernan|Fernán González||970|gonzalof||Machte Kastilien fast unabhängig von León.
~urracaf|Urraca Fernández|||fernan|sanchas|Heiratete nacheinander zwei Könige von León und einen von Pamplona.
garciaf|García Fernández|um 938|995|fernan|sanchas|
sanchog|Sancho García||1017|garciaf||
sunifred|Sunifred||848|||
wilhelms|Wilhelm von Septimanien|826|850|||
aleran|Aleran||852|||
odalric|Odalric|||||
humfrid|Humfrid|||||
bernhardg|Bernhard von Gotien|||||
?wilfried1|Wilfried der Haarige||897|sunifred||Stammvater der Grafen von Barcelona.
wilfried2|Wilfried II. Borrell||911|wilfried1||
sunyer|Sunyer||950|wilfried1||
miro|Miró||966|sunyer||
borrell2|Borrell II.||992|sunyer||
ramonb|Ramon Borrell|972|1017|borrell2||
muhammad1|Muhammad I.|823|886|abd2||
mundhir|al-Mundhir|um 842|888|muhammad1||
abdallah|Abdallah|um 844|912|muhammad1||
muhammads|Muhammad, Sohn des Abdallah||891|abdallah|oneca|
abd3|Abd ar-Rahman III.|891|961|muhammads||Machte sich 929 zum Kalifen. Seine Großmutter war eine Prinzessin aus Pamplona.
hakam2|al-Hakam II.|915|976|abd3||Baute eine der größten Bibliotheken seiner Zeit auf.
hisham2|Hischam II.|um 966|1013|hakam2||Kam als Kind auf den Thron. Die Macht hatte der Wesir Almansor.
`);
// Ergänzungen an Personen aus daten.js
PERSONEN.xalan[6].f = 1;
PERSONEN.kenneth[3] = "alpin";
PERSONEN.toda[5] = "Mächtige Königin von Pamplona. Sie war die Halbschwester des Vaters von Kalif Abd ar-Rahman III.";

// Jahr der Eheschließung (oft ungefähr) für Ehen aus daten.js. Vorher zählt die Ehe nicht als Verbindung.
const EHEJAHR = { "karl desiderata": 770, "karl hildegard": 771, "ludwigf irmingard": 794, "ludwigf judith": 819, "tassilo liutperga": 763, "arechis adelperga": 758, "grimoald3 evanthia": 788, "konst6 maria": 788, "leo4b irene": 769, "staurak theophano": 807, "michael1 prokopia": 794, "michael2 euphrosyne": 823, "theophilos theodora": 830, "beorhtric eadburh": 789, "aethelred1 aelfflaed": 792, "wigmund aelfflaedc": 828, "silo adosinda": 768, "guido itta": 835 };
for (const e of EHEN) e[2] = EHEJAHR[e[0] + " " + e[1]];
EHEN.push(
  ["ludwigd", "hemma", 827], ["heinrich1", "mathilde", 909], ["otto1", "eadgyth", 930], ["otto1", "adelheid", 951], ["lotharit", "adelheid", 947], ["otto2", "theophanu", 972],
  ["liudolf", "oda"], ["ottoerl", "hadwigb"], ["ludwigj", "liutgards", 874], ["luitpold", "kunigunde"], ["konrad1", "kunigunde", 913], ["heinrichb1", "judithb", 937], ["heinrichb2", "giselab", 972],
  ["lothar", "irmingardt", 821], ["lothar2", "waldrada"], ["theobalda", "berthat", 879], ["boso", "irmingardi", 876], ["karlk", "irmintrud", 842], ["karlk", "richildis", 870],
  ["rudolf2", "berthas", 922], ["hugoarles", "berthas", 937], ["hugoarles", "marozia", 932], ["alberich1", "marozia", 905], ["konradb", "mathildef", 964],
  ["aethelwulf", "osburh"], ["aethelwulf", "judithf", 856], ["aethelbaldw", "judithf", 858], ["balduin1", "judithf", 862], ["stammler", "ansgard", 862], ["stammler", "adelheidp", 875],
  ["einfalt", "eadgifu", 919], ["ludwigue", "gerberga", 939], ["lotharf", "emmai", 965], ["robert1", "beatrix", 890], ["rudolff", "emmaf", 910], ["hugom", "eadhild", 926], ["hugom", "hadwigs", 937],
  ["capet", "adelheida", 969], ["robert2", "rozala", 988], ["robert2", "berthab", 996], ["heribert2", "adelar", 907], ["wilhelmn", "liutgardv", 940], ["arnulf1f", "adelav", 934],
  ["rollo", "poppa"], ["wilhelmn", "sprota"], ["richard1", "emmap", 960], ["richard1", "gunnor", 970], ["gottfried", "hawise", 996], ["wilhelm3", "gerloc", 935],
  ["balduin2", "aelfthryth", 893], ["balduin3", "mathildeb", 961], ["arnulf2f", "rozala", 976], ["eberhardf", "giselaf", 836], ["adalberti", "giselai", 899], ["adalberti", "ermengardt", 915],
  ["berengar2", "willa", 930], ["guido3", "ageltrude", 880], ["hubert", "willas", 945], ["konradrot", "liutgardo", 947], ["candiano4", "waldradat", 966], ["memmo", "marina"],
  ["basil1", "eudokia", 865], ["leo6b", "zoe", 906], ["konst7", "helena", 919], ["peter1", "mariab", 927], ["romanos2", "theophanok", 956], ["nikeph2", "theophanok", 963],
  ["konstskleros", "sophiaph"], ["joh1", "mariaskl"], ["joh1", "theodorap", 971], ["wladimir", "annab", 989], ["kresimir2", "jelena"],
  ["borivoj", "ludmila"], ["vratislav", "drahomira"], ["mieszko", "dubrawka", 965], ["segersaell", "swieto", 985], ["sven", "swieto", 996], ["geza", "sarolt"], ["stephanu", "giselau", 996], ["igor", "olga"],
  ["gorm", "thyra"], ["blauzahn", "tove", 963], ["erikb", "gunnhild"], ["olaftr", "tyra", 999], ["erikj", "gyda", 997],
  ["alfred", "ealhswith", 868], ["edward", "aelfflaede", 899], ["edward", "eadgifuk", 919], ["edmund", "aelfgifus", 939], ["burgred", "aethelswith", 853], ["aethelredm", "aethelflaed", 886], ["sitric", "xschwester", 926],
  ["findliath", "maelmuire"], ["flann", "maelmuire", 879], ["sechnaill", "land"], ["cerball", "gormlaithf"], ["glundub", "gormlaithf", 909], ["domnalld", "dunlaith"], ["olafc", "dunlaith", 953], ["olafc", "gormflaithm", 975], ["brian", "gormflaithm", 984],
  ["alfonso4", "onecas", 926], ["ordono2", "sanchas", 923], ["fernan", "sanchas", 932], ["ramiro2", "urracas", 932], ["ordono3", "urracaf", 951], ["ordono4", "urracaf", 958], ["sancho2p", "urracaf", 962], ["bermudo2", "elvirag", 991],
  ["sancho1p", "toda", 905], ["abdallah", "oneca", 862],
);

{
const neu = {
  west: [["stammler", 877, 879], ["ludwig3w", 879, 882], ["karlmannw", 879, 884], ["karl3", 885, 887], ["odo", 888, 898], ["einfalt", 898, 922], ["robert1", 922, 923], ["rudolff", 923, 936], ["ludwigue", 936, 954], ["lotharf", 954, 986], ["ludwig5", 986, 987], ["capet", 987, 996], ["robert2", 996, 1031]],
  mitte: [["lothar2", 855, 869]],
  ost: [["karlmannb", 876, 879], ["ludwigj", 876, 882], ["karl3", 876, 887], ["arnulfk", 887, 899], ["ludwigkind", 900, 911], ["konrad1", 911, 918], ["heinrich1", 919, 936], ["otto1", 936, 973], ["otto2", 973, 983], ["otto3", 983, 1002]],
  bayern: [["karlmannb", 876, 880], ["ludwigj", 880, 882], ["karl3", 882, 887], ["arnulfk", 887, 899], ["ludwigkind", 899, 907], ["arnulfb", 907, 937], ["eberhardb", 937, 938], ["berthold", 938, 947], ["heinrichb1", 947, 955], ["heinrichb2", 955, 976], ["ottos", 976, 982], ["heinrichb3", 983, 985], ["heinrichb2", 985, 995], ["heinrichb4", 995, 1004]],
  sachsen: [["liudolf", 850, 866, "?"], ["brun", 866, 880, "?"], ["ottoerl", 880, 912], ["heinrich1", 912, 936], ["otto1", 936, 961], ["billung", 961, 973], ["bernhard1", 973, 1011]],
  aquitanien: [["karlkind", 855, 866], ["stammler", 866, 877], ["ramnulf2", 887, 890], ["wilhelm1a", 893, 918], ["wilhelm2a", 918, 926], ["acfred", 926, 927], ["ebalus", 927, 932], ["raimundp", 932, 936, "?"], ["raimund2", 936, 955, "?"], ["hugom", 955, 956], ["wilhelm3", 962, 963], ["wilhelm4", 963, 995], ["wilhelm5", 995, 1030]],
  italien: [["karlk", 875, 877], ["karlmannb", 877, 879], ["karl3", 879, 887], ["berengar1", 888, 924], ["guido3", 889, 894], ["lambertk", 891, 898], ["arnulfk", 894, 899], ["ludwigblind", 900, 905], ["rudolf2", 922, 926], ["hugoarles", 926, 947], ["lotharit", 947, 950], ["berengar2", 950, 961], ["otto1", 961, 973], ["otto2", 973, 983], ["otto3", 983, 1002]],
  rom: [["benedikt3", 855, 858], ["nikolaus1", 858, 867], ["hadrian2", 867, 872], ["johannes8", 872, 882], ["marinus1", 882, 884], ["hadrian3", 884, 885], ["stephan5", 885, 891], ["formosus", 891, 896], ["bonifatius6", 896, 896], ["stephan6", 896, 897], ["romanus", 897, 897], ["theodor2", 897, 897], ["johannes9", 898, 900], ["benedikt4", 900, 903], ["leo5p", 903, 903], ["sergius3", 904, 911], ["anastasius3", 911, 913], ["lando", 913, 914], ["johannes10", 914, 928], ["leo6p", 928, 928], ["stephan7", 929, 931], ["johannes11", 931, 935], ["leo7p", 936, 939], ["stephan8", 939, 942], ["marinus2", 942, 946], ["agapet2", 946, 955], ["johannes12", 955, 964], ["benedikt5", 964, 964], ["leo8p", 964, 965], ["johannes13", 965, 972], ["benedikt6", 973, 974], ["benedikt7", 974, 983], ["johannes14", 983, 984], ["johannes15", 985, 996], ["gregor5", 996, 999], ["silvester2", 999, 1003]],
  spoleto: [["lamberts", 859, 871], ["suppo2", 871, 874], ["lamberts", 875, 879], ["guido2s", 879, 882, "?"], ["guido3", 882, 894], ["lambertk", 894, 898], ["guido4", 895, 897], ["alberich1", 898, 922], ["bonifaz1", 923, 928], ["theobald1", 933, 936], ["anskar", 936, 940], ["sarlio", 940, 943], ["hubert", 943, 946], ["bonifaz2", 946, 953], ["theobald2", 953, 959], ["transamund3", 959, 967], ["pandulf1", 967, 981], ["transamund4", 982, 989], ["hugot", 989, 999], ["ademar", 999, 1003, "?"]],
  benevent: [["radelgar", 851, 854], ["adelchisb", 854, 878], ["gaideris", 878, 881], ["radelchis2", 881, 884], ["aiulf2", 884, 891], ["orsob", 891, 892], ["guido4", 895, 897], ["radelchis2", 897, 900], ["atenulf1", 900, 910], ["landulf1", 910, 943], ["landulf2", 943, 961], ["pandulf1", 961, 981], ["landulf4", 981, 982], ["pandulf2", 982, 1014]],
  venedig: [["orso1", 864, 881], ["giovanni2", 881, 887], ["candiano1", 887, 887], ["tribuno", 888, 912], ["orso2", 912, 932], ["candiano2", 932, 939], ["badoer", 939, 942], ["candiano3", 942, 959], ["candiano4", 959, 976], ["orseolo1", 976, 978], ["vitale", 978, 979], ["memmo", 979, 991], ["orseolo2", 991, 1009]],
  byzanz: [["basil1", 867, 886], ["leo6b", 886, 912], ["alexander", 912, 913], ["konst7", 913, 959], ["romanos1", 920, 944], ["romanos2", 959, 963], ["nikeph2", 963, 969], ["joh1", 969, 976], ["basil2", 976, 1025]],
  bulgarien: [["boris1", 852, 889], ["wladimirb", 889, 893], ["simeon", 893, 927], ["peter1", 927, 969], ["boris2", 969, 971], ["romanb", 977, 997, "?"], ["samuel", 997, 1014]],
  serbien: [["mutimir", 851, 891, "?"], ["pribislav", 891, 892], ["petars", 892, 917], ["pavle", 917, 921], ["zaharija", 921, 925, "?"], ["caslav", 927, 950, "?"]],
  kroatien: [["domagoj", 864, 876], ["iljko", 876, 878], ["zdeslav", 878, 879], ["branimir", 879, 892], ["muncimir", 892, 910], ["tomislav", 910, 928, "?"], ["trpimir2", 928, 935, "?"], ["kresimir1", 935, 945, "?"], ["miroslav", 945, 949], ["kresimir2", 949, 969], ["drzislav", 969, 997], ["svetoslav", 997, 1000], ["gojslav", 1000, 1020]],
  pannonien: [["pribina", 846, 861, "?"], ["kocel", 861, 876, "?"], ["braslav", 884, 900, "?"]],
  obotriten: [["nakon", 954, 966, "?"], ["mstivoj", 966, 990, "?"], ["mstislav", 990, 1018, "?"]],
  daenemark: [["horik2", 854, 870, "?"], ["sigfred2", 873, 891, "?"], ["gorm", 936, 958, "?"], ["blauzahn", 958, 986], ["sven", 986, 1014]],
  asturien: [["alfonso3", 866, 910], ["garcial", 910, 914], ["ordono2", 914, 924], ["fruela2", 924, 925], ["alfonsofr", 925, 926], ["alfonso4", 926, 931], ["ramiro2", 931, 951], ["ordono3", 951, 956], ["sancho1l", 956, 958], ["ordono4", 958, 960], ["sancho1l", 960, 966], ["ramiro3", 966, 985], ["bermudo2", 985, 999], ["alfonso5", 999, 1028]],
  cordoba: [["muhammad1", 852, 886], ["mundhir", 886, 888], ["abdallah", 888, 912], ["abd3", 912, 961], ["hakam2", 961, 976], ["hisham2", 976, 1009]],
  pamplona: [["garciain", 851, 882], ["fortun", 882, 905], ["sancho1p", 905, 925], ["jimeno", 925, 931], ["garcias1", 931, 970], ["sancho2p", 970, 994], ["garcias2", 994, 1000, "?"]],
  mercien: [["burgred", 852, 874], ["ceolwulf2", 874, 879, "?"], ["aethelredm", 883, 911], ["aethelflaed", 911, 918], ["aelfwynn", 918, 918]],
  wessex: [["aethelbaldw", 858, 860], ["aethelberhtw", 860, 865], ["aethelredw", 865, 871], ["alfred", 871, 899], ["edward", 899, 924], ["aethelstan", 924, 939], ["edmund", 939, 946], ["eadred", 946, 955], ["eadwig", 955, 959], ["edgar", 959, 975], ["edwardm", 975, 978], ["aethelredu", 978, 1013]],
  northumbrien: [["aella", 863, 867, "?"], ["egbertn", 867, 872, "?"], ["halfdan", 875, 877, "?"], ["guthred", 883, 895, "?"], ["ragnall", 918, 921], ["sitric", 921, 927], ["aethelstan", 927, 939], ["olafg", 939, 941], ["olafc", 941, 944], ["edmund", 944, 946], ["erikb", 947, 948, "?"], ["olafc", 949, 952, "?"], ["erikb", 952, 954, "?"]],
  kent: [["aethelwulf", 855, 858], ["aethelberhtw", 858, 865]],
  ostanglien: [["edmundo", 855, 869], ["guthrum", 879, 890], ["eohric", 890, 902], ["guthrum2", 902, 917]],
  gwynedd: [["anarawd", 878, 916], ["idwal", 916, 942], ["hyweldda", 942, 950], ["iago", 950, 979], ["ieuaf", 950, 969], ["hywelie", 979, 985], ["cadwallon", 985, 986], ["maredudd", 986, 999], ["cynanh", 999, 1005]],
  powys: [["rhodrimawr", 855, 878]],
  pikten: [["donald1", 858, 862], ["konst1s", 862, 877], ["aeds", 877, 878], ["giric", 878, 889, "?"], ["donald2", 889, 900], ["konst2s", 900, 943], ["malcolm1", 943, 954], ["indulf", 954, 962], ["dub", 962, 967], ["culen", 967, 971], ["kenneth2", 971, 995], ["konst3s", 995, 997], ["kenneth3", 997, 1005]],
  irland: [["findliath", 862, 879], ["flann", 879, 916], ["glundub", 916, 919], ["donn", 919, 944], ["congalach", 944, 956], ["uaneill", 956, 980], ["sechnaill2", 980, 1002]],
  leinster: [["tuathalm", 851, 854, "?"], ["ruarc", 854, 862, "?"], ["muirecan", 862, 863, "?"], ["dunlaing", 863, 869, "?"], ["ailill", 869, 871, "?"], ["domnallmu", 871, 884, "?"], ["muiredachl2", 884, 885, "?"], ["cerball", 885, 909], ["augaire", 909, 917], ["faelan2", 917, 942], ["lorcanf", 942, 943], ["branfionn", 943, 947], ["tuathalu", 947, 958], ["cellachf", 958, 966], ["murchadb", 966, 972], ["ugaire", 972, 978], ["domnallcl", 978, 984], ["donnchadcl", 984, 1003]],
  munster: [["olchobarc", 847, 851], ["ailgenan", 851, 853], ["gualae", 853, 859], ["cennf", 859, 872], ["dunchadd", 872, 888], ["dublachtna", 888, 895], ["finguine", 895, 902], ["cormac", 902, 908], ["flaithb", 908, 944, "?"], ["cellachan", 944, 954, "?"], ["fathardaig", 954, 957], ["dubda", 957, 959], ["fergraid", 959, 961], ["donnchadc", 961, 963], ["mathgamain", 970, 976], ["maelmuad", 976, 978], ["brian", 978, 1014]],
  connacht: [["mugron", 848, 872], ["conchobart", 872, 882], ["aedc", 882, 888], ["tadgc", 888, 900], ["cathalc", 900, 925], ["tadgca", 925, 956], ["ruairc", 956, 967], ["conchobarta", 967, 973], ["cathalta", 973, 1010]],
  ulster: [["lethlobar", 857, 873], ["ainbith", 873, 882], ["airemon", 882, 886], ["becc", 886, 893], ["muiredacheo", 893, 895], ["mocheirge", 895, 896], ["aitith", 896, 898], ["aedeo", 898, 919], ["dubgall", 919, 925], ["loingsech", 925, 932], ["eochaidc", 932, 937], ["matudana", 937, 950], ["ardgal", 950, 970], ["niallu", 970, 971], ["aedl", 971, 972], ["eochaida", 972, 1004]],
};
const r = id => REICHE.find(x => x[0] === id);
for (const id in neu) r(id)[7].push(...neu[id]);
r("bayern")[7].find(h => h[0] === "ludwigd")[2] = 876;
const um = (id, name, titel, hinweis) => { if (name) r(id)[1] = name; if (titel) r(id)[2] = titel; if (hinweis) r(id)[8] = hinweis; };
um("mitte", "Mittelreich", "Kaiser, ab 855 König von Lotharingien", "Das Reich zwischen Ost und West. 855 wurde es unter drei Brüdern geteilt, der Norden hieß nun Lotharingien.");
um("ost", "Ostfrankenreich", "König", "Daraus entstand das deutsche Königreich. Seit 962 trugen seine Herrscher auch die Kaiserkrone.");
um("west", "Westfrankenreich", "König", "Daraus entstand Frankreich.");
um("bayern", "", "Herzog, zeitweise König oder Verwalter", "Ab 788 Teil des Frankenreichs, später eines der Herzogtümer im Ostfrankenreich.");
um("sachsen", "", "Anführer, später Herzog", "Bis 785 Widerstand gegen Karl. Seit etwa 850 stellte die Familie der Liudolfinger die Herzöge.");
um("aquitanien", "", "Herzog, zeitweise Unterkönig", "Ab 768 unter fränkischer Oberherrschaft, später ein Herzogtum im Westfrankenreich.");
um("italien", "Italien", "", "Das frühere Langobardenreich, seit 774 in fränkischer Hand. Seit 888 stritten viele um die Krone, ab 961 trugen sie die Ottonen.");
um("asturien", "Asturien und León", "König", "910 wurde León zur Hauptstadt.");
um("cordoba", "Córdoba", "Emir, ab 929 Kalif");
um("bulgarien", "", "Khan, später Fürst und Zar");
um("wessex", "Wessex und England", "König", "Seit Æthelstan (927) Könige ganz Englands.");
um("mercien", "", "König, ab 883 Herr oder Herrin der Mercier");
um("northumbrien", "", "König", "Ab 867 herrschten in York meist Wikinger. 954 kam das Land endgültig zu England.");
um("ostanglien", "", "König", "Ab 869 unter Wikingern, 917 von Wessex erobert.");
um("pikten", "Pikten und Alba", "König", "Um 900 wurde aus dem Reich der Pikten das Königreich Alba, der Kern Schottlands.");
um("daenemark", "", "König", "Lange Abschnitte des 9. und 10. Jahrhunderts sind kaum überliefert.");
um("pannonien", "", "Fürst", "Um 900 eroberten die Ungarn das Gebiet.");
um("powys", "", "König", "Nach 855 mit Gwynedd verbunden.");

const nach = (id, ...neue) => REICHE.splice(REICHE.findIndex(x => x[0] === id) + 1, 0, ...neue);
nach("ost", ["burgund", "Hochburgund", "König", 7.0, 46.22, "Schweiz, Frankreich", 2, [["rudolf1", 888, 912], ["rudolf2", 912, 937], ["konradb", 937, 993], ["rudolf3", 993, 1032]], "Um 933 mit Niederburgund vereint."],
  ["provence", "Niederburgund (Provence)", "König", 4.87, 45.0, "Frankreich", 3, [["karlprov", 855, 863], ["ludwig2", 863, 875], ["karlk", 875, 877], ["stammler", 877, 879], ["boso", 879, 887], ["ludwigblind", 887, 928], ["hugoarles", 928, 933, "?"]]]);
nach("aquitanien", ["normandie", "Normandie", "Graf, später Herzog", 1.1, 49.44, "Frankreich", 2, [["rollo", 911, 927], ["wilhelmn", 927, 942], ["richard1", 942, 996], ["richard2", 996, 1026]], "Von Wikingern gegründet, unter der Oberhoheit des westfränkischen Königs."],
  ["flandern", "Flandern", "Graf", 3.22, 51.21, "Belgien, Frankreich", 3, [["balduin1", 862, 879], ["balduin2", 879, 918], ["arnulf1f", 918, 965], ["balduin3", 958, 962], ["arnulf2f", 965, 987], ["balduin4", 987, 1035]]],
  ["bretagne", "Bretagne", "Fürst, zeitweise König oder Herzog", -2.4, 47.95, "Frankreich", 2, [["nominoe", 845, 851], ["erispoe", 851, 857], ["salomon", 857, 874], ["alan1", 890, 907], ["alan2", 938, 952], ["conan1", 990, 992], ["gottfried", 992, 1008]], "Zwischen 907 und 938 beherrschten Wikinger das Land."]);
nach("pamplona", ["kastilien", "Kastilien", "Graf", -3.7, 42.0, "Spanien", 3, [["rodrigo", 850, 873], ["porcelos", 873, 885], ["munio", 899, 909, "?"], ["gonzalof", 912, 916, "?"], ["nunof", 922, 926, "?"], ["fernan", 931, 970], ["garciaf", 970, 995], ["sanchog", 995, 1017]], "Grafschaft unter der Oberhoheit Leóns, die immer selbstständiger wurde."],
  ["barcelona", "Barcelona", "Graf", 2.17, 41.38, "Spanien", 2, [["sunifred", 844, 848], ["wilhelms", 848, 850], ["aleran", 850, 852], ["odalric", 852, 858], ["humfrid", 858, 864], ["bernhardg", 865, 878], ["wilfried1", 878, 897], ["wilfried2", 897, 911], ["sunyer", 911, 947], ["miro", 947, 966], ["borrell2", 947, 992], ["ramonb", 992, 1017]]]);
nach("powys", ["deheubarth", "Deheubarth", "König", -4.02, 51.88, "Wales", 4, [["hyweldda", 920, 950], ["owain", 950, 986], ["maredudd", 986, 999]]]);
nach("daenemark", ["norwegen", "Norwegen", "König oder Jarl", 5.5, 59.3, "Norwegen", 1, [["haraldh", 872, 932, "?"], ["erikb", 932, 934, "?"], ["haakon", 934, 961, "?"], ["graumantel", 961, 970, "?"], ["haakonj", 970, 995], ["olaftr", 995, 1000], ["erikj", 1000, 1015]]],
  ["schweden", "Schweden", "König", 17.72, 59.62, "Schweden", 1, [["segersaell", 970, 995, "?"], ["olofs", 995, 1022, "?"]], "Frühere Könige sind nur aus Sagen bekannt."]);
nach("obotriten", ["maehren", "Mähren", "Fürst", 17.1, 48.85, "Tschechien, Slowakei", 2, [["mojmir1", 833, 846, "?"], ["rastislav", 846, 870], ["svatopluk", 870, 894], ["mojmir2", 894, 906, "?"]], "Das Großmährische Reich zerfiel nach 900 unter den Angriffen der Ungarn."],
  ["boehmen", "Böhmen", "Herzog", 14.42, 50.08, "Tschechien", 1, [["borivoj", 870, 889, "?"], ["spytihnev", 894, 915], ["vratislav", 915, 921], ["wenzel", 921, 935, "?"], ["boleslav1", 935, 972, "?"], ["boleslav2", 972, 999], ["boleslav3", 999, 1002]]],
  ["polen", "Polen", "Herzog", 17.6, 52.53, "Polen", 1, [["lestek", 930, 950, "?"], ["siemomysl", 950, 960, "?"], ["mieszko", 960, 992], ["boleslaw", 992, 1025]], "Die Fürsten vor Mieszko sind nur aus späterer Überlieferung bekannt."],
  ["ungarn", "Ungarn", "Großfürst", 18.74, 47.4, "Ungarn, Slowakei, Rumänien", 1, [["arpad", 895, 907, "?"], ["zoltan", 907, 947, "?"], ["fajsz", 947, 955, "?"], ["taksony", 955, 972, "?"], ["geza", 972, 997, "?"], ["stephanu", 997, 1038]]],
  ["kiew", "Kiewer Rus", "Fürst", 30.52, 50.45, "Ukraine, Russland, Belarus", 1, [["oleg", 882, 912, "?"], ["igor", 912, 945, "?"], ["olga", 945, 962], ["swjatoslaw", 962, 972], ["jaropolk", 972, 980], ["wladimir", 980, 1015]]]);
}

// Zeiträume, in denen ein Reich überhaupt gezeigt wird (ohne Eintrag: immer)
const ZEIT = {
  franken: [[750, 843]], west: [[843, 1000]], mitte: [[843, 869]], ost: [[843, 1000]], sachsen: [[750, 785], [850, 1000]], burgund: [[888, 1000]], provence: [[855, 933]],
  normandie: [[911, 1000]], flandern: [[862, 1000]], bretagne: [[845, 1000]], kastilien: [[850, 1000]], barcelona: [[844, 1000]], pamplona: [[824, 1000]], pannonien: [[790, 900]],
  mercien: [[750, 918]], northumbrien: [[750, 954]], kent: [[750, 865]], essex: [[750, 825]], ostanglien: [[750, 917]], powys: [[750, 878]], deheubarth: [[920, 1000]],
  norwegen: [[872, 1000]], schweden: [[970, 1000]], maehren: [[833, 906]], boehmen: [[870, 1000]], polen: [[930, 1000]], ungarn: [[895, 1000]], kiew: [[882, 1000]],
};

// Herrscherlisten der englischen Wikipedia zum Nachschlagen
const LISTEN = {
  west: "List_of_French_monarchs", ost: "List_of_monarchs_of_Germany", bayern: "List_of_rulers_of_Bavaria", sachsen: "List_of_rulers_of_Saxony", burgund: "List_of_kings_of_Burgundy", provence: "List_of_kings_of_Burgundy",
  aquitanien: "Duke_of_Aquitaine", normandie: "Duke_of_Normandy", flandern: "Count_of_Flanders", italien: "King_of_Italy", spoleto: "Duke_of_Spoleto", venedig: "List_of_doges_of_Venice", rom: "List_of_popes",
  byzanz: "List_of_Byzantine_emperors", bulgarien: "List_of_Bulgarian_monarchs", serbien: "List_of_Serbian_monarchs", kroatien: "List_of_dukes_and_kings_of_Croatia", daenemark: "List_of_monarchs_of_Denmark", norwegen: "List_of_monarchs_of_Norway",
  schweden: "List_of_monarchs_of_Sweden", maehren: "Great_Moravia", boehmen: "List_of_Bohemian_monarchs", polen: "List_of_Polish_monarchs", ungarn: "List_of_Hungarian_monarchs", kiew: "Grand_Prince_of_Kiev", asturien: "List_of_Leonese_monarchs",
  pamplona: "List_of_Navarrese_monarchs", kastilien: "List_of_Castilian_counts", barcelona: "Count_of_Barcelona", wessex: "List_of_English_monarchs", mercien: "List_of_monarchs_of_Mercia", northumbrien: "List_of_monarchs_of_Northumbria",
  ostanglien: "List_of_monarchs_of_East_Anglia", gwynedd: "List_of_rulers_of_Gwynedd", pikten: "List_of_Scottish_monarchs", irland: "List_of_High_Kings_of_Ireland", leinster: "List_of_kings_of_Leinster", munster: "List_of_kings_of_Munster",
  connacht: "List_of_kings_of_Connacht", ulster: "List_of_kings_of_Ulster",
};

EREIGNISSE.push(
  [862, "Balduin von Flandern brennt mit Judith durch, der Tochter Karls des Kahlen."],
  [871, "Alfred der Große wird König von Wessex."],
  [882, "Kiew wird der Überlieferung nach Zentrum der Rus."],
  [887, "Karl der Dicke wird gestürzt, das Frankenreich zerfällt endgültig."],
  [895, "Die Ungarn ziehen unter Árpád in das Karpatenbecken."],
  [911, "Der Wikinger Rollo bekommt das Land, aus dem die Normandie wird."],
  [919, "Mit Heinrich I. beginnt die Zeit der Ottonen."],
  [929, "Abd ar-Rahman III. macht sich in Córdoba zum Kalifen."],
  [955, "Otto der Große besiegt die Ungarn auf dem Lechfeld."],
  [962, "Otto der Große wird in Rom zum Kaiser gekrönt."],
  [966, "Mieszko I. von Polen lässt sich taufen."],
  [972, "Otto II. heiratet die Byzantinerin Theophanu."],
  [987, "Hugo Capet wird König und begründet die Kapetinger."],
  [988, "Wladimir von Kiew lässt die Rus taufen."],
  [1000, "Otto III. besucht Bolesław in Gnesen. Stephan steht vor der Krönung zum ersten König Ungarns."],
);
