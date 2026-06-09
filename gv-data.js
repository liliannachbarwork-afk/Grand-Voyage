/* gv-data.js — kanonische Beispieldaten fuer den Reiseziele-Bereich.
   Alles haengt ueber das Feld "region" (Slug) zusammen.
   Neue Orte, Unterkuenfte, Erlebnisse oder Artikel: hier ergaenzen, fertig. */
window.GV = {

  regions: [
    {
      slug:"cote-dazur", name:"Côte d'Azur", eyebrow:"Frankreich, Mittelmeer", count:29,
      tagline:"Wo das Licht des Südens den Tag verlangsamt.",
      teaser:"Pinien, Felsbuchten und Villen, die zum Meer hin offen stehen. Die Riviera zeigt sich am schönsten dort, wo es leise bleibt.",
      hero:"1533105079780-92b9be482077", card:"1533105079780-92b9be482077",
      intro:[
        "Zwischen Saint Tropez und Menton reiht sich eine Küste, die seit über hundert Jahren Maler, Schriftsteller und Reisende anzieht. Das Licht ist hier weicher als anderswo, die Farben sind klarer, und das Meer wechselt im Lauf des Tages durch jeden Ton von Türkis bis Tiefblau.",
        "Unsere Residenzen liegen bewusst abseits der Promenaden, in den Hügeln über den Buchten oder hinter alten Steinmauern. Jede ist so gewählt, dass der Süden nicht nur vor der Tür liegt, sondern im ganzen Haus spürbar bleibt."
      ]
    },
    {
      slug:"toskana", name:"Toskana", eyebrow:"Italien, Hügelland", count:22,
      tagline:"Tafeln unter Zypressen, Stille zwischen den Hügeln.",
      teaser:"Sanfte Hänge, Weinberge bis zum Horizont und Landhäuser aus warmem Stein. Die Toskana ist der Ort für lange Tische und längere Abende.",
      hero:"1455390582262-044cdead277a", card:"1600596542815-ffad4c1539a9",
      intro:[
        "Die Toskana lebt vom Rhythmus des Landes. Morgens liegt Nebel in den Tälern, mittags steht die Sonne über den Weinbergen, und abends versammelt sich alles um einen Tisch im Freien. Zwischen Florenz und Siena finden sich Landgüter, die seit Generationen bewirtschaftet werden.",
        "Unsere Häuser hier sind keine Kulissen, sondern bewohnte Geschichten. Olivenhaine, eigene Weinkeller und Küchen, in denen noch am Holzofen gebacken wird, gehören selbstverständlich dazu."
      ]
    },
    {
      slug:"alpen", name:"Alpen & Tirol", eyebrow:"Österreich, Bergwelt", count:38,
      tagline:"Wenn der erste Schnee zum Ereignis wird.",
      teaser:"Chalets mit Weitblick, Kaminfeuer und der ersten Spur im frischen Schnee. Die Alpen verbinden Rückzug und Weite in einem Bild.",
      hero:"1506905925346-21bda4d32df4", card:"1454496522488-7a8e488e8606",
      intro:[
        "Die Tiroler Bergwelt ist im Winter wie im Sommer ein Versprechen. Im Dezember verwandelt der erste Schnee die Hänge in eine stille Fläche, im Juli führen dieselben Wege zu Almwiesen und klaren Bergseen. Höhe schafft hier Abstand vom Alltag.",
        "Unsere Chalets sind aus altem Holz gebaut oder behutsam erneuert. Sauna, Kamin und große Fenster zum Tal sind kein Luxus, sondern die Art, wie man in den Bergen wohnt."
      ]
    },
    {
      slug:"schweizer-seen", name:"Schweizer Seen", eyebrow:"Schweiz, Seenlandschaft", count:17,
      tagline:"Klares Wasser, klare Linien.",
      teaser:"Seen wie Spiegel, Berge im Rücken und Häuser mit eigenem Steg. Die Schweiz reduziert das Reisen auf das Wesentliche.",
      hero:"1501785888041-af3ef285b470", card:"1518780664697-55e3ad937233",
      intro:[
        "Am Genfersee, am Vierwaldstättersee oder am Lago Maggiore trifft alpine Klarheit auf mediterrane Ruhe. Das Wasser ist kühl und durchsichtig, die Ufer sind gepflegt, und über allem liegt eine Ordnung, die das Ankommen leicht macht.",
        "Viele unserer Häuser haben eigenen Seezugang oder einen Bootssteg. Morgens auf dem Wasser, mittags in den Bergen und abends auf der Terrasse: hier liegt all das nah beieinander."
      ]
    },
    {
      slug:"ostsee", name:"Ostsee", eyebrow:"Deutschland, Küste", count:24,
      tagline:"Rauer Charme, weiter Himmel.",
      teaser:"Dünen, Reet und ein Horizont, der kein Ende kennt. Die Ostsee ist Erholung ohne Aufhebens, das ganze Jahr.",
      hero:"1507525428034-b723cf961d3e", card:"1542314831-068cd1dbfeeb",
      intro:[
        "Die Ostseeküste ist die leiseste unter unseren Regionen. Der Wind formt die Dünen, das Licht ist nordisch klar, und der Strand bleibt auch im Sommer weit genug für jeden. Hier zählt nicht das Programm, sondern der lange Spaziergang.",
        "Reethäuser und Kapitänsvillen prägen die Orte. Unsere Auswahl steht für ehrliche Materialien, Kaminwärme an kühlen Abenden und die Nähe zum Wasser, ohne dass es je laut wird."
      ]
    }
  ],

  stays: [
    {id:"prop_001", name:"Villa Méridienne", region:"cote-dazur", guests:8, beds:4, baths:3, feat:"Pool", price:1290, rating:"4.96", gvs:96, img:"1613490493576-7fde63acd811"},
    {id:"prop_002", name:"Mas des Oliviers", region:"cote-dazur", guests:6, beds:3, baths:2, feat:"Meerblick", price:980, rating:"4.91", gvs:94, img:"1564013799919-ab600027ffc6"},
    {id:"prop_003", name:"Podere Vingone", region:"toskana", guests:10, beds:5, baths:4, feat:"Weinberg", price:1150, rating:"4.94", gvs:95, img:"1600596542815-ffad4c1539a9"},
    {id:"prop_004", name:"Casale Lucenta", region:"toskana", guests:6, beds:3, baths:3, feat:"Olivenhain", price:870, rating:"4.88", gvs:92, img:"1582268611958-ebfd161ef9cf"},
    {id:"prop_005", name:"Chalet Hochkönig", region:"alpen", guests:8, beds:4, baths:4, feat:"Kamin", price:1420, rating:"4.97", gvs:97, img:"1600585154340-be6161a56a0c"},
    {id:"prop_006", name:"Lodge Arlberg", region:"alpen", guests:6, beds:3, baths:2, feat:"Sauna", price:1180, rating:"4.90", gvs:93, img:"1617103996702-96ff29b1c467"},
    {id:"prop_007", name:"Villa Lago", region:"schweizer-seen", guests:6, beds:3, baths:3, feat:"Seezugang", price:1340, rating:"4.95", gvs:96, img:"1600585154526-990dced4db0d"},
    {id:"prop_008", name:"Haus Seeblick", region:"schweizer-seen", guests:4, beds:2, baths:2, feat:"Bootssteg", price:940, rating:"4.86", gvs:91, img:"1600566753086-00f18fb6b3ea"},
    {id:"prop_009", name:"Reethaus Düne", region:"ostsee", guests:8, beds:4, baths:3, feat:"Kamin", price:760, rating:"4.89", gvs:92, img:"1512917774080-9991f1c4c750"},
    {id:"prop_010", name:"Kapitänsvilla", region:"ostsee", guests:6, beds:3, baths:2, feat:"Garten", price:690, rating:"4.84", gvs:90, img:"1583847268964-b28dc8f51f92"}
  ],

  experiences: [
    {id:"exp_001", slug:"segeltoern-sonnenuntergang", title:"Segeltörn bei Sonnenuntergang", region:"cote-dazur",
      teaser:"Zwei Stunden auf dem Mittelmeer, wenn die Küste golden wird.",
      sub:"Ein klassisches Holzboot, ein erfahrener Skipper und die Riviera von der schönsten Seite.",
      img:"1518780664697-55e3ad937233",
      info:[{k:"Dauer",v:"2 Stunden"},{k:"Saison",v:"Mai bis Oktober"},{k:"Gruppe",v:"bis 6 Personen"}],
      desc:[
        "Kurz bevor die Sonne den Horizont berührt, legt das Boot im kleinen Hafen ab. Der Skipper kennt jede Bucht der Umgebung und steuert die Stellen an, die vom Land aus niemand erreicht.",
        "An Bord gibt es einen leichten Apéritif aus der Region, während die Felsen langsam ihre Farbe wechseln. Wer mag, übernimmt selbst das Ruder, alle anderen lehnen sich einfach zurück.",
        "Zurück an Land ist es dunkel geworden, und der Abend in der Residenz beginnt mit dem Gefühl, den Tag vollständig ausgekostet zu haben."
      ]},
    {id:"exp_002", slug:"weinprobe-provence", title:"Weinprobe bei einem Winzer der Provence", region:"cote-dazur",
      teaser:"Rosé und Geschichten direkt vom Gut, zwischen den Rebzeilen.",
      sub:"Ein Nachmittag bei einer Familie, die seit vier Generationen Wein macht.",
      img:"1600596542815-ffad4c1539a9",
      info:[{k:"Dauer",v:"3 Stunden"},{k:"Saison",v:"ganzjährig"},{k:"Gruppe",v:"bis 8 Personen"}],
      desc:[
        "Das Weingut liegt eine kurze Fahrt landeinwärts, dort wo die Hügel sanft werden. Der Winzer führt persönlich durch Keller und Rebzeilen und erklärt, warum gerade dieser Boden den hellen Rosé der Provence prägt.",
        "Zur Verkostung kommen Brot, Oliven und Käse aus dem Ort. Es geht nicht um Fachsimpelei, sondern um das, was im Glas und auf dem Tisch steht."
      ]},
    {id:"exp_003", slug:"olivenernte-podere", title:"Olivenernte im Podere", region:"toskana",
      teaser:"Selbst pflücken, pressen, am langen Tisch verkosten.",
      sub:"Ein Tag im Olivenhain, der mit dem ersten eigenen Öl endet.",
      img:"1582268611958-ebfd161ef9cf",
      info:[{k:"Dauer",v:"halber Tag"},{k:"Saison",v:"Oktober, November"},{k:"Gruppe",v:"bis 10 Personen"}],
      desc:[
        "Im Spätherbst hängen die Oliven schwer an den Bäumen. Mit Netzen und kleinen Rechen wird geerntet, so wie es hier seit Jahrhunderten geschieht, und der ganze Hain riecht nach frischem Grün.",
        "In der Mühle des Guts wird die Ernte noch am selben Tag gepresst. Das junge Öl, kräftig und leicht scharf, kommt auf warmes Brot, dazu ein Glas Wein aus eigener Lese."
      ]},
    {id:"exp_004", slug:"trueffelsuche-eichenwald", title:"Trüffelsuche im Eichenwald", region:"toskana",
      teaser:"Mit Hund und Sucher in den Wäldern bei Siena.",
      sub:"Eine Morgenstunde im Wald, die mit einem besonderen Fund belohnt wird.",
      img:"1600210492493-0946911123ea",
      info:[{k:"Dauer",v:"2 bis 3 Stunden"},{k:"Saison",v:"September bis Dezember"},{k:"Gruppe",v:"bis 6 Personen"}],
      desc:[
        "Früh am Morgen, wenn der Boden noch feucht ist, führt der Trüffelsucher mit seinem Hund durch den Eichenwald. Der Hund kennt die Stellen genau und beginnt zu graben, sobald er fündig wird.",
        "Was gefunden wird, kommt anschließend in der Küche des Guts direkt auf frische Pasta. Mehr Frische zwischen Wald und Teller ist kaum möglich."
      ]},
    {id:"exp_005", slug:"skitour-morgenstunde", title:"Geführte Skitour zur Morgenstunde", region:"alpen",
      teaser:"Die erste Spur im frischen Schnee, bevor die Lifte öffnen.",
      sub:"Mit Bergführer hinauf, bevor der Tag beginnt, und im Pulverschnee hinunter.",
      img:"1454496522488-7a8e488e8606",
      info:[{k:"Dauer",v:"halber Tag"},{k:"Saison",v:"Dezember bis März"},{k:"Niveau",v:"geübt"}],
      desc:[
        "Noch im Dunkeln geht es los. Mit Fellen unter den Skiern führt der Bergführer Schritt für Schritt nach oben, während sich der Himmel über den Gipfeln langsam aufhellt.",
        "Oben angekommen wartet die Belohnung: ein Hang voll unberührtem Schnee und eine Abfahrt, die niemand vor einem gezogen hat. Zurück im Chalet schmeckt das Frühstück danach doppelt gut."
      ]},
    {id:"exp_006", slug:"fondue-almhuette", title:"Fondue auf der Almhütte", region:"alpen",
      teaser:"Ein Abend auf der Hütte, mit Käse, Kerzen und Bergblick.",
      sub:"Eine reservierte Hütte, ein Koch aus dem Tal und ein Abend ganz für sich.",
      img:"1617103996702-96ff29b1c467",
      info:[{k:"Dauer",v:"Abend"},{k:"Saison",v:"Dezember bis März"},{k:"Gruppe",v:"bis 12 Personen"}],
      desc:[
        "Mit dem Schlitten oder zu Fuß geht es hinauf zur Hütte, die für den Abend allein der Gruppe gehört. Drinnen brennt der Ofen, draußen liegt das Tal im letzten Licht.",
        "Ein Käsefondue nach altem Rezept steht im Mittelpunkt, dazu Wein und Brot aus der Region. Der Rückweg im Sternenlicht gehört zum Erlebnis dazu."
      ]},
    {id:"exp_007", slug:"holzboot-see", title:"Morgens mit dem Holzboot über den See", region:"schweizer-seen",
      teaser:"Ein klassisches Boot, glattes Wasser und die Berge im Spiegel.",
      sub:"Eine ruhige Stunde auf dem See, bevor der Tag erwacht.",
      img:"1600585154526-990dced4db0d",
      info:[{k:"Dauer",v:"1 bis 2 Stunden"},{k:"Saison",v:"Mai bis September"},{k:"Gruppe",v:"bis 5 Personen"}],
      desc:[
        "In der Frühe liegt der See oft spiegelglatt. Das Holzboot gleitet fast lautlos über das Wasser, und die Berge am Ufer verdoppeln sich in der Oberfläche.",
        "Unterwegs gibt es Kaffee und Gebäck an Bord. Wer möchte, springt an einer ruhigen Stelle ins klare Wasser, bevor es zurück zum Steg geht."
      ]},
    {id:"exp_008", slug:"kitesurf-duene", title:"Kitesurf-Stunde vor der Düne", region:"ostsee",
      teaser:"Wind, Wasser und der erste sichere Stand auf dem Board.",
      sub:"Eine Einführung mit Lehrer, die auch Anfänger aufs Brett bringt.",
      img:"1507525428034-b723cf961d3e",
      info:[{k:"Dauer",v:"2 Stunden"},{k:"Saison",v:"April bis Oktober"},{k:"Niveau",v:"Einsteiger willkommen"}],
      desc:[
        "Am breiten Strand vor der Düne gibt der Lehrer zuerst die Grundlagen an Land. Wie man den Schirm lenkt, wie man fällt, wie man wieder aufsteht.",
        "Dann geht es ins flache Wasser. Schon nach kurzer Zeit stehen die meisten zum ersten Mal auf dem Board, getragen von Wind und Welle."
      ]},
    {id:"exp_009", slug:"raeucherei-hafen", title:"Räucherei und Fischmarkt am Hafen", region:"ostsee",
      teaser:"Frischer Fisch, warmer Rauch und Geschichten vom Meer.",
      sub:"Ein Vormittag am Hafen, der zeigt, wie ehrlich Küste schmeckt.",
      img:"1583847268964-b28dc8f51f92",
      info:[{k:"Dauer",v:"halber Tag"},{k:"Saison",v:"ganzjährig"},{k:"Gruppe",v:"bis 8 Personen"}],
      desc:[
        "Der Tag beginnt am Hafen, wenn die Boote zurückkommen. In der kleinen Räucherei wird der Fang über Buchenholz geräuchert, und der Duft liegt über dem ganzen Kai.",
        "Bei einem Stück warmem Räucherfisch und einem Glas erzählen die Fischer vom Wetter und vom Meer. Ehrlicher kann ein Vormittag an der Ostsee kaum sein."
      ]}
  ],

  articles: [
    {id:"art_001", slug:"kunst-des-ankommens", title:"Die Kunst des Ankommens", region:"cote-dazur", theme:"Wohnen",
      meta:"Wohnen · 6 Min.", teaser:"Wie durchdachte Innenräume aus einem Aufenthalt ein Gefühl von Zuhause machen.",
      img:"1611892440504-42a792e24d32",
      leadp:"Ein guter Aufenthalt beginnt nicht mit der Buchung, sondern in dem Moment, in dem man die Tür öffnet und das Haus einen empfängt.",
      body:[
        {p:"Es sind selten die großen Gesten, die einen Ort besonders machen. Es ist das Licht, das morgens durch die richtigen Fenster fällt, der Stuhl, der genau dort steht, wo man ihn braucht, und die Stille, die ein gut gebautes Haus selbstverständlich mitbringt."},
        {h2:"Räume, die sich zurücknehmen"},
        {p:"Die schönsten Residenzen drängen sich nicht auf. Sie bieten Materialien, die mit der Zeit besser werden, und lassen der Landschaft draußen den Vortritt. Wer ankommt, soll nicht ein Interieur bewundern, sondern sich sofort wohlfühlen."},
        {pull:"Ein Haus ist dann gelungen, wenn man am zweiten Tag vergisst, dass man zu Gast ist."},
        {p:"Genau darauf achten wir bei jeder Aufnahme ins Portal. Nicht die teuerste Ausstattung entscheidet, sondern die Frage, ob ein Raum trägt, was ein Aufenthalt braucht."}
      ]},
    {id:"art_002", slug:"winterzauber-alpen", title:"Winterzauber in den Alpen", region:"alpen", theme:"Reise",
      meta:"Reise · 8 Min.", teaser:"Sieben Chalets mit Weitblick, in denen der erste Schnee zum Ereignis wird.",
      img:"1454496522488-7a8e488e8606",
      leadp:"Wenn der erste Schnee fällt, verändert sich in den Bergen alles, vor allem das Tempo.",
      body:[
        {p:"Der Winter in den Alpen hat seinen eigenen Klang. Die Welt wird leiser, die Tage kürzer, und ein Chalet mit Kaminfeuer wird vom Quartier zum Mittelpunkt der Reise."},
        {h2:"Höhe schafft Ruhe"},
        {p:"Über der Baumgrenze öffnet sich der Blick, und mit ihm der Kopf. Wer morgens als Erster die Spur zieht, kennt das Gefühl, für einen Moment ganz allein mit den Bergen zu sein."},
        {p:"Unsere Auswahl in der Region reicht vom kleinen Holzhaus für zwei bis zum großzügigen Chalet für die ganze Familie. Gemeinsam ist allen der Weitblick und die Wärme, die nach einem Tag im Schnee wartet."}
      ]},
    {id:"art_003", slug:"stille-buchten-cote-dazur", title:"Stille Buchten an der Côte d'Azur", region:"cote-dazur", theme:"Reise",
      meta:"Reise · 5 Min.", teaser:"Abseits der Promenaden: fünf Orte, die das Mittelmeer noch leise erleben lassen.",
      img:"1533105079780-92b9be482077",
      leadp:"Die Riviera ist berühmt für ihren Glanz, doch ihre schönsten Seiten liegen dort, wo es ruhig bleibt.",
      body:[
        {p:"Zwischen den bekannten Orten der Küste verbergen sich Buchten, die man nur zu Fuß oder vom Wasser aus erreicht. Pinien wachsen bis an den Fels, und das Meer ist hier so klar, dass man den Grund sieht."},
        {h2:"Das Mittelmeer, leise erlebt"},
        {p:"Wer früh kommt oder spät bleibt, hat diese Orte oft für sich. Ein Buch, ein Sprung ins Wasser, ein langer Mittag im Schatten: mehr braucht es nicht."},
        {pull:"Luxus an der Côte d'Azur heißt heute vor allem, Raum und Ruhe zu finden."}
      ]},
    {id:"art_004", slug:"tafeln-unter-zypressen", title:"Tafeln unter Zypressen", region:"toskana", theme:"Kulinarik",
      meta:"Kulinarik · 7 Min.", teaser:"Warum das lange Essen im Freien das Herz jeder Toskana-Reise ist.",
      img:"1600596542815-ffad4c1539a9",
      leadp:"In der Toskana ist der Tisch der eigentliche Mittelpunkt des Hauses, gern unter freiem Himmel.",
      body:[
        {p:"Ein toskanischer Abend hat keine Eile. Er beginnt mit einem Glas, während die Sonne hinter den Hügeln verschwindet, und endet, wenn die letzte Kerze heruntergebrannt ist."},
        {h2:"Vom Garten auf den Tisch"},
        {p:"Was auf den Tisch kommt, wächst oft nur wenige Schritte entfernt. Tomaten, Kräuter, Olivenöl aus eigener Presse und Wein vom Hang nebenan. Einfache Zutaten, mit Sorgfalt zubereitet."},
        {p:"Viele unserer Häuser in der Region haben genau dafür den richtigen Ort: einen langen Steintisch im Schatten der Zypressen, gemacht für Abende, die niemand beenden möchte."}
      ]},
    {id:"art_005", slug:"morgen-auf-dem-see", title:"Ein Morgen auf dem See", region:"schweizer-seen", theme:"Natur",
      meta:"Natur · 5 Min.", teaser:"Warum die ruhigste Stunde des Tages am Wasser die schönste ist.",
      img:"1501785888041-af3ef285b470",
      leadp:"Bevor der Tag beginnt, gehört der See sich selbst, und für einen Moment auch denen, die früh aufstehen.",
      body:[
        {p:"In der ersten Stunde nach Sonnenaufgang liegt das Wasser oft vollkommen still. Die Berge spiegeln sich darin, und die Luft ist kühl und klar."},
        {h2:"Klarheit am Wasser"},
        {p:"Ein Sprung ins kalte Wasser oder eine ruhige Runde im Boot, mehr braucht ein guter Morgen am See nicht. Danach schmeckt der Kaffee auf der Terrasse anders."},
        {p:"Unsere Häuser an den Schweizer Seen liegen so, dass dieser Morgen direkt vor der Tür beginnt, oft mit eigenem Steg."}
      ]},
    {id:"art_006", slug:"weiter-himmel-ostsee", title:"Weiter Himmel über der Ostsee", region:"ostsee", theme:"Reise",
      meta:"Reise · 6 Min.", teaser:"Eine Region für lange Spaziergänge und das ganze Jahr.",
      img:"1507525428034-b723cf961d3e",
      leadp:"Die Ostsee verlangt nichts. Sie bietet Weite, Wind und die Freiheit, einfach nichts zu tun.",
      body:[
        {p:"Anders als der Süden lebt die Ostsee nicht vom Sommer allein. Im Herbst zeigt sie ihre dramatische Seite, im Winter ihre stille, und selbst bei rauem Wetter lohnt der Weg an den Strand."},
        {h2:"Erholung ohne Aufhebens"},
        {p:"Ein Reethaus mit Kamin, ein langer Strandspaziergang und frischer Fisch aus der Räucherei am Hafen. Die Ostsee macht es einem leicht, zur Ruhe zu kommen."},
        {pull:"Manchmal ist der weiteste Horizont der beste Grund zu reisen."}
      ]},
    {id:"art_007", slug:"haus-das-zur-region-passt", title:"Das Haus, das zur Region passt", region:"toskana", theme:"Wohnen",
      meta:"Wohnen · 6 Min.", teaser:"Warum gute Architektur immer von ihrem Ort erzählt.",
      img:"1582268611958-ebfd161ef9cf",
      leadp:"Ein Haus, das zu seiner Landschaft gehört, fühlt sich von der ersten Minute an richtig an.",
      body:[
        {p:"Ein Landgut in der Toskana ist aus anderem Stein gebaut als ein Chalet in Tirol, und das aus gutem Grund. Material, Form und Ausrichtung folgen dem Klima und der Geschichte des Ortes."},
        {h2:"Aus dem Ort gedacht"},
        {p:"Wir suchen Häuser, die nicht gegen ihre Umgebung stehen, sondern aus ihr heraus entstanden sind. Das macht den Aufenthalt stimmig, lange bevor man es in Worte fassen kann."},
        {p:"Genau diese Stimmigkeit fließt in den Grand Voyage Score ein, mit dem wir jede Residenz bewerten."}
      ]},
    {id:"art_008", slug:"erster-schnee-tirol", title:"Der erste Schnee in Tirol", region:"alpen", theme:"Natur",
      meta:"Natur · 5 Min.", teaser:"Ein kurzer Moment im Jahr, auf den die Berge das ganze Jahr warten.",
      img:"1506905925346-21bda4d32df4",
      leadp:"Es gibt diesen einen Morgen, an dem das Tal über Nacht weiß geworden ist.",
      body:[
        {p:"Der erste Schnee kommt oft leise. Am Abend liegt noch Herbst über den Hängen, am Morgen ist die Welt verwandelt, und alle Geräusche sind wie weggewischt."},
        {h2:"Ein Moment, den man teilen will"},
        {p:"Vom warmen Chalet aus betrachtet, ist dieser Morgen ein kleines Schauspiel. Ein Kaffee am Fenster, der Blick ins weiße Tal, und der Plan für den Tag schreibt sich von selbst."},
        {p:"Wer zur richtigen Zeit in den Bergen ist, erlebt diesen Übergang hautnah. Unsere Chalets in der Region sind dafür der beste Platz."}
      ]}
  ]
};
