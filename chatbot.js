
const keywordsMap = [
    { keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"], response: "Hello, how can I help you?" },
    { keywords: ["your name"], response: "I am SageBassam!" },
    { keywords: ["how are you"], response: "I am doing great, thanks for asking!" },
    { keywords: ["what can you do", "what do you do"], response: "I can answer your questions about IUGB." },
    {intent: "housing",
        keywords: [
            "boarding",
            "accommodation",
            "residence",
            "hostel",
            "sleep",
            "female dorm",
            "male dorm",
            "boarding options",
            "do you have boarding facilities",
            "means of transportation", "transport options", "bus to",
            "residence", 
            "do you offer accommodation"
        ], 
        response: "We offer a variety of on-campus and off-campus housing options, with designated separate residences for minors and adults. Females have two on-campus residences with single and multiple occupancy rooms, while males have two off-campus residences with double occupancy. Additionally, we provide both boarding (Bassam) and bus transportation services (Abidjan-Bassam)."
    },
    { keywords: ["class schedule", "where is my schedule","schedule", "find my schedule", "access my schedule"], response: "Tap this link to view your schedule. <a href= 'https://my.iugb.edu.ci/ICS/Students_Portal/My_Courses.jnz?portlet=My_Course_Schedule' >View Student Schedule</a>." },
    { keywords: ["grades from last semester", "results for the past semester", "last semester"], response: "Log into the student portal and view your Grade Report. <a href='https://my.iugb.edu.ci/ICS/'>View grades</a>." },
    { keywords: ["academic calendar"], response: "The academic calendar is available on the school website and student portal. <a href='https://my.iugb.edu.ci/ICS/icsfs/IUGB_2024-2025_Calendar_bst_20240824.pdf?target=997689d3-dbd7-478a-81ff-27ad51db6dfa'> View academic calendar </a>"},
    { keywords: ["apply", "submit application", "application forms", "application steps", "application process", "how do i apply"], response: "Visit the Registrar in our Deux Plateux Office to get and fill out the application forms." },
    { keywords: ["scholarship", "financial aid", "eligible for financial aid", "eligible for scholarship"], response: "Scholarships are offered through the IUGB Foundation based on need. Visit the Registrar for details." },
    { keywords: ["tuition", "school fees", "how much are the fees", "how much does it cost", "cost", "fees"], response: "COMMUTING STUDENTS <br> ECOWAS Students- 2 240 000 FCFA <br> Non ECOWAS Students- 2 408 000 FCFA <br> UPP- 1 880 000 FCFA <br> <br> RESIDENTIAL STUDENTS <br> Add the sum of 750 000 FCFA."} ,
    { keywords: ["sports", "societies", "clubs"], response: "Sports: football, basketball. Societies: Speech, Dance, Movie Assembly, ISAD, and more." },
    { keywords: ["transcript", "request for transcript"], response: "Submit a transcipt request by mail and visit the Registrar in Deux Plateaux for collection." },
    { keywords: ["services institution offer", "services IUGB offer", "what does the school offer" ], response: "We provide Bachelor Degrees and an English Learning program." },
    { keywords: ["accepted abroad", "acceptable abroad", "internationally recognized", "recognized in foreign countries"], response: "Yes, your Bachelor degree is accepted abroad." },
    { keywords: ["what minors do you offer", "minor subjects"], response: "STEM minors: Actuarial Science, Math, Computer Science. BSS minors: Accounting, International Relations, Marketing, and more." },
    { keywords: ["jobs on campus", "part-time work", "jobs to do on campus", "work in school" , "part time", "student jobs"], response: "You can work on campus as assistants in offices, libraries, or the Student Government." },
    { keywords: ["internship", "work after getting my degree", "internship opportunities", "jobs after graduation"], response: "Contact the University-Industry Liaisons Office for help with internships and jobs." },
    { keywords: ["jspot","internet", "site not working"], response: "Internet connection is available on campus as well as all off-campus residences. If you have an issue, contact IT at helpdesk@iugb.edu.ci." },
    { keywords: ["if i don't speak english", "if my english is not good", "bad english", "improve english", "english language problem", "french speaker"], response: "Enroll in our University Preparatory Program to improve your English." },
    { keywords: ["language of instruction", "language are courses taught in"], response: "All courses are taught in English." },
    { keywords: ["what facilities do you have", "infrastructure on campus"], response: "We have a basketball court, library, and air-conditioned classrooms with functional projectors"},
    { keywords: ["choose a major", "choosing a major" ], response: "Contact the Office of Student Advisors for help." },
    { keywords: ["study abroad", "exchange programs"], response: "Exchange and study abroad programs are not yet available. Check with Student Advisors for updates." },
    { keywords: ["how do i adapt to the environment", "adapt to the english environment"], response: "Participate in class, join student assemblies, and get involved in SGA activities." },
    { keywords: ["after my degree","life after IUGB", "travel after my degree", "overseas support"], response: "Visit the Office of Student Advisors for career or relocation support after graduation." },
    { keywords: ["cafeteria menu", "food", "ticket"], response: "Download the IUGBSelfService app to check the cafeteria menu and process tickets for meals." },
    { keywords: ["do you have boarding facilities", "means of transportation", "residence", "do you offer accommodation"], response: "Yes, we offer both boarding(Bassam) and bus transportation services (Abidjan-Bassam). " },
    { keywords: ["student life", "life at school", "fun", "students"], response: "Life is fun and students are friendly, sociable, and from diverse backgrounds and nationalities."},
    { keywords: ["admission requirements", "requirements for admission", "qualifications", "admission eligibility"], response: "Admission is based on English and Math levels, completion of secondary school in good standing, and personal qualities. Applicants who do not meet the requirements may be referred to the University Preparatory Program (UPP)." },
    { keywords: ["facilities support students with disability", "disability", "disabled"], response:  "Currently, the Grand-Bassam campus does not support students with disabilities. However, plans are in the pipeline for our second campus."},
    { keywords: ["salut", "bonjour", "bon après-midi", "bonsoir"], response: "Bonjour, comment puis-je vous aider ?" },
    { keywords: ["ton nom, votre nom"], response: "Je suis SageBassam !" },
    { keywords: ["comment ça va", "ça va"], response: "Je vais très bien, merci!" },
    { keywords: ["que peux-tu faire", "que fais-tu","que faites-vous?", "que pouvez-vous faire?"], response: "Je peux répondre à vos questions sur IUGB." },
    { keywords: ["internat", "hébergement", "résidence", "foyer", "où dorment les étudiants", "dortoir filles", "dortoir garçons", "options de logement", "internat", "moyens de transport", "résidence", "proposez-vous un hébergement"], response: "Nous offrons une variété d’options de logement sur le campus et hors campus, avec des résidences séparées désignées pour les mineurs et les adultes. Les femmes ont deux résidences sur le campus avec des chambres à occupation simple et à occupation multiple, tandis que les hommes ont deux résidences hors campus avec une chambre double. En outre, nous fournissons à la fois des services d’embarquement (Bassam) et de transport par bus (Abidjan-Bassam)." },
    { keywords: ["options de transport", "bus pour", "moyens de transport"], response: "Les étudiants peuvent utiliser le bus universitaire de Deux Plateaux à Bassam (lundi–vendredi) ou les transports en commun locaux." },
    { keywords: ["emploi du temps", "où est mon emploi du temps", "horaire", "trouver mon emploi du temps", "accéder à mon emploi du temps"], response: "Cliquez sur ce lien pour voir votre emploi du temps. <a href='https://my.iugb.edu.ci/ICS/Students_Portal/My_Courses.jnz?portlet=My_Course_Schedule' >Voir l'emploi du temps</a>." },
    { keywords: ["notes du dernier semestre", "résultats du semestre précédent", "dernier semestre"], response: "Connectez-vous au portail étudiant pour voir votre relevé de notes. <a href='https://my.iugb.edu.ci/ICS/'>Voir les notes</a>." },
    { keywords: ["calendrier académique","calendrier scolaire"] , response: "Le calendrier académique est disponible sur le site web de l'école et le portail étudiant. <a href='https://my.iugb.edu.ci/ICS/icsfs/IUGB_2024-2025_Calendar_bst_20240824.pdf?target=997689d3-dbd7-478a-81ff-27ad51db6dfa'> Voir le calendrier académique </a>" },
    { keywords: ["candidature", "soumettre une candidature", "formulaires de candidature", "comment postuler", "procédure d'admission", "procédure d'admission", "candidature", "étapes d'admission"], response: "Visitez notre bureau au Deux Plateaux pour obtenir et remplir les formulaires." },
    { keywords: ["bourse", "aide financière", "éligible à une bourse", "éligible à une aide"], response: "Des bourses sont offertes par la Fondation IUGB selon les besoins. Renseignez-vous auprès du Registraire." },
    { keywords: ["frais de scolarité", "frais", "combien coûtent les frais", "coût", "prix"], response: "ÉTUDIANTS NON INTERNES <br> Étudiants CEDEAO : 2 240 000 FCFA <br> Étudiants hors CEDEAO : 2 408 000 FCFA <br> UPP : 1 880 000 FCFA <br> <br> ÉTUDIANTS INTERNES <br> Ajoutez la somme de 750 000 FCFA." },
    { keywords: ["sport", "associations"], response: "Sports : football, basket. Clubs :  Les assemblées de Débat, Danse, Cinéma, ISAD, et autres." },
    { keywords: ["relevé de notes", "demande de relevé de notes"], response: "Soumettez une demande par mail et prendre un rendez-vous chez le Registraire à Deux Plateaux pour le récupérer." },
    { keywords: ["quelles sont des services proposés", "quelles sont services de l'UIGB", "services", "offres de l'école"], response: "Nous offrons des diplômes de licence et un program de langue anglaise via notre Centre for Continuing Education." },
    { keywords: ["reconnu à l'étranger", "acceptable à l'étranger", "reconnu internationalement", "diplôme reconnu"], response: "Oui, votre diplôme de licence est reconnu à l'étranger." },
    { keywords: ["quels sont les programmes secondaires que vous proposez?", "options secondaires", "matières secondaires"], response: "Minors en STEM : Actuariat, Mathématiques, Informatique. Minors en BSS : Comptabilité, Relations Internationales, Marketing, etc." },
    { keywords: ["travail sur le campus", "travail à temps partiel", "emplois sur le campus", "travail à l'école", "temps partiel", "emplois pour étudiants", "travailler à l'université"], response: "Vous pouvez travailler sur le campus comme assistant dans les bureaux, bibliothèques ou au sein du Gouvernement Étudiant." },
    { keywords: ["stage", "emploi après le diplôme", "opportunités de stage", "carrière après les études"], response: "Contactez le Bureau des Relations Université-Industrie pour les stages et opportunités d'emploi." },
    { keywords: ["jspot", "internet", "site ne fonctionne pas"], response: "Contactez l'assistance informatique à helpdesk@iugb.edu.ci." },
    { keywords: ["je ne parle pas anglais", "mon anglais n'est pas bon", "problème d'anglais", "améliorer l'anglais", "je parle français"], response: "Inscrivez-vous au Programme Préparatoire Universitaire pour améliorer votre anglais." },
    { keywords: ["langue d'enseignement", "langue des cours"], response: "Tous les cours sont enseignés en anglais." },
    { keywords: ["quelles infrastructures", "installations sur le campus"], response: "Nous avons un terrain de basket, une bibliothèque, et des salles climatisées avec projecteurs." },
    { keywords: ["choisir une filière", "comment choisir sa filière"], response: "Contactez le Bureau des Conseillers Académiques." },
    { keywords: ["étudier à l'étranger", "programmes d'échange"], response: "Les programmes d'échange ou à l'étranger ne sont pas encore disponibles. Vérifiez auprès des Conseillers Académiques pour les mises à jour." },
    { keywords: ["comment m'adapter à l'environnement", "m'adapter à l'anglais"], response: "Participez en classe, rejoignez les assemblées étudiantes et engagez-vous dans les activités du Gouvernement Étudiant." },
    { keywords: ["après mon diplôme", "vie après IUGB", "voyage après les études", "soutien à l'étranger"], response: "Rendez-vous au Bureau des Conseillers Académiques pour obtenir un accompagnement professionnel ou à l'étranger après le diplôme." },
    { keywords: ["menu de la cantine", "nourriture"], response: "Téléchargez l'application IUGBSelfService pour consulter le menu de la cafétéria." },
    { keywords: ["vie étudiante", "vie à l'école"], response: "La vie est agréable et les étudiants sont sympathiques, sociables et viennent de milieux divers." },
    { keywords: ["conditions d'admission", "exigences", "critères", "admissibilité"], response: "L'admission est basée sur le niveau d'anglais et de mathématiques, la réussite au secondaire et les qualités personnelles. Les candidats qui ne répondent pas aux critères peuvent être orientés vers le Programme Préparatoire Universitaire (UPP)." },
    { keywords: ["handicap", "étudiants handicapés", "personnes en situation de handicap"], response: "Actuellement, le campus de Grand-Bassam n'est pas adapté aux étudiants en situation de handicap. Des aménagements sont prévus pour le futur campus." },
];

const frenchIndicators = [
    "bonjour", "bonsoir", "salut", "comment", "quoi", "où", "quel", "quels", "quelle", "quelles",
    "étudier", "études", "étudiant", "étudiante", "université", "iugb", "langue", "formation",
    "logement", "hébergement", "dortoir", "internat", "résidence", "frais", "scolarité", "prix", "coût",
    "bourse", "aide financière", "candidature", "admission", "formulaire", "programme", "cours",
    "matières", "enseigné", "enseignement", "école", "soutien", "travail", "emploi", "travail à temps partiel",
    "cantine", "menu", "repas", "horaire", "emploi du temps", "notes", "relevé", "résultats",
    "diplôme", "reconnu", "étranger", "états-unis", "français", "je ne parle pas anglais", "parle français"
];

function submitQuestion() {
    const userInputField = document.getElementById("userInput");
    const chatlog = document.getElementById("chatlog");
    const language = document.getElementById("languageToggle").value; // Get language toggle value

    const userInput = userInputField.value.trim().toLowerCase();
    if (userInput === "") return;

   // (this line is replaced by the stuff below up until userMessage) chatlog.innerHTML += `<p><strong>You:</strong> ${userInput}</p>`;
const userMessage = document.createElement("p");

userMessage.innerHTML = "<strong>You:</strong> ";

const userText = document.createTextNode(userInput);

userMessage.appendChild(userText);

chatlog.appendChild(userMessage);
    let response = null;

    for (const entry of keywordsMap) {
    for (const keyword of entry.keywords) {

    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const regex = new RegExp(`\\b${escapedKeyword}\\b`, "i");

        if (regex.test(userInput)) {
            response = entry.response;
            break;
        }
    }

    if (response) break;
}


    if (!response) {
        if (language === "fr") {
            response = "Je suis désolé, je ne comprends pas cette question. Veuillez poser une autre question liée à l'IUGB.";
        } else {
            response = "Sorry, I don't understand that question. Please ask a different question related to IUGB.";
        }
    }
const botMessage = document.createElement("p");

botMessage.innerHTML = `<strong>SB:</strong> ${response}`;

chatlog.appendChild(botMessage);
    userInputField.value = "";
    chatlog.scrollTop = chatlog.scrollHeight;
}

// Make function accessible from HTML <button onclick="submitQuestion()">
window.submitQuestion = submitQuestion;








