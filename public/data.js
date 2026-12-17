/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-1B32BD8FC7B739DF4B3E */
/* Gapwiechter content. Every text array follows the order: fr, en, lb, de, pt, it, es. */
(function (w) {
  "use strict";
  var AIA = "https://eur-lex.europa.eu/eli/reg/2024/1689/oj";
  var DORA = "https://eur-lex.europa.eu/eli/reg/2022/2554/oj";
  var GDPR = "https://eur-lex.europa.eu/eli/reg/2016/679/oj";
  var NIS = "https://eur-lex.europa.eu/eli/dir/2022/2555/oj";
  var ILR = "https://www.ilr.lu/en/sectors/niss/nis-2/";
  function euAI(p) { return p.eu; }
  function high(p) { return p.eu && p.use === "high"; }
  function highProv(p) { return high(p) && p.role === "provider"; }
  function dora(p) { return p.eu && p.financial; }
  function nis(p) { return p.eu && p.nis2; }
  function gdpr(p) { return p.personal && (p.eu || p.uk); }
  function c(id, fw, ref, since, url, applies, weight, t, a) {
    return { id: id, fw: fw, ref: ref, since: since, url: url, applies: applies, weight: weight, t: t, a: a };
  }
  var CONTROLS = [
c("ai-inventory","EU AI Act","Art. 6","2027-12-02",AIA,euAI,2,
["Inventaire et classification des systèmes d’IA","AI system inventory and risk classification","Inventar a Klassifikatioun vun den AI-Systemer","Inventar und Risikoklassifizierung der KI-Systeme","Inventário e classificação de risco dos sistemas de IA","Inventario e classificazione dei sistemi di IA","Inventario y clasificación de los sistemas de IA"],
["Lister chaque système, son usage prévu et sa classe de risque.","List every system, its intended purpose and its risk class.","All System mat Zweck a Risikoklass oplëschten.","Jedes System mit Zweck und Risikoklasse erfassen.","Listar cada sistema, sua finalidade e classe de risco.","Elencare ogni sistema, finalità e classe di rischio.","Listar cada sistema, su finalidad y clase de riesgo."]),
c("ai-prohibited","EU AI Act","Art. 5","2025-02-02",AIA,euAI,3,
["Filtrage des pratiques interdites","Screening for prohibited practices","Kontroll op verbuede Praktiken","Prüfung auf verbotene Praktiken","Triagem de práticas proibidas","Verifica delle pratiche vietate","Revisión de prácticas prohibidas"],
["Documenter qu’aucun cas d’usage ne relève de l’article 5.","Document that no use case falls under Article 5.","Dokumentéieren, datt kee Fall ënner den Artikel 5 fält.","Dokumentieren, dass kein Anwendungsfall unter Artikel 5 fällt.","Documentar que nenhum uso se enquadra no artigo 5.","Documentare che nessun uso rientra nell’articolo 5.","Documentar que ningún uso entra en el artículo 5."]),
c("ai-literacy","EU AI Act","Art. 4","2025-02-02",AIA,euAI,1,
["Maîtrise de l’IA par le personnel","Staff AI literacy","AI-Kompetenz vum Personal","KI-Kompetenz des Personals","Literacia em IA da equipa","Alfabetizzazione del personale sull’IA","Alfabetización en IA del personal"],
["Mettre en place et tracer des actions de formation.","Run and record training measures.","Formatiounen organiséieren an notéieren.","Schulungsmaßnahmen durchführen und nachweisen.","Realizar e registar ações de formação.","Svolgere e registrare attività formative.","Realizar y registrar acciones de formación."]),
c("ai-transparency","EU AI Act","Art. 50","2026-08-02",AIA,function(p){return p.eu&&(p.use==="transparency"||p.use==="high");},2,
["Information des personnes et marquage des contenus","User notices and content marking","Informatioun vun de Leit a Markéierung vum Inhalt","Hinweise für Betroffene und Kennzeichnung","Aviso aos utilizadores e marcação de conteúdos","Informativa agli utenti e marcatura dei contenuti","Aviso a usuarios y marcado de contenidos"],
["Signaler l’interaction avec une IA et les contenus synthétiques.","Disclose AI interaction and synthetic content.","Soen, wann eng AI oder syntheteschen Inhalt am Spill ass.","KI-Interaktion und synthetische Inhalte offenlegen.","Informar sobre a interação com IA e o conteúdo sintético.","Segnalare l’interazione con IA e i contenuti sintetici.","Informar la interacción con IA y el contenido sintético."]),
c("ai-risk","EU AI Act","Art. 9","2027-12-02",AIA,highProv,3,
["Système de gestion des risques","Risk management system","Risikomanagementsystem","Risikomanagementsystem","Sistema de gestão de riscos","Sistema di gestione dei rischi","Sistema de gestión de riesgos"],
["Identifier, évaluer et réduire les risques sur tout le cycle de vie.","Identify, assess and reduce risks across the lifecycle.","Risiken iwwer de ganze Liewenszyklus erkennen a reduzéieren.","Risiken über den Lebenszyklus erkennen und mindern.","Identificar, avaliar e reduzir riscos em todo o ciclo de vida.","Identificare e ridurre i rischi nell’intero ciclo di vita.","Identificar y reducir riesgos en todo el ciclo de vida."]),
c("ai-docs","EU AI Act","Art. 11","2027-12-02",AIA,highProv,2,
["Documentation technique","Technical documentation","Technesch Dokumentatioun","Technische Dokumentation","Documentação técnica","Documentazione tecnica","Documentación técnica"],
["Tenir le dossier de l’annexe IV à jour avant la mise sur le marché.","Keep the Annex IV file current before market placement.","Den Dossier vun der Annex IV aktuell halen.","Die Anhang-IV-Unterlagen vor Inverkehrbringen pflegen.","Manter o dossiê do Anexo IV atualizado antes da colocação no mercado.","Tenere aggiornato il fascicolo dell’allegato IV.","Mantener al día el expediente del anexo IV."]),
c("ai-logs","EU AI Act","Art. 12, 26","2027-12-02",AIA,high,2,
["Journalisation automatique","Automatic event logging","Automatesch Protokolléierung","Automatische Protokollierung","Registo automático de eventos","Registrazione automatica degli eventi","Registro automático de eventos"],
["Enregistrer les événements et les conserver au moins six mois.","Record events and retain logs for at least six months.","Evenementer notéieren a mindestens sechs Méint halen.","Ereignisse aufzeichnen, mindestens sechs Monate aufbewahren.","Registar eventos e conservar os registos durante, pelo menos, seis meses.","Registrare gli eventi e conservarli almeno sei mesi.","Registrar eventos y conservarlos al menos seis meses."]),
c("ai-oversight","EU AI Act","Art. 14, 26","2027-12-02",AIA,high,3,
["Supervision humaine et arrêt","Human oversight and stop mechanism","Mënschlech Opsiicht a Stop-Funktioun","Menschliche Aufsicht und Stopp-Funktion","Supervisão humana e mecanismo de parada","Supervisione umana e arresto","Supervisión humana y parada"],
["Désigner des personnes compétentes pouvant corriger ou arrêter.","Assign competent people able to override or stop it.","Kompetent Leit benennen, déi agräife kënnen.","Befähigte Personen benennen, die eingreifen können.","Designar pessoas capazes de corrigir ou parar o sistema.","Designare persone in grado di intervenire o fermare.","Designar personas capaces de intervenir o detener."]),
c("ai-fria","EU AI Act","Art. 27","2027-12-02",AIA,function(p){return high(p)&&p.role==="deployer";},2,
["Analyse d’impact sur les droits fondamentaux (selon le cas)","Fundamental rights impact assessment (where required)","Grondrechter-Impaktanalys (wa verlaangt)","Grundrechte-Folgenabschätzung (falls erforderlich)","Avaliação de impacto nos direitos fundamentais (quando exigida)","Valutazione d’impatto sui diritti fondamentali (se dovuta)","Evaluación de impacto en derechos fundamentales (si procede)"],
["Vérifier si l’article 27 s’applique et réaliser l’analyse.","Check whether Article 27 applies and complete the assessment.","Préiwen, ob den Artikel 27 gëllt, an d’Analys maachen.","Anwendbarkeit von Artikel 27 prüfen und durchführen.","Verificar se o artigo 27 se aplica e realizar a avaliação.","Verificare se si applica l’articolo 27 ed eseguirla.","Comprobar si aplica el artículo 27 y realizarla."]),
c("dora-framework","DORA","Art. 6","2025-01-17",DORA,dora,3,
["Cadre de gestion du risque TIC","ICT risk management framework","ICT-Risikomanagement-Kader","IKT-Risikomanagementrahmen","Quadro de gestão do risco das TIC","Quadro di gestione del rischio ICT","Marco de gestión del riesgo TIC"],
["Approuver et réexaminer le cadre au moins une fois par an.","Approve and review the framework at least yearly.","De Kader mindestens eemol am Joer iwwerpréiwen.","Rahmen mindestens jährlich prüfen und genehmigen.","Aprovar e rever o quadro pelo menos uma vez por ano.","Approvare e riesaminare il quadro almeno ogni anno.","Aprobar y revisar el marco al menos cada año."]),
c("dora-incident","DORA","Art. 17-19","2025-01-17",DORA,dora,3,
["Gestion et notification des incidents TIC","ICT incident management and reporting","ICT-Tëschefäll gestéieren a mellen","IKT-Vorfälle behandeln und melden","Gestão e notificação de incidentes das TIC","Gestione e notifica degli incidenti ICT","Gestión y notificación de incidentes TIC"],
["Classer les incidents et notifier la CSSF dans les délais.","Classify incidents and report to the authority on time.","Tëschefäll klasséieren an an der Zäit mellen.","Vorfälle klassifizieren und fristgerecht melden.","Classificar incidentes e notificar a autoridade no prazo.","Classificare gli incidenti e notificare nei termini.","Clasificar incidentes y notificar a tiempo."]),
c("dora-testing","DORA","Art. 24","2025-01-17",DORA,dora,2,
["Tests de résilience opérationnelle numérique","Digital operational resilience testing","Tester vun der digitaler Resilienz","Tests der digitalen Resilienz","Testes de resiliência operacional digital","Test di resilienza operativa digitale","Pruebas de resiliencia operativa digital"],
["Tester au moins chaque année les systèmes critiques.","Test critical systems at least yearly.","Kritesch Systemer mindestens eemol am Joer testen.","Kritische Systeme mindestens jährlich testen.","Testar os sistemas críticos pelo menos uma vez por ano.","Testare i sistemi critici almeno ogni anno.","Probar los sistemas críticos al menos cada año."]),
c("dora-thirdparty","DORA","Art. 28","2025-01-17",DORA,dora,2,
["Registre des prestataires TIC","Register of ICT third-party providers","Register vun den ICT-Fournisseuren","Register der IKT-Drittdienstleister","Registo de fornecedores de TIC","Registro dei fornitori ICT terzi","Registro de proveedores TIC"],
["Tenir le registre des contrats et les stratégies de sortie.","Keep the contract register and exit strategies.","Kontraktregister an Exit-Strategie féieren.","Vertragsregister und Ausstiegsstrategien führen.","Manter o registo de contratos e as estratégias de saída.","Tenere il registro dei contratti e le strategie di uscita.","Mantener el registro de contratos y estrategias de salida."]),
c("nis-register","NIS2 (LU)","Loi 5.5.2026","2026-05-10",ILR,nis,2,
["Enregistrement auprès de l’autorité compétente","Registration with the competent authority","Umeldung bei der zoustänneger Autoritéit","Registrierung bei der zuständigen Behörde","Registo na autoridade competente","Registrazione presso l’autorità competente","Registro ante la autoridad competente"],
["Au Luxembourg, vérifier le champ d’application et s’enregistrer à l’ILR.","In Luxembourg, confirm scope and register with the ILR.","Zu Lëtzebuerg Uwendung préiwen a beim ILR umellen.","In Luxemburg Geltung prüfen und beim ILR registrieren.","No Luxemburgo, confirmar o enquadramento e efetuar o registo no ILR.","In Lussemburgo, verificare l’ambito e registrarsi presso l’ILR.","En Luxemburgo, confirmar el ámbito y registrarse en el ILR."]),
c("nis-measures","NIS2","Art. 21","2024-10-18",NIS,nis,3,
["Mesures de gestion des risques cyber","Cybersecurity risk-management measures","Cybersécherheets-Moossnamen","Cybersicherheits-Risikomaßnahmen","Medidas de gestão dos riscos de cibersegurança","Misure di gestione del rischio cyber","Medidas de gestión del riesgo cibernético"],
["Couvrir continuité, chaîne d’approvisionnement, MFA et chiffrement.","Cover continuity, supply chain, MFA and encryption.","Kontinuitéit, Liwwerketten, MFA a Verschlësselung ofdecken.","Kontinuität, Lieferkette, MFA und Verschlüsselung abdecken.","Abranger continuidade, cadeia de abastecimento, MFA e criptografia.","Coprire continuità, filiera, MFA e cifratura.","Cubrir continuidad, cadena de suministro, MFA y cifrado."]),
c("nis-incident","NIS2","Art. 23","2024-10-18",NIS,function(p){return nis(p)&&!p.financial;},3,
["Notification des incidents importants","Significant incident notification","Meldung vu grousse Tëschefäll","Meldung erheblicher Vorfälle","Notificação de incidentes significativos","Notifica degli incidenti significativi","Notificación de incidentes significativos"],
["Alerte sous 24 h, notification sous 72 h, rapport sous un mois.","Early warning 24 h, notification 72 h, report within one month.","Warnung 24 h, Meldung 72 h, Rapport bannent engem Mount.","Frühwarnung 24 h, Meldung 72 h, Bericht in einem Monat.","Alerta em 24 h, notificação em 72 h, relatório em um mês.","Preallarme 24 h, notifica 72 h, relazione entro un mese.","Alerta 24 h, notificación 72 h, informe en un mes."]),
c("nis-board","NIS2","Art. 20","2024-10-18",NIS,nis,2,
["Responsabilité de la direction","Management body accountability","Verantwortung vun der Direktioun","Verantwortung der Leitungsorgane","Responsabilidade da direção","Responsabilità degli organi di gestione","Responsabilidad de la dirección"],
["La direction approuve les mesures et suit une formation.","Management approves the measures and is trained.","D’Direktioun guttheescht d’Moossnamen a gëtt forméiert.","Leitung genehmigt Maßnahmen und wird geschult.","A direção aprova as medidas e recebe formação.","La direzione approva le misure e si forma.","La dirección aprueba las medidas y se forma."]),
c("gdpr-records","GDPR","Art. 30","2018-05-25",GDPR,gdpr,2,
["Registre des activités de traitement","Records of processing activities","Verzeechnes vun de Veraarbechtungen","Verzeichnis der Verarbeitungstätigkeiten","Registo das atividades de tratamento","Registro delle attività di trattamento","Registro de actividades de tratamiento"],
["Documenter finalités, catégories, destinataires et durées.","Document purposes, categories, recipients and retention.","Zwecker, Kategorien, Empfänger an Dauer notéieren.","Zwecke, Kategorien, Empfänger und Fristen erfassen.","Documentar finalidades, categorias, destinatários e prazos.","Documentare finalità, categorie, destinatari e tempi.","Documentar fines, categorías, destinatarios y plazos."]),
c("gdpr-dpia","GDPR","Art. 35","2018-05-25",GDPR,gdpr,3,
["Analyse d’impact (AIPD)","Data protection impact assessment","Dateschutz-Impaktanalys (DPIA)","Datenschutz-Folgenabschätzung","Avaliação de impacto sobre a proteção de dados","Valutazione d’impatto sulla protezione dei dati","Evaluación de impacto de protección de datos"],
["Réaliser l’AIPD quand le risque pour les personnes est élevé.","Carry out a DPIA when risk to individuals is high.","Eng DPIA maachen, wann de Risiko héich ass.","Bei hohem Risiko eine DSFA durchführen.","Fazer a avaliação quando o risco às pessoas for alto.","Eseguire la DPIA quando il rischio è elevato.","Realizar la evaluación cuando el riesgo sea alto."]),
c("gdpr-breach","GDPR","Art. 33","2018-05-25",GDPR,gdpr,3,
["Notification des violations sous 72 h","72-hour breach notification","Meldung vu Verletzungen bannent 72 h","Meldung von Verletzungen in 72 Stunden","Notificação de violação em 72 h","Notifica delle violazioni entro 72 ore","Notificación de brechas en 72 horas"],
["Tenir une procédure testée vers la CNPD ou l’ICO.","Keep a tested procedure to notify the CNPD or ICO.","Eng getest Prozedur fir CNPD oder ICO hunn.","Getestetes Meldeverfahren an CNPD oder ICO.","Ter um procedimento testado para notificar a CNPD ou o ICO.","Avere una procedura testata verso CNPD o ICO.","Tener un procedimiento probado ante la CNPD o el ICO."]),
c("gdpr-transfers","GDPR","Art. 44-49","2018-05-25",GDPR,gdpr,2,
["Transferts hors EEE et Royaume-Uni","Transfers outside the EEA and UK","Transferten ausserhalb vum EWR a UK","Übermittlungen außerhalb EWR und UK","Transferências para fora do EEE e Reino Unido","Trasferimenti fuori SEE e Regno Unito","Transferencias fuera del EEE y Reino Unido"],
["Encadrer chaque transfert (adéquation, CCT, IDTA).","Cover every transfer (adequacy, SCCs, IDTA).","All Transfert ofsécheren (Adequanz, SCC, IDTA).","Jede Übermittlung absichern (Angemessenheit, SCC, IDTA).","Fundamentar cada transferência (adequação, SCC, IDTA).","Coprire ogni trasferimento (adeguatezza, SCC, IDTA).","Cubrir cada transferencia (adecuación, CCT, IDTA)."]),
c("gdpr-automated","GDPR","Art. 22 (UK: 22A-22D)","2018-05-25",GDPR,gdpr,2,
["Décisions entièrement automatisées","Solely automated decisions","Voll automatiséiert Entscheedungen","Ausschließlich automatisierte Entscheidungen","Decisões exclusivamente automatizadas","Decisioni interamente automatizzate","Decisiones totalmente automatizadas"],
["Prévoir intervention humaine et contestation. Les règles UK diffèrent.","Provide human review and contest. UK rules differ.","Mënschlech Iwwerpréiwung virgesinn. UK ass anescht.","Menschliche Überprüfung vorsehen. UK weicht ab.","Prever intervenção humana e contestação. No Reino Unido as regras são diferentes.","Prevedere revisione umana. Le regole UK differiscono.","Prever revisión humana. Las reglas del Reino Unido difieren."])
  ];
  w.GW_CONTROLS = CONTROLS;
})(window);
