/* All page text, in French (original), English and German.
   Each key matches a data-i18n="..." attribute in index.html.
   An array = several paragraphs. Strings may contain light HTML (<strong>, <em>). */

window.I18N = {
  /* ============================== FRANÇAIS ============================== */
  fr: {
    doc_title: "Débris en orbite : le coût de l’inaction",
    nav_evo: "Évolution", nav_causes: "Causes", nav_cons: "Conséquences", nav_sol: "Solutions",

    hero_eyebrow: "Travail de recherche · 2026",
    hero_title: "Débris<br>en orbite",
    hero_sub: "Le coût de l’inaction et les solutions possibles",
    hero_cta: "Commencer l’exploration",
    hero_scroll: "Faites défiler",
    hero_fact: "Autour de la Terre, une simulation : que se passe-t-il si l’on ne fait rien ?",

    sc_title: "Scénario : on ne fait rien",
    sc_active: "satellites actifs",
    sc_dead: "satellites hors service",
    sc_frag: "fragments",
    sc_base: "débris déjà présents",
    ph_launch: "On continue de lancer des satellites. Certains tombent en panne, puis se fragmentent.",
    ph_stop: "Les lancements s’arrêtent… mais les débris, eux, ne s’arrêtent pas.",
    ph_runaway: "Réaction en chaîne : chaque collision crée des fragments, qui provoquent d’autres collisions.",
    ph_end: "Point de non-retour : l’orbite est saturée et inutilisable.",
    sc_stopped: "arrêt des lancements",
    sc_objects: "objets en orbite",
    sc_note: "Illustration simplifiée, pas à l’échelle.",

    evo_title: "L’évolution de l’espace",
    evo_lead: "Plus le temps passe, plus le nombre d’objets en orbite s’accélère de manière exponentielle, bien plus vite qu’on ne le croit. L’étude de l’évolution de l’espace nous permet de voir le lien direct entre l’intérêt spatial et la prolifération des débris.",
    tl_year: "Année",
    tl_objects: "objets catalogués (approx., ESA)",
    tl_hint: "Continuez à défiler pour avancer dans le temps",
    ev_1957: "Spoutnik 1, premier objet humain en orbite",
    ev_1978: "Donald Kessler décrit la réaction en chaîne",
    ev_1996: "CERISE, premier satellite touché par un débris",
    ev_2007: "Test antisatellite chinois (Fengyun-1C)",
    ev_2009: "Collision Iridium-33 / Kosmos-2251",
    ev_2019: "Début des méga-constellations",
    ev_2021: "Test antisatellite russe (Cosmos 1408)",

    democ_title: "La démocratisation de l’espace",
    democ_body: [
      "L’ère spatiale débute le 4 octobre 1957 avec le lancement de Spoutnik 1 par l’Union soviétique. Cet événement marque un tournant mondial, car pour la première fois, un objet fabriqué par l’homme orbite autour de la Terre. Ce lancement marque les consciences et fait naître une véritable curiosité scientifique envers ce secteur encore niche. S’ensuivent les débuts de l’exploration orbitale et les premières missions spatiales.",
      "À partir des années 1990 (et surtout après 2000), l’espace est de plus en plus perçu comme un terrain fertile, riche en opportunités économiques et stratégiques. Les satellites de télécommunication et de navigation se multiplient, et les lancements deviennent plus fréquents. Les grandes puissances spatiales (USA, Russie, Chine) ne sont plus les seules à investir massivement ; les entreprises privées comme SpaceX et Blue Origin commencent à s’imposer sur le marché.",
      "Cette ouverture progressive du secteur à davantage de pays et d’entreprises marque une réelle démocratisation de l’espace, et explique en grande partie l’intérêt spatial d’aujourd’hui."
    ],
    stat1: "satellites lancés en orbite terrestre au total",
    stat2: "lancements orbitaux depuis 1957",
    stat3: "objets spatiaux suivis aujourd’hui",

    chart_title: "Vue d’ensemble des données orbitales",
    chart_body: [
      "Le diagramme présenté est issu de l’ESA (Agence spatiale européenne) et date de 2024. Il montre une rupture claire après 2010, avec une grande accélération à partir de 2020. En seulement dix ans, le nombre total d’objets passe d’environ 25 000 à près de 35 000. Ces données illustrent l’impact de la démocratisation du secteur spatial évoquée précédemment.",
      "Aujourd’hui, chaque lancement ajoute non seulement des satellites actifs (PL), mais aussi des fragments (PF, PD, RF, RD), des étages de fusées (RB) et des débris minuscules, non identifiables (UI). Cette accumulation rapide surcharge les orbites et augmente fortement le risque de collisions, ce qui transforme l’espace proche de la Terre en un environnement de plus en plus instable."
    ],
    chart_cap: "Évolution du nombre d’objets, toutes orbites confondues. Source : ESA, 2024. Cliquez pour agrandir.",

    causes_title: "Les causes",
    causes_lead: "Pour envisager des solutions efficaces, il est essentiel de comprendre comment cette accumulation s’est formée et pourquoi nos orbites se saturent aussi rapidement.",
    c1_title: "Collisions accidentelles",
    c1_body: [
      "L’une des principales sources de débris spatiaux provient des collisions accidentelles entre objets en orbite. Le premier satellite endommagé par un débris fut le satellite français CERISE en 1996. Un petit fragment issu d’un ancien étage de fusée Ariane l’a percuté à très grande vitesse, modifiant son orbite et générant de nouveaux débris. Cet événement a montré qu’un objet de quelques centimètres suffit à provoquer de sérieux dégâts.",
      "L’accident le plus marquant survient en 2009, lorsque le satellite américain Iridium-33 entre en collision avec le satellite russe Kosmos-2251, à près de 39 000 km/h. Cette collision a détruit un satellite opérationnel, créé plusieurs milliers de fragments et dispersé les débris sur différentes orbites. Aujourd’hui encore, une grande partie de ces fragments tourne autour de la Terre, et certains ont une durée de vie de plusieurs décennies.",
      "Un seul accident peut paraître anodin, mais peut en réalité polluer l’espace pour plusieurs générations."
    ],
    c1_cap: "Collision de 2009 entre Iridium-33 et Cosmos-2251 : dispersion des débris autour de la Terre. Cliquez pour agrandir.",
    c2_title: "Explosions d’étages de fusées en orbite",
    c2_body: [
      "Une autre cause importante provient des explosions d’étages de fusées inactifs. Après un lancement, certains étages contiennent encore du carburant ou de l’énergie stockée. Sans neutralisation (vidange du carburant et désactivation des batteries), une surpression peut se produire et provoquer une explosion spontanée.",
      "Entre les années 1970 et 1990, plusieurs étages supérieurs ont explosé, chacun générant des centaines de fragments. Ces événements sont aujourd’hui considérés par l’ESA (Agence spatiale européenne) comme l’une des principales sources de débris spatiaux.",
      "Même si des mesures existent désormais, comme la passivation (neutralisation), elles ne sont pas toujours correctement appliquées, ce qui explique pourquoi ce type d’incident continue aujourd’hui."
    ],
    c2_cap: "Vue d’artiste d’un étage de fusée qui explose en orbite.",
    c3_title: "Destructions volontaires (tests antisatellites)",
    c3_body: [
      "Les destructions volontaires de satellites (tests antisatellites, ASAT) représentent une source grave et controversée de débris spatiaux. En 2007, la Chine détruit son satellite Fengyun-1C à environ 850 km d’altitude. L’impact crée un énorme nuage de débris, avec plus de 2 000 fragments de plus de 10 cm et environ 1 500 plus petits morceaux. Cette explosion est considérée comme l’événement le plus polluant de toute l’histoire spatiale. À cette altitude, les débris peuvent rester en orbite pendant des décennies.",
      "Malgré cela, d’autres pays ont suivi. En 2021, la Russie détruit son satellite Cosmos 1408, générant plus de 1 600 nouveaux débris, dont une grande partie est toujours en orbite. La situation est devenue si dangereuse que les astronautes de l’ISS (Station spatiale internationale) ont dû se mettre à l’abri.",
      "Ces tests créent à chaque fois des nuages de débris qui augmentent fortement le risque de collisions en chaîne. Comme le rappelle l’ESA, la pollution spatiale est globalement proportionnelle au nombre de lancements, mais ces destructions volontaires aggravent brutalement le problème et accélèrent la militarisation de l’espace."
    ],
    c3_cap: "Vue d’artiste d’une arme antisatellite visant un satellite.",
    c4_title: "Faiblesses législatives",
    c4_body: [
      "L’accumulation des débris spatiaux s’explique aussi par un cadre juridique trop faible.",
      "Le Traité de l’espace (Outer Space Treaty) a été adopté en 1967. Il interdit les armes nucléaires dans l’espace et impose un usage pacifique, mais n’interdit pas les armes conventionnelles. Les États peuvent donc mener des programmes militaires spatiaux, et même des satellites civils peuvent être détournés à des fins stratégiques. Le plus alarmant est que ce traité reste le principal texte international régissant l’espace.",
      "La Convention sur la responsabilité internationale pour les dommages causés par des objets spatiaux, adoptée en 1972, rend les pays responsables après un dommage, mais ne prévoit aucune règle pour empêcher la création de débris, ni de sanctions.",
      "L’Union européenne a proposé un code de conduite volontaire, mais il n’est pas contraignant. Résultat : des puissances comme les États-Unis, la Russie et la Chine continuent de se justifier au nom de la sécurité nationale, tandis que la militarisation de l’espace progresse et que les risques qui y sont liés augmentent."
    ],
    c4_cap: "Signature du Traité de l’espace, 1967.",
    slide_prev: "Cause précédente", slide_next: "Cause suivante",

    cons_title: "Les conséquences",
    cons_lead: "Au-dessus de nos têtes, une pollution invisible menace directement nos satellites, notre économie mondiale et nos infrastructures.",
    k1_title: "Risques pour les satellites actifs",
    k1_body: [
      "Les collisions entre débris et satellites actifs représentent aujourd’hui un danger majeur pour les activités spatiales. En 2021, après la destruction du satellite russe Cosmos 1408, un nuage de fragments a directement menacé l’ISS (Station spatiale internationale), obligeant l’équipage à se réfugier dans les capsules de secours. Cet épisode montre que les débris ne menacent pas seulement des machines, mais aussi des vies humaines.",
      "Selon la NASA, la probabilité annuelle de collision avec un objet de plus d’un centimètre atteint environ 0,3 %, un chiffre assez significatif pour imposer des manœuvres d’évitement régulières. Entre 1999 et 2022, plus de 30 ont été réalisées pour protéger l’ISS, un chiffre en hausse avec la multiplication des constellations privées comme Starlink et Project Kuiper.",
      "Même un fragment d’1 cm, lancé à près de 10 km/s, peut libérer une énergie comparable à celle d’une balle de fusil. Ces impacts fragilisent les structures, endommagent les capteurs et perturbent les communications, mettant progressivement hors service satellites et stations."
    ],
    k1_cap: "Impact d’un débris à très haute vitesse sur un bloc de métal.",
    k2_title: "Pertes économiques (assurances, infrastructures)",
    k2_body: [
      "Chaque collision entraîne aussi des conséquences économiques lourdes. La perte d’un satellite signifie l’arrêt immédiat de services essentiels comme le GPS, les télécommunications, la météo, etc. Les débris perturbent aussi les opérations : en novembre 2021, la NASA a dû reporter au 2 décembre une sortie extravéhiculaire prévue sur l’ISS, en raison d’un risque de collision avec un débris orbital.",
      "Les assureurs évaluent aujourd’hui ces risques à des milliards, avec une hausse progressive des primes et des exigences techniques. Plus le trafic spatial augmente, plus le danger devient collectif : chaque nouveau lancement accroît le risque global de collision pour tous.",
      "À long terme, l’impact dépasserait largement le domaine spatial. Notre société devient de plus en plus dépendante de l’espace. On comprend donc qu’une dégradation massive de l’orbite basse pourrait complètement nous perturber."
    ],
    k2_cap: "Vue d’artiste d’un satellite endommagé par des débris.",
    kessler_title: "Le syndrome de Kessler",
    kessler_hint: "Regardez la Terre : une collision en entraîne d’autres.",
    kessler_body: [
      "Le syndrome de Kessler représente l’une des pires conséquences possibles de l’accumulation des débris spatiaux. Il décrit un scénario où l’orbite terrestre devient tellement encombrée qu’une seule collision peut déclencher une réaction en chaîne. Un satellite se brise, crée des centaines de fragments, ces fragments frappent d’autres satellites, qui explosent à leur tour. Peu à peu, certaines orbites deviennent de véritables champs de débris, impossibles à utiliser.",
      "Ce concept a été formulé en 1978 par Donald Kessler. Plus on met d’objets en orbite, plus le risque de collision augmente. À partir d’un certain seuil, le processus devient autogénératif : même si on arrêtait tous les lancements, les impacts continueraient d’eux-mêmes pendant des décennies.",
      "Selon plusieurs modèles, ce point critique pourrait être atteint entre 2040 et la fin du siècle. Plus les collisions produisent de fragments, plus ce seuil arrive tôt, ce qui correspond aux observations de l’ESA. En résumé, si rien ne change, nos orbites pourraient devenir complètement bouchées et inutilisables."
    ],
    kessler_cap: "Ceci est une simulation simplifiée du syndrome de Kessler.",
    sim_sats: "satellites intacts", sim_frags: "fragments", sim_hits: "collisions", sim_replay: "Rejouer",

    sol_title: "Nos solutions",
    sol_lead: "Tout n’est pas perdu : malgré l’ampleur du problème, des solutions concrètes existent.",
    s1_title: "Prévention",
    s1_body: [
      "La première étape consiste simplement à éviter d’aggraver le problème. Aujourd’hui, chaque nouveau satellite devrait être conçu pour ne pas devenir un débris plus tard. Cela passe par de meilleures pratiques dès la conception, par exemple prévoir une fin de mission propre ou limiter les risques de collision.",
      "C’est dans cette logique qu’a été créé le Space Sustainability Rating (SSR) en 2021. Le principe : les missions spatiales reçoivent une note (bronze, argent, or ou platine) selon leur comportement environnemental. Cette note est publique, ce qui pousse les entreprises à faire mieux pour préserver leur image. Le SSR fournit aussi des conseils concrets pour améliorer les missions futures. L’idée est donc de créer une forme de compétition positive autour de la durabilité."
    ],
    s1_cap: "Le label « Gold » du Space Sustainability Rating.",
    s2_title: "Régulations et marché de la durabilité orbitale",
    s2_body: [
      "Le problème des débris ne peut pas être réglé par un seul pays ou une seule entreprise. Tout le monde utilise l’orbite, mais personne ne veut payer seul pour la protéger. C’est pourquoi plusieurs pistes sont envisagées.",
      "Certains imaginent un grand accord international, mais les tensions politiques rendent cette option difficile. D’autres pensent que la pression du marché pourrait fonctionner, car une entreprise qui protège l’environnement spatial gagne la confiance des clients et des investisseurs. Il existe aussi l’idée d’un service public spatial, où des États financeraient ensemble le nettoyage, ou encore d’une action collective entre entreprises privées qui se mettraient d’accord pour payer des services de dépollution.",
      "Le scénario le plus réaliste est un mélange de coopération entre États et d’engagement volontaire des entreprises. Sans cela, chacun continue à polluer un peu, et le problème empire pour tous."
    ],
    s2_cap: "Conférence de presse de la 6e Conférence européenne sur les débris spatiaux, Darmstadt (Allemagne), 25 avril 2013.",
    s3_title: "Désorbitation des satellites en fin de vie",
    s3_body: [
      "Même avec une bonne prévention, il faut aussi s’occuper des objets déjà en orbite. Une solution assez directe est la désorbitation. Cela consiste à forcer un satellite en fin de vie à redescendre dans l’atmosphère, où il brûle naturellement.",
      "Pour y parvenir, il faut prévoir dès le départ des moteurs ou des réserves d’énergie supplémentaires. Cela augmente les coûts, mais celui de l’inaction est bien plus élevé. La France a été l’un des premiers pays à intégrer ce principe dans sa législation spatiale, obligeant les opérateurs à mieux gérer la fin de vie de leurs engins.",
      "Cette méthode est efficace, mais elle doit être pensée très tôt dans la mission. La durabilité d’un engin doit devenir un réflexe et pas une option."
    ],
    s3_cap: "Lever de soleil au-dessus de l’atmosphère terrestre.",
    s4_title: "Projets technologiques de nettoyage",
    s4_body: [
      "Enfin, il existe des projets pour nettoyer activement l’espace. Certains utilisent des filets, un peu comme à la pêche. C’est ce qu’a testé la mission européenne RemoveDEBRIS, qui a réussi à capturer un petit satellite et à accélérer sa rentrée atmosphérique.",
      "D’autres projets misent sur des bras robotiques. Le plus avancé est ClearSpace-1, développé avec l’EPFL (École polytechnique fédérale de Lausanne). L’objectif est de saisir un gros débris et de le désorbiter. À terme, cela pourrait créer un vrai marché de la maintenance spatiale.",
      "Il existe même des idées utilisant des lasers depuis la Terre pour dévier légèrement les petits débris et les faire retomber. Ces méthodes sont encore expérimentales, mais prometteuses.",
      "L’essentiel est de comprendre qu’on ne pourra jamais récupérer tous les fragments. Les scientifiques recommandent surtout d’enlever quelques gros objets chaque année, car ce sont eux qui, en cas de collision, produisent des milliers de nouveaux débris."
    ],
    s4_cap: "Vue conceptuelle de ClearSpace-1, équipé de bras robotiques, capturant un débris spatial.",

    persp_title: "Perspectives",
    persp_body: [
      "Les avancées technologiques montrent que le nettoyage de l’espace devient progressivement possible. À long terme, ces initiatives pourraient structurer un véritable secteur économique dédié à la gestion responsable des orbites.",
      "Cependant, même si ces solutions existent, elles ne seront jamais pleinement appliquées ni respectées tant que les acteurs ne percevront pas un intérêt clair à agir. Il faut un intérêt capable de réellement attirer leur attention : un intérêt financier. Sans cela, les efforts resteront partiels.",
      "C’est précisément ce que montre le modèle économique du syndrome de Kessler développé par les chercheurs Nadir Adilov, Peter J. Alexander et Brendan M. Cunningham. Leur approche démontre qu’il devient, à terme, moins rentable de ne pas intervenir. Plus la densité de débris augmente, plus les satellites sont détruits rapidement, plus les coûts d’assurance grimpent et plus les lancements deviennent risqués. À partir d’un certain seuil, le système devient économiquement autodestructeur et l’économie spatiale peut se fragiliser avant même que les orbites ne soient totalement saturées.",
      "Dans ce travail de recherche, je cherche principalement à sensibiliser et à populariser cette problématique. Notre civilisation devient de plus en plus technologique et dépendante de l’espace. C’est pour cela qu’il est primordial de créer une pression supplémentaire sur les entreprises privées et les États pour les pousser à bien agir, ne serait-ce que pour préserver leur image publique.",
      "<strong>Une chose est claire : l’inaction a un coût réel.</strong> Tous les investissements, réglementations et mesures de prévention mentionnés tout au long de ce travail sont nécessaires pour assurer le futur de l’exploration spatiale."
    ],

    fb_title: "Ce site vous a-t-il été utile ?",
    fb_sub: "Votre réponse m’aide à améliorer ce projet.",
    fb_yes: "Oui, utile", fb_no: "Pas vraiment",
    fb_thanks: "Merci pour votre retour !",
    fb_count: "{n} personnes l’ont trouvé utile",

    src_title: "Sources principales",
    back_top: "Retour en haut",
    privacy: "Confidentialité : ce site n’utilise ni cookies ni outil de mesure d’audience. Le nombre de personnes ayant trouvé le site utile est stocké chez Supabase (hébergeur de base de données) : un clic sur « Oui » y ajoute un vote anonyme, sans nom, e-mail ni autre donnée personnelle. Votre choix de langue et votre réponse sont enregistrés sur votre appareil.",
    footer: "Travail de recherche de Pauline Mophou, 2026.",
    stat_src: "Source : ESA, statistiques de l’environnement spatial, mise à jour du 17 novembre 2026",
    webgl_off: "La Terre 3D n’a pas pu se charger sur cet appareil."
  },

  /* ============================== ENGLISH ============================== */
  en: {
    doc_title: "Orbital Debris: the cost of inaction",
    nav_evo: "Evolution", nav_causes: "Causes", nav_cons: "Consequences", nav_sol: "Solutions",

    hero_eyebrow: "Research project · 2026",
    hero_title: "Debris<br>in orbit",
    hero_sub: "The cost of inaction and the possible solutions",
    hero_cta: "Start exploring",
    hero_scroll: "Scroll",
    hero_fact: "Around the Earth, a simulation: what happens if we do nothing?",

    sc_title: "Scenario: we do nothing",
    sc_active: "active satellites",
    sc_dead: "dead satellites",
    sc_frag: "fragments",
    sc_base: "debris already there",
    ph_launch: "We keep launching satellites. Some fail, then break apart.",
    ph_stop: "Launches stop… but the debris doesn’t.",
    ph_runaway: "Chain reaction: every collision creates fragments that cause more collisions.",
    ph_end: "Point of no return: the orbit is saturated and unusable.",
    sc_stopped: "launches stop",
    sc_objects: "objects in orbit",
    sc_note: "Simplified illustration, not to scale.",

    evo_title: "How space has changed",
    evo_lead: "As time goes on, the number of objects in orbit grows exponentially, far faster than most people think. Studying how space activity has evolved shows the direct link between our interest in space and the spread of debris.",
    tl_year: "Year",
    tl_objects: "catalogued objects (approx., ESA)",
    tl_hint: "Keep scrolling to move through time",
    ev_1957: "Sputnik 1, the first human-made object in orbit",
    ev_1978: "Donald Kessler describes the chain reaction",
    ev_1996: "CERISE, the first satellite hit by debris",
    ev_2007: "Chinese anti-satellite test (Fengyun-1C)",
    ev_2009: "Iridium-33 / Kosmos-2251 collision",
    ev_2019: "Mega-constellations begin",
    ev_2021: "Russian anti-satellite test (Cosmos 1408)",

    democ_title: "Space for everyone",
    democ_body: [
      "The space age began on 4 October 1957, when the Soviet Union launched Sputnik 1. It was a global turning point: for the first time, a human-made object was orbiting the Earth. The launch captured the public imagination and sparked real scientific curiosity about what was still a niche field. Orbital exploration and the first space missions followed.",
      "From the 1990s (and especially after 2000), space was increasingly seen as fertile ground, full of economic and strategic opportunities. Telecommunication and navigation satellites multiplied and launches became more frequent. The major space powers (USA, Russia, China) were no longer the only ones investing heavily; private companies such as SpaceX and Blue Origin started to take over the market.",
      "This gradual opening of the sector to more countries and companies is a real democratisation of space, and it largely explains today’s interest in space."
    ],
    stat1: "satellites launched into Earth orbit in total",
    stat2: "orbital launches since 1957",
    stat3: "space objects tracked today",

    chart_title: "Orbital data at a glance",
    chart_body: [
      "This chart comes from ESA (the European Space Agency) and dates from 2024. It shows a clear break after 2010 and a sharp acceleration from 2020. In just ten years, the total number of objects rises from about 25,000 to almost 35,000. The data shows the impact of the democratisation of space described above.",
      "Today, every launch adds not only active satellites (PL) but also fragments (PF, PD, RF, RD), rocket stages (RB) and tiny unidentifiable debris (UI). This rapid build-up overloads the orbits and sharply raises the risk of collisions, turning near-Earth space into an increasingly unstable environment."
    ],
    chart_cap: "Number of objects in all orbits over time. Source: ESA, 2024. Click to enlarge.",

    causes_title: "The causes",
    causes_lead: "To find solutions that work, we first need to understand how this build-up happened and why our orbits are filling up so quickly.",
    c1_title: "Accidental collisions",
    c1_body: [
      "One of the main sources of space debris is accidental collisions between objects in orbit. The first satellite damaged by debris was the French satellite CERISE in 1996. A small fragment from an old Ariane rocket stage hit it at very high speed, changing its orbit and creating new debris. The event showed that an object just a few centimetres across can do serious damage.",
      "The most significant accident happened in 2009, when the American satellite Iridium-33 collided with the Russian satellite Kosmos-2251 at almost 39,000 km/h. The collision destroyed a working satellite, created several thousand fragments and scattered debris across different orbits. Much of it is still circling the Earth today, and some fragments will stay up for decades.",
      "A single accident may seem minor, but it can pollute space for generations."
    ],
    c1_cap: "The 2009 Iridium-33 / Cosmos-2251 collision: how the debris spread around the Earth. Click to enlarge.",
    c2_title: "Rocket stages exploding in orbit",
    c2_body: [
      "Another major cause is explosions of inactive rocket stages. After a launch, some stages still contain fuel or stored energy. Without passivation (draining the fuel and disabling the batteries), pressure can build up and cause a spontaneous explosion.",
      "Between the 1970s and the 1990s, several upper stages exploded, each producing hundreds of fragments. ESA (the European Space Agency) now considers these events one of the main sources of space debris.",
      "Although measures such as passivation now exist, they are not always applied properly, which is why this kind of incident still happens today."
    ],
    c2_cap: "Artist’s impression of a rocket stage exploding in orbit.",
    c3_title: "Deliberate destruction (anti-satellite tests)",
    c3_body: [
      "Deliberately destroying satellites (anti-satellite or ASAT tests) is a serious and controversial source of debris. In 2007, China destroyed its own Fengyun-1C satellite at an altitude of about 850 km. The impact created a huge debris cloud: more than 2,000 fragments larger than 10 cm and around 1,500 smaller pieces. It is considered the most polluting event in the history of spaceflight. At that altitude, debris can stay in orbit for decades.",
      "Even so, other countries followed. In 2021, Russia destroyed its Cosmos 1408 satellite, creating more than 1,600 new pieces of debris, much of which is still in orbit. The situation was so dangerous that the astronauts on the ISS (International Space Station) had to take shelter.",
      "Each of these tests creates debris clouds that greatly increase the risk of chain-reaction collisions. As ESA points out, space pollution is broadly proportional to the number of launches, but these deliberate destructions make the problem suddenly worse and speed up the militarisation of space."
    ],
    c3_cap: "Artist’s impression of an anti-satellite weapon targeting a satellite.",
    c4_title: "Weak legislation",
    c4_body: [
      "The build-up of debris is also explained by a legal framework that is too weak.",
      "The Outer Space Treaty was adopted in 1967. It bans nuclear weapons in space and requires peaceful use, but it does not ban conventional weapons. States can therefore run military space programmes, and even civilian satellites can be repurposed for strategic ends. Most worrying of all, this treaty is still the main international text governing space.",
      "The Convention on International Liability for Damage Caused by Space Objects, adopted in 1972, makes countries liable after damage has occurred, but it contains no rules to prevent debris from being created, and no penalties.",
      "The European Union proposed a voluntary code of conduct, but it is not binding. As a result, powers such as the United States, Russia and China keep justifying their actions in the name of national security, while the militarisation of space advances and the risks that come with it grow."
    ],
    c4_cap: "Signing of the Outer Space Treaty, 1967.",
    slide_prev: "Previous cause", slide_next: "Next cause",

    cons_title: "The consequences",
    cons_lead: "Above our heads, an invisible pollution directly threatens our satellites, the global economy and our infrastructure.",
    k1_title: "Risks for active satellites",
    k1_body: [
      "Collisions between debris and active satellites are now a major danger for space activities. In 2021, after Russia destroyed its Cosmos 1408 satellite, a cloud of fragments directly threatened the ISS (International Space Station), forcing the crew to shelter in their escape capsules. The episode shows that debris threatens not only machines but human lives.",
      "According to NASA, the yearly probability of a collision with an object larger than one centimetre is about 0.3%, high enough to require regular avoidance manoeuvres. Between 1999 and 2022, more than 30 were carried out to protect the ISS, and the number keeps rising as private constellations such as Starlink and Project Kuiper multiply.",
      "Even a 1 cm fragment travelling at almost 10 km/s can release as much energy as a rifle bullet. These impacts weaken structures, damage sensors and disrupt communications, gradually putting satellites and stations out of action."
    ],
    k1_cap: "A hyper-velocity debris impact on a block of metal.",
    k2_title: "Economic losses (insurance, infrastructure)",
    k2_body: [
      "Every collision also has heavy economic consequences. Losing a satellite means essential services such as GPS, telecommunications and weather forecasting stop immediately. Debris also disrupts operations: in November 2021, NASA had to postpone a planned spacewalk at the ISS to 2 December because of a potential collision risk with orbital debris.",
      "Insurers now value these risks in the billions, with steadily rising premiums and technical requirements. The more space traffic grows, the more the danger becomes shared: every new launch raises the overall collision risk for everyone.",
      "In the long run, the impact would reach far beyond space. Our society depends more and more on space, so a massive degradation of low Earth orbit could seriously disrupt our lives."
    ],
    k2_cap: "Artist’s impression of a satellite damaged by debris.",
    kessler_title: "The Kessler syndrome",
    kessler_hint: "Watch the Earth: one collision triggers the next.",
    kessler_body: [
      "The Kessler syndrome is one of the worst possible consequences of debris build-up. It describes a scenario where Earth’s orbit becomes so crowded that a single collision can set off a chain reaction. A satellite breaks apart and creates hundreds of fragments; those fragments hit other satellites, which break apart in turn. Little by little, some orbits become real debris fields that can no longer be used.",
      "The idea was put forward in 1978 by Donald Kessler. The more objects we put in orbit, the higher the risk of collision. Beyond a certain threshold the process becomes self-sustaining: even if every launch stopped, collisions would keep happening on their own for decades.",
      "According to several models, this tipping point could be reached between 2040 and the end of the century. The more fragments collisions produce, the sooner the threshold arrives, which matches ESA’s observations. In short, if nothing changes, our orbits could become completely clogged and unusable."
    ],
    kessler_cap: "This is a simplified simulation of the Kessler syndrome.",
    sim_sats: "satellites intact", sim_frags: "fragments", sim_hits: "collisions", sim_replay: "Replay",

    sol_title: "Our solutions",
    sol_lead: "All is not lost: despite the scale of the problem, concrete solutions exist.",
    s1_title: "Prevention",
    s1_body: [
      "The first step is simply not to make the problem worse. Every new satellite should now be designed so that it does not become debris later. That means better practices from the design stage, for example planning a clean end of mission or limiting collision risks.",
      "This is the idea behind the Space Sustainability Rating (SSR), created in 2021. How it works: space missions receive a rating (bronze, silver, gold or platinum) based on their environmental behaviour. The rating is public, which pushes companies to do better to protect their image. The SSR also gives concrete advice for improving future missions. The aim is to create a kind of positive competition around sustainability."
    ],
    s1_cap: "The “Gold” label of the Space Sustainability Rating.",
    s2_title: "Regulation and a market for orbital sustainability",
    s2_body: [
      "The debris problem cannot be solved by a single country or company. Everyone uses orbit, but nobody wants to pay alone to protect it. That is why several approaches are being considered.",
      "Some imagine a major international agreement, but political tensions make this difficult. Others think market pressure could work, because a company that protects the space environment earns the trust of customers and investors. There is also the idea of a public space service, where states would jointly fund the clean-up, or of collective action by private companies agreeing to pay for debris-removal services.",
      "The most realistic scenario is a mix of cooperation between states and voluntary commitment from companies. Without it, everyone keeps polluting a little, and the problem gets worse for all."
    ],
    s2_cap: "Press conference at the 6th European Conference on Space Debris, Darmstadt (Germany), 25 April 2013.",
    s3_title: "De-orbiting satellites at end of life",
    s3_body: [
      "Even with good prevention, we also have to deal with the objects already in orbit. A fairly direct solution is de-orbiting: forcing a satellite at the end of its life to come back down into the atmosphere, where it burns up naturally.",
      "To do this, extra engines or energy reserves must be planned from the start. That raises costs, but the cost of inaction is far higher. France was one of the first countries to write this principle into its space law, requiring operators to manage the end of life of their spacecraft better.",
      "The method works, but it has to be planned very early in the mission. Sustainability must become a reflex, not an option."
    ],
    s3_cap: "Sunrise over Earth’s atmosphere.",
    s4_title: "Clean-up technology projects",
    s4_body: [
      "Finally, there are projects to actively clean up space. Some use nets, a bit like fishing. That is what the European RemoveDEBRIS mission tested: it successfully captured a small satellite and sped up its re-entry into the atmosphere.",
      "Other projects rely on robotic arms. The most advanced is ClearSpace-1, developed with EPFL (the Swiss Federal Institute of Technology in Lausanne). The aim is to grab a large piece of debris and de-orbit it. In time, this could create a real market for in-orbit servicing.",
      "There are even ideas for using ground-based lasers to nudge small debris so that it falls back down. These methods are still experimental, but promising.",
      "The key point is that we will never recover every fragment. Scientists mainly recommend removing a few large objects every year, because those are the ones that create thousands of new pieces of debris if they collide."
    ],
    s4_cap: "Concept view of ClearSpace-1 using robotic arms to capture a piece of debris.",

    persp_title: "Outlook",
    persp_body: [
      "Technological progress shows that cleaning up space is gradually becoming possible. In the long term, these initiatives could form a real economic sector dedicated to managing orbits responsibly.",
      "However, even if these solutions exist, they will never be fully applied or respected until the players involved see a clear reason to act. It takes an incentive that really gets their attention: a financial one. Without it, efforts will stay partial.",
      "This is exactly what the economic model of the Kessler syndrome developed by researchers Nadir Adilov, Peter J. Alexander and Brendan M. Cunningham shows. Their approach demonstrates that, over time, doing nothing becomes the less profitable option. The denser the debris, the faster satellites are destroyed, the higher insurance costs climb and the riskier launches become. Beyond a certain point the system becomes economically self-destructive, and the space economy can weaken even before the orbits are completely saturated.",
      "With this research project, my main goal is to raise awareness of this issue and make it accessible. Our civilisation is becoming ever more technological and dependent on space. That is why it is essential to put extra pressure on private companies and governments to act responsibly, if only to protect their public image.",
      "<strong>One thing is clear: inaction has a real cost.</strong> All the investments, regulations and prevention measures mentioned throughout this work are needed to secure the future of space exploration."
    ],

    fb_title: "Did you find this site useful?",
    fb_sub: "Your answer helps me improve the project.",
    fb_yes: "Yes, useful", fb_no: "Not really",
    fb_thanks: "Thanks for your feedback!",
    fb_count: "{n} people found it useful",

    src_title: "Main sources",
    back_top: "Back to top",
    privacy: "Privacy: this site uses no cookies or analytics. The number of people who found the site useful is stored with Supabase (a database host): clicking “Yes” adds one anonymous vote, with no name, email or other personal data. Your language choice and your answer are stored on your device.",
    footer: "Research project by Pauline Mophou, 2026.",
    stat_src: "Source: ESA, Space Environment Statistics, updated 17 November 2026",
    webgl_off: "The 3D Earth could not load on this device."
  },

  /* ============================== DEUTSCH ============================== */
  de: {
    doc_title: "Weltraumschrott: der Preis des Nichtstuns",
    nav_evo: "Entwicklung", nav_causes: "Ursachen", nav_cons: "Folgen", nav_sol: "Lösungen",

    hero_eyebrow: "Forschungsarbeit · 2026",
    hero_title: "Schrott<br>im Orbit",
    hero_sub: "Der Preis des Nichtstuns und mögliche Lösungen",
    hero_cta: "Erkundung starten",
    hero_scroll: "Scrollen",
    hero_fact: "Um die Erde eine Simulation: Was passiert, wenn wir nichts tun?",

    sc_title: "Szenario: Wir tun nichts",
    sc_active: "aktive Satelliten",
    sc_dead: "ausgefallene Satelliten",
    sc_frag: "Fragmente",
    sc_base: "bereits vorhandener Schrott",
    ph_launch: "Wir starten weiter Satelliten. Manche fallen aus und zerbrechen.",
    ph_stop: "Die Starts hören auf … der Schrott aber nicht.",
    ph_runaway: "Kettenreaktion: Jede Kollision erzeugt Fragmente, die weitere Kollisionen auslösen.",
    ph_end: "Point of no Return: Die Umlaufbahn ist gesättigt und unbrauchbar.",
    sc_stopped: "Starts gestoppt",
    sc_objects: "Objekte im Orbit",
    sc_note: "Vereinfachte Darstellung, nicht maßstabsgetreu.",

    evo_title: "Wie sich der Weltraum verändert hat",
    evo_lead: "Mit der Zeit wächst die Zahl der Objekte im Orbit exponentiell, viel schneller, als man denkt. Die Entwicklung der Raumfahrt zeigt den direkten Zusammenhang zwischen dem Interesse am Weltraum und der Zunahme von Weltraumschrott.",
    tl_year: "Jahr",
    tl_objects: "katalogisierte Objekte (ca., ESA)",
    tl_hint: "Weiterscrollen, um durch die Zeit zu reisen",
    ev_1957: "Sputnik 1, das erste menschengemachte Objekt im Orbit",
    ev_1978: "Donald Kessler beschreibt die Kettenreaktion",
    ev_1996: "CERISE, der erste von Schrott getroffene Satellit",
    ev_2007: "Chinesischer Antisatellitentest (Fengyun-1C)",
    ev_2009: "Kollision von Iridium-33 und Kosmos-2251",
    ev_2019: "Beginn der Mega-Konstellationen",
    ev_2021: "Russischer Antisatellitentest (Kosmos 1408)",

    democ_title: "Der Weltraum für alle",
    democ_body: [
      "Das Raumfahrtzeitalter begann am 4. Oktober 1957 mit dem Start von Sputnik 1 durch die Sowjetunion. Es war ein weltweiter Wendepunkt: Zum ersten Mal umkreiste ein von Menschen gebautes Objekt die Erde. Der Start bewegte die Menschen und weckte echte wissenschaftliche Neugier für einen damals noch kleinen Bereich. Es folgten die ersten Erkundungen des Orbits und die ersten Raumfahrtmissionen.",
      "Ab den 1990er-Jahren (und vor allem nach 2000) galt der Weltraum zunehmend als fruchtbares Feld voller wirtschaftlicher und strategischer Chancen. Telekommunikations- und Navigationssatelliten vervielfachten sich, und Starts wurden häufiger. Die großen Raumfahrtmächte (USA, Russland, China) waren nicht mehr die Einzigen, die massiv investierten; private Unternehmen wie SpaceX und Blue Origin begannen, den Markt zu prägen.",
      "Diese schrittweise Öffnung der Branche für mehr Länder und Unternehmen ist eine echte Demokratisierung des Weltraums und erklärt zu großen Teilen das heutige Interesse an der Raumfahrt."
    ],
    stat1: "Satelliten insgesamt in eine Erdumlaufbahn gebracht",
    stat2: "Orbitalstarts seit 1957",
    stat3: "heute verfolgte Weltraumobjekte",

    chart_title: "Orbitaldaten im Überblick",
    chart_body: [
      "Das Diagramm stammt von der ESA (Europäische Weltraumorganisation) aus dem Jahr 2024. Es zeigt einen deutlichen Bruch nach 2010 und eine starke Beschleunigung ab 2020. In nur zehn Jahren steigt die Gesamtzahl der Objekte von etwa 25.000 auf fast 35.000. Die Daten zeigen die Auswirkungen der oben beschriebenen Demokratisierung der Raumfahrt.",
      "Heute fügt jeder Start nicht nur aktive Satelliten (PL) hinzu, sondern auch Fragmente (PF, PD, RF, RD), Raketenstufen (RB) und winzige, nicht identifizierbare Trümmer (UI). Diese schnelle Anhäufung überlastet die Umlaufbahnen und erhöht das Kollisionsrisiko stark, sodass der erdnahe Weltraum immer instabiler wird."
    ],
    chart_cap: "Anzahl der Objekte in allen Umlaufbahnen im Zeitverlauf. Quelle: ESA, 2024. Zum Vergrößern klicken.",

    causes_title: "Die Ursachen",
    causes_lead: "Um wirksame Lösungen zu finden, müssen wir verstehen, wie diese Anhäufung entstanden ist und warum sich unsere Umlaufbahnen so schnell füllen.",
    c1_title: "Unfallbedingte Kollisionen",
    c1_body: [
      "Eine der Hauptquellen für Weltraumschrott sind unbeabsichtigte Kollisionen zwischen Objekten im Orbit. Der erste durch Schrott beschädigte Satellit war 1996 der französische Satellit CERISE. Ein kleines Fragment einer alten Ariane-Raketenstufe traf ihn mit sehr hoher Geschwindigkeit, veränderte seine Umlaufbahn und erzeugte neuen Schrott. Das Ereignis zeigte, dass schon ein Objekt von wenigen Zentimetern schwere Schäden verursachen kann.",
      "Der folgenschwerste Unfall ereignete sich 2009, als der amerikanische Satellit Iridium-33 mit fast 39.000 km/h mit dem russischen Satelliten Kosmos-2251 zusammenstieß. Die Kollision zerstörte einen funktionierenden Satelliten, erzeugte mehrere tausend Fragmente und verteilte die Trümmer auf verschiedene Umlaufbahnen. Ein großer Teil davon kreist noch heute um die Erde, und manche Fragmente bleiben jahrzehntelang dort.",
      "Ein einzelner Unfall mag harmlos wirken, kann den Weltraum aber über Generationen verschmutzen."
    ],
    c1_cap: "Die Kollision von Iridium-33 und Kosmos-2251 im Jahr 2009: Verteilung der Trümmer um die Erde. Zum Vergrößern klicken.",
    c2_title: "Explodierende Raketenstufen im Orbit",
    c2_body: [
      "Eine weitere wichtige Ursache sind Explosionen ausgedienter Raketenstufen. Nach einem Start enthalten manche Stufen noch Treibstoff oder gespeicherte Energie. Ohne Passivierung (Ablassen des Treibstoffs und Abschalten der Batterien) kann sich Überdruck aufbauen und eine spontane Explosion auslösen.",
      "Zwischen den 1970er- und 1990er-Jahren explodierten mehrere Oberstufen und erzeugten jeweils Hunderte von Fragmenten. Die ESA (Europäische Weltraumorganisation) betrachtet diese Ereignisse heute als eine der Hauptquellen für Weltraumschrott.",
      "Auch wenn es inzwischen Maßnahmen wie die Passivierung gibt, werden sie nicht immer richtig umgesetzt. Deshalb kommt es auch heute noch zu solchen Vorfällen."
    ],
    c2_cap: "Künstlerische Darstellung einer explodierenden Raketenstufe im Orbit.",
    c3_title: "Absichtliche Zerstörung (Antisatellitentests)",
    c3_body: [
      "Die absichtliche Zerstörung von Satelliten (Antisatelliten- oder ASAT-Tests) ist eine schwerwiegende und umstrittene Quelle von Weltraumschrott. 2007 zerstörte China seinen Satelliten Fengyun-1C in rund 850 km Höhe. Der Einschlag erzeugte eine riesige Trümmerwolke mit über 2.000 Fragmenten größer als 10 cm und etwa 1.500 kleineren Teilen. Er gilt als das umweltschädlichste Ereignis der gesamten Raumfahrtgeschichte. In dieser Höhe können Trümmer jahrzehntelang im Orbit bleiben.",
      "Trotzdem folgten andere Länder. 2021 zerstörte Russland seinen Satelliten Kosmos 1408 und erzeugte über 1.600 neue Trümmerteile, von denen sich viele noch immer im Orbit befinden. Die Lage war so gefährlich, dass die Astronauten der ISS (Internationale Raumstation) Schutz suchen mussten.",
      "Jeder dieser Tests erzeugt Trümmerwolken, die das Risiko von Kettenkollisionen stark erhöhen. Wie die ESA betont, ist die Weltraumverschmutzung grundsätzlich proportional zur Zahl der Starts, doch diese absichtlichen Zerstörungen verschärfen das Problem schlagartig und beschleunigen die Militarisierung des Weltraums."
    ],
    c3_cap: "Künstlerische Darstellung einer Antisatellitenwaffe, die einen Satelliten ins Visier nimmt.",
    c4_title: "Schwache Gesetzgebung",
    c4_body: [
      "Die Anhäufung von Weltraumschrott erklärt sich auch durch einen zu schwachen rechtlichen Rahmen.",
      "Der Weltraumvertrag (Outer Space Treaty) wurde 1967 verabschiedet. Er verbietet Atomwaffen im Weltraum und schreibt eine friedliche Nutzung vor, verbietet aber keine konventionellen Waffen. Staaten können also militärische Raumfahrtprogramme betreiben, und selbst zivile Satelliten können für strategische Zwecke umgenutzt werden. Am beunruhigendsten ist, dass dieser Vertrag bis heute der wichtigste internationale Text für den Weltraum ist.",
      "Das 1972 verabschiedete Übereinkommen über die völkerrechtliche Haftung für Schäden durch Weltraumgegenstände macht Staaten nach einem Schaden haftbar, enthält aber keine Regeln zur Vermeidung von Schrott und keine Sanktionen.",
      "Die Europäische Union hat einen freiwilligen Verhaltenskodex vorgeschlagen, der jedoch nicht verbindlich ist. Die Folge: Mächte wie die USA, Russland und China rechtfertigen ihr Handeln weiterhin mit nationaler Sicherheit, während die Militarisierung des Weltraums voranschreitet und die damit verbundenen Risiken steigen."
    ],
    c4_cap: "Unterzeichnung des Weltraumvertrags, 1967.",
    slide_prev: "Vorherige Ursache", slide_next: "Nächste Ursache",

    cons_title: "Die Folgen",
    cons_lead: "Über unseren Köpfen bedroht eine unsichtbare Verschmutzung direkt unsere Satelliten, die Weltwirtschaft und unsere Infrastruktur.",
    k1_title: "Risiken für aktive Satelliten",
    k1_body: [
      "Kollisionen zwischen Schrott und aktiven Satelliten sind heute eine große Gefahr für die Raumfahrt. 2021, nach der Zerstörung des russischen Satelliten Kosmos 1408, bedrohte eine Trümmerwolke direkt die ISS (Internationale Raumstation), und die Besatzung musste in den Rettungskapseln Schutz suchen. Das zeigt, dass Weltraumschrott nicht nur Maschinen, sondern auch Menschenleben gefährdet.",
      "Laut NASA liegt die jährliche Wahrscheinlichkeit einer Kollision mit einem Objekt über einem Zentimeter bei etwa 0,3 %, hoch genug, um regelmäßige Ausweichmanöver nötig zu machen. Zwischen 1999 und 2022 wurden über 30 davon zum Schutz der ISS durchgeführt, und die Zahl steigt mit der Zunahme privater Konstellationen wie Starlink und Project Kuiper.",
      "Schon ein 1 cm großes Fragment mit fast 10 km/s kann so viel Energie freisetzen wie eine Gewehrkugel. Solche Einschläge schwächen Strukturen, beschädigen Sensoren und stören die Kommunikation, bis Satelliten und Stationen nach und nach ausfallen."
    ],
    k1_cap: "Einschlag von Weltraumschrott mit sehr hoher Geschwindigkeit in einen Metallblock.",
    k2_title: "Wirtschaftliche Verluste (Versicherungen, Infrastruktur)",
    k2_body: [
      "Jede Kollision hat auch schwere wirtschaftliche Folgen. Der Verlust eines Satelliten bedeutet den sofortigen Ausfall wichtiger Dienste wie GPS, Telekommunikation oder Wettervorhersage. Schrott stört auch den Betrieb: Im November 2021 musste die NASA einen geplanten Außenbordeinsatz an der ISS wegen eines möglichen Kollisionsrisikos mit Weltraumschrott auf den 2. Dezember verschieben.",
      "Versicherer beziffern diese Risiken heute auf Milliarden, mit stetig steigenden Prämien und technischen Anforderungen. Je mehr der Weltraumverkehr wächst, desto mehr wird die Gefahr zu einem gemeinsamen Problem: Jeder neue Start erhöht das Kollisionsrisiko für alle.",
      "Langfristig würden die Folgen weit über die Raumfahrt hinausgehen. Unsere Gesellschaft hängt immer stärker vom Weltraum ab. Eine massive Verschlechterung der niedrigen Erdumlaufbahn könnte unser Leben daher völlig durcheinanderbringen."
    ],
    k2_cap: "Künstlerische Darstellung eines durch Schrott beschädigten Satelliten.",
    kessler_title: "Das Kessler-Syndrom",
    kessler_hint: "Beobachten Sie die Erde: Eine Kollision löst die nächste aus.",
    kessler_body: [
      "Das Kessler-Syndrom ist eine der schlimmsten möglichen Folgen der Schrottanhäufung. Es beschreibt ein Szenario, in dem die Erdumlaufbahn so überfüllt ist, dass eine einzige Kollision eine Kettenreaktion auslösen kann. Ein Satellit zerbricht und erzeugt Hunderte von Fragmenten; diese treffen andere Satelliten, die ihrerseits zerbrechen. Nach und nach werden manche Umlaufbahnen zu regelrechten Trümmerfeldern, die nicht mehr nutzbar sind.",
      "Das Konzept wurde 1978 von Donald Kessler formuliert. Je mehr Objekte wir in den Orbit bringen, desto höher ist das Kollisionsrisiko. Ab einer bestimmten Schwelle wird der Prozess selbsterhaltend: Selbst wenn alle Starts gestoppt würden, gingen die Zusammenstöße jahrzehntelang von allein weiter.",
      "Mehreren Modellen zufolge könnte dieser Kipppunkt zwischen 2040 und dem Ende des Jahrhunderts erreicht werden. Je mehr Fragmente Kollisionen erzeugen, desto früher wird die Schwelle erreicht, was mit den Beobachtungen der ESA übereinstimmt. Kurz gesagt: Wenn sich nichts ändert, könnten unsere Umlaufbahnen völlig verstopft und unbrauchbar werden."
    ],
    kessler_cap: "Dies ist eine vereinfachte Simulation des Kessler-Syndroms.",
    sim_sats: "intakte Satelliten", sim_frags: "Fragmente", sim_hits: "Kollisionen", sim_replay: "Neu starten",

    sol_title: "Unsere Lösungen",
    sol_lead: "Noch ist nicht alles verloren: Trotz des Ausmaßes des Problems gibt es konkrete Lösungen.",
    s1_title: "Vorbeugung",
    s1_body: [
      "Der erste Schritt besteht einfach darin, das Problem nicht zu verschlimmern. Jeder neue Satellit sollte heute so konstruiert werden, dass er später nicht zu Schrott wird. Das erfordert bessere Praktiken schon bei der Planung, zum Beispiel ein sauberes Missionsende oder die Begrenzung von Kollisionsrisiken.",
      "Aus diesem Gedanken entstand 2021 das Space Sustainability Rating (SSR). Das Prinzip: Raumfahrtmissionen erhalten je nach ihrem Umweltverhalten eine Bewertung (Bronze, Silber, Gold oder Platin). Die Bewertung ist öffentlich, was Unternehmen dazu bringt, sich zu verbessern, um ihr Image zu schützen. Das SSR gibt außerdem konkrete Tipps für künftige Missionen. Ziel ist eine Art positiver Wettbewerb rund um Nachhaltigkeit."
    ],
    s1_cap: "Das „Gold“-Label des Space Sustainability Rating.",
    s2_title: "Regulierung und ein Markt für orbitale Nachhaltigkeit",
    s2_body: [
      "Das Schrottproblem kann nicht von einem einzelnen Land oder Unternehmen gelöst werden. Alle nutzen den Orbit, aber niemand will allein für seinen Schutz bezahlen. Deshalb werden mehrere Ansätze diskutiert.",
      "Manche stellen sich ein großes internationales Abkommen vor, doch politische Spannungen machen das schwierig. Andere glauben, dass Marktdruck funktionieren könnte, denn ein Unternehmen, das die Weltraumumwelt schützt, gewinnt das Vertrauen von Kunden und Investoren. Es gibt auch die Idee eines öffentlichen Weltraumdienstes, bei dem Staaten die Aufräumarbeiten gemeinsam finanzieren, oder einer gemeinsamen Initiative privater Unternehmen, die sich darauf einigen, für Entsorgungsdienste zu bezahlen.",
      "Das realistischste Szenario ist eine Mischung aus Zusammenarbeit zwischen Staaten und freiwilligem Engagement der Unternehmen. Ohne sie verschmutzt jeder ein bisschen weiter, und das Problem wird für alle schlimmer."
    ],
    s2_cap: "Pressekonferenz der 6. Europäischen Konferenz über Weltraumschrott, Darmstadt, 25. April 2013.",
    s3_title: "Ausgediente Satelliten zum Absturz bringen",
    s3_body: [
      "Auch mit guter Vorbeugung müssen wir uns um die Objekte kümmern, die bereits im Orbit sind. Eine recht direkte Lösung ist das Deorbiting: Ein ausgedienter Satellit wird gezielt in die Atmosphäre zurückgeführt, wo er auf natürliche Weise verglüht.",
      "Dafür müssen von Anfang an zusätzliche Triebwerke oder Energiereserven eingeplant werden. Das erhöht die Kosten, doch der Preis des Nichtstuns ist viel höher. Frankreich war eines der ersten Länder, das dieses Prinzip in sein Weltraumrecht aufnahm und Betreiber verpflichtet, das Lebensende ihrer Raumfahrzeuge besser zu planen.",
      "Die Methode ist wirksam, muss aber sehr früh in der Mission mitgedacht werden. Nachhaltigkeit muss zur Selbstverständlichkeit werden, nicht zur Option."
    ],
    s3_cap: "Sonnenaufgang über der Erdatmosphäre.",
    s4_title: "Technologische Aufräumprojekte",
    s4_body: [
      "Schließlich gibt es Projekte, um den Weltraum aktiv aufzuräumen. Manche nutzen Netze, ein bisschen wie beim Fischen. Das hat die europäische Mission RemoveDEBRIS getestet: Sie fing erfolgreich einen kleinen Satelliten ein und beschleunigte seinen Wiedereintritt in die Atmosphäre.",
      "Andere Projekte setzen auf Roboterarme. Am weitesten fortgeschritten ist ClearSpace-1, entwickelt mit der EPFL (Eidgenössische Technische Hochschule Lausanne). Ziel ist es, ein großes Trümmerteil zu greifen und aus dem Orbit zu bringen. Langfristig könnte so ein echter Markt für Wartung im Weltraum entstehen.",
      "Es gibt sogar Ideen, mit Lasern von der Erde aus kleine Trümmerteile leicht abzulenken, damit sie zurückfallen. Diese Methoden sind noch experimentell, aber vielversprechend.",
      "Wichtig ist: Wir werden nie alle Fragmente einsammeln können. Fachleute empfehlen vor allem, jedes Jahr einige große Objekte zu entfernen, denn genau diese erzeugen bei einer Kollision Tausende neuer Trümmerteile."
    ],
    s4_cap: "Konzeptansicht von ClearSpace-1, das mit Roboterarmen ein Trümmerteil einfängt.",

    persp_title: "Ausblick",
    persp_body: [
      "Der technologische Fortschritt zeigt, dass das Aufräumen des Weltraums nach und nach möglich wird. Langfristig könnten diese Initiativen einen echten Wirtschaftszweig für den verantwortungsvollen Umgang mit Umlaufbahnen bilden.",
      "Doch auch wenn diese Lösungen existieren, werden sie nie vollständig umgesetzt oder eingehalten, solange die Beteiligten keinen klaren Vorteil darin sehen. Es braucht einen Anreiz, der wirklich ihre Aufmerksamkeit weckt: einen finanziellen. Ohne ihn bleiben die Bemühungen lückenhaft.",
      "Genau das zeigt das ökonomische Modell des Kessler-Syndroms der Forscher Nadir Adilov, Peter J. Alexander und Brendan M. Cunningham. Ihr Ansatz belegt, dass Nichtstun auf Dauer die weniger rentable Option wird. Je dichter der Schrott, desto schneller werden Satelliten zerstört, desto höher steigen die Versicherungskosten und desto riskanter werden Starts. Ab einer bestimmten Schwelle wird das System wirtschaftlich selbstzerstörerisch, und die Raumfahrtwirtschaft kann geschwächt werden, noch bevor die Umlaufbahnen vollständig gesättigt sind.",
      "Mit dieser Forschungsarbeit möchte ich vor allem auf dieses Problem aufmerksam machen und es verständlich darstellen. Unsere Zivilisation wird immer technologischer und abhängiger vom Weltraum. Deshalb ist es entscheidend, zusätzlichen Druck auf private Unternehmen und Staaten auszuüben, damit sie verantwortungsvoll handeln, und sei es nur, um ihr öffentliches Ansehen zu wahren.",
      "<strong>Eines ist klar: Nichtstun hat einen echten Preis.</strong> Alle in dieser Arbeit genannten Investitionen, Regeln und Vorbeugungsmaßnahmen sind notwendig, um die Zukunft der Raumfahrt zu sichern."
    ],

    fb_title: "War diese Seite hilfreich für Sie?",
    fb_sub: "Ihre Antwort hilft mir, das Projekt zu verbessern.",
    fb_yes: "Ja, hilfreich", fb_no: "Eher nicht",
    fb_thanks: "Danke für Ihr Feedback!",
    fb_count: "{n} Personen fanden es hilfreich",

    src_title: "Wichtigste Quellen",
    back_top: "Nach oben",
    privacy: "Datenschutz: Diese Seite verwendet weder Cookies noch Analyse-Tools. Die Zahl der Personen, die die Seite nützlich fanden, wird bei Supabase (einem Datenbank-Anbieter) gespeichert: Ein Klick auf „Ja“ fügt eine anonyme Stimme hinzu, ohne Namen, E-Mail oder andere persönliche Daten. Ihre Sprachwahl und Ihre Antwort werden auf Ihrem Gerät gespeichert.",
    footer: "Forschungsarbeit von Pauline Mophou, 2026.",
    stat_src: "Quelle: ESA, Space Environment Statistics, Stand 17. November 2026",
    webgl_off: "Die 3D-Erde konnte auf diesem Gerät nicht geladen werden."
  }
};
