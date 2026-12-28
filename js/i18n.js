// Lightweight client-side i18n for PawMatch (default: 'pl')
const I18N = {
  pl: {
    'emergency.label': 'Zwierzę w niebezpieczeństwie? Zadzwoń od razu:',
    'emergency.hours': 'czynne całą dobę',
    'nav.adopt': 'Zwierzaki do adopcji',
    'nav.match': 'Kto do Ciebie pasuje?',
    'nav.care': 'Opieka nad Twoim pupilem',
    'nav.volunteer': 'Dołącz do nas',
    'nav.donate': 'Wesprzyj nas',
    'nav.contact': 'Kontakt',
    'nav.report': 'Zgłoś znalezione zwierzę',

    'home.hero.title': 'Znajdź swojego przyjaciela',
    'home.hero.subtitle': 'Odpowiedz na kilka pytań, a pomożemy Ci znaleźć idealną parę.',
    'home.hero.browse': 'Przeglądaj zwierzaki',
    'home.hero.quiz': 'Rozpocznij quiz dopasowania (Match)',
    'home.hero.alt.0': 'Pracownicy i wolontariusze ze zwierzakami w schronisku PawMatch',
    'home.hero.alt.1': 'Psy bawiące się razem na zielonym wybiegu w schronisku',
    'home.hero.alt.2': 'Dziewczynka bawiąca się z kotkami w kociarni schroniska',
    'home.hero.alt.3': 'Pora karmienia psów na wybiegu w schronisku',
    'home.hero.alt.4': 'Opiekunowie z psami i kotem na ławce w schronisku',
    'home.hero.eyebrow': 'SCHRONISKO • ADOPCJE • CENTRUM OPIEKI • KRAKÓW',
    'home.featured.title': 'Czekają na kochający dom',
    'home.featured.all': 'Zobacz wszystkie',
    'home.quick.title': 'Szybkie akcje',
    'home.quick.behavior.title': 'Umów konsultację behawioralną',
    'home.quick.behavior.desc': 'Pomoc w problemach z zachowaniem',
    'home.quick.volunteer.title': 'Dołącz do grona',
    'home.quick.volunteer.desc': 'Spacery, opieka, transport',
    'home.quick.donate.title': 'Przekaż darowiznę',
    'home.quick.donate.desc': 'Karma, leczenie, schronienie',
    'home.quick.shelters.title': 'Inne schroniska',
    'home.quick.shelters.desc': 'Znajdź pomoc w okolicy',
    'common.more': 'Więcej',
    'common.backHome': 'Wróć do strony głównej',
    'common.cancel': 'Anuluj',

    'catalog.title': 'Zwierzaki do adopcji',
    'catalog.filters': 'Filtry',
    'catalog.search': 'Szukaj',
    'catalog.search.placeholder': 'Imię zwierzaka',
    'catalog.species': 'Gatunek',
    'catalog.breed': 'Rasa',
    'catalog.ageGroup': 'Wiek',
    'catalog.gender': 'Płeć',
    'catalog.size': 'Rozmiar',
    'catalog.activity': 'Aktywność',
    'catalog.reset': 'Wyczyść filtry',
    'catalog.found': 'Znaleziono:',
    'catalog.empty': 'Brak wyników. Zmień filtry.',
    'catalog.missing': 'Nie znaleziono zwierzaka',
    'catalog.back': 'Wróć do katalogu',

    'animal.backMatch': 'Wyniki Match',
    'animal.scene.0': 'Portret',
    'animal.scene.1': 'Zabawa',
    'animal.scene.2': 'Drzemka',
    'animal.scene.3': 'Na co dzień',
    'animal.stayPrefix': 'w schronisku od:',
    'animal.breedPrefix': 'Rasa:',
    'animal.trait.0': 'Energia',
    'animal.trait.1': 'Stosunek do dzieci',
    'animal.trait.2': 'Inne zwierzęta',
    'animal.trait.3': 'Zdrowie',
    'animal.applyBtn': 'Wypełnij formularz adopcyjny',
    'animal.meetBtn': 'Umów spotkanie',

    'match.title': 'Dopasuj zwierzaka do swojego stylu życia',
    'match.subtitle': 'Odpowiedz na kilka pytań, aby poznać pasujących podopiecznych.',
    'match.results.title': 'Propozycje dopasowane do Ciebie',
    'match.results.subtitle': 'Wyniki mają charakter orientacyjny.',
    'match.yourAnswers': 'Twoje odpowiedzi',
    'match.editAnswers': 'Zmień odpowiedzi',
    'match.restart': 'Rozpocznij od nowa',
    'match.allSpecies': 'Wszystkie',
    'match.lowWarning': 'Brak wysokich dopasowań (70%). Poniżej pokazujemy najbliższe propozycje. Zmień odpowiedzi lub <a href="adopt.html">zobacz katalog</a>.',
    'match.uncertain': 'Dopasowanie niepewne — brakuje danych.',
    'match.score': 'Dopasowanie:',
    'match.seeResults': 'Zobacz propozycje',
    'match.clear': 'Wyczyść odpowiedzi',
    'match.howTitle': 'Jak działa Match?',
    'match.howDesc': 'Porównujemy Twoje odpowiedzi z potrzebami zwierząt. Wynik nie jest gwarancją udanej adopcji.',
    'match.progress': 'Uzupełniono {n} z 5 pytań',
    'match.missingError': 'Odpowiedz na wszystkie pytania. Brakuje: ',

    'app.backProfile': 'Profil zwierzaka',
    'app.steps': '1. Dane kontaktowe<br>2. Warunki opieki<br>3. Sprawdzenie danych',
    'app.title': 'Formularz zgłoszeniowy do adopcji',
    'app.subtitle': 'Wypełnij dane potrzebne do rozmowy z pracownikiem.',
    'app.prefillNotice': 'Odpowiedzi z Match zostały przeniesione. Możesz je zmienić.',
    'app.contactSection': 'Dane kontaktowe',
    'app.name': 'Imię i nazwisko',
    'app.phone': 'Telefon',
    'app.email': 'E-mail',
    'app.careSection': 'Warunki mieszkaniowe i opieka',
    'app.city': 'Miasto',
    'app.alone': 'Ile godzin zwierzę będzie samo?',
    'app.alone.0': 'Do 4 h',
    'app.alone.1': '4 do 8 h',
    'app.alone.2': 'Ponad 8 h',
    'app.household': 'Domownicy',
    'app.why': 'Dlaczego chcesz adoptować',
    'app.consent': 'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu rozpatrzenia zgłoszenia adopcyjnego.',
    'app.submit': 'Sprawdź zgłoszenie',
    'app.reviewTitle': 'Adopcja — sprawdź dane',
    'app.confirm': 'Potwierdź zgłoszenie',
    'app.edit': 'Popraw dane',
    'app.thanksTitle': 'Dziękujemy!',
    'app.thanksText': 'Twoje zgłoszenie zostało przyjęte. Skontaktujemy się z Tobą w celu ustalenia dalszych kroków.',
    'app.postHelp': 'Potrzebuję pomocy po adopcji',

    'behavior.backHome': 'Strona główna',
    'behavior.title': 'Zgłoszenie konsultacji behawioralnej',
    'behavior.subtitle': 'Zajmie to około 5 minut. Pola oznaczone * są wymagane.',
    'behavior.sec1': '1. Informacje o zwierzaku',
    'behavior.species': 'Rodzaj zwierzęcia *',
    'behavior.pet': 'Imię zwierzaka *',
    'behavior.age': 'Wiek *',
    'behavior.breed': 'Rasa lub typ',
    'behavior.sec2': '2. Opis problemu',
    'behavior.reason': 'Rodzaj problemu *',
    'behavior.duration': 'Od kiedy trwa problem? *',
    'behavior.notes': 'Opisz sytuację *',
    'behavior.notesPlaceholder': 'Co robi zwierzę, kiedy i jak często?',
    'behavior.notesCount': 'Wpisano {n} / minimum 50 znaków',
    'behavior.notesInvalid': 'Podaj co najmniej 50 znaków.',
    'behavior.health': 'Zwierzę ma również objawy zdrowotne',
    'behavior.urgent': 'Sytuacja pilna (np. duszności, drgawki, poważny uraz)',
    'behavior.urgentAlert': 'PILNE — skontaktuj się natychmiast z weterynarzem. Nie czekaj na wizytę.',
    'behavior.sec3': '3. Dane kontaktowe i termin',
    'behavior.date': 'Preferowana data',
    'behavior.hour': 'Godzina',
    'behavior.consent': 'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu umówienia konsultacji behawioralnej. *',
    'behavior.submit': 'Wyślij zgłoszenie',
    'behavior.howTitle': 'Jak to działa?',
    'behavior.howSteps': '1. Opisujesz problem.<br>2. Pracownik ocenia, jakiej pomocy potrzeba.<br>3. Ustalasz dalsze kroki.',
    'behavior.urgentBoxTitle': 'Sytuacja pilna?',
    'behavior.urgentBoxText': 'Nie czekaj na konsultację behawioralną. Skontaktuj się z weterynarzem dyżurnym.',
    'behavior.illustration': 'Opiekun ze zwierzakiem',
    'behavior.out.vetTitle': 'Zalecamy konsultację weterynaryjną',
    'behavior.out.vetText': 'Objawy zdrowotne wymagają oceny weterynarza. Formularz nie stawia diagnozy.',
    'behavior.out.backForm': 'Wróć do formularza',
    'behavior.out.assessTitle': 'Potrzebna dodatkowa ocena',
    'behavior.out.assessText': 'Pracownik powinien ustalić, jaka pomoc jest potrzebna.',
    'behavior.out.sendAssess': 'Wyślij zgłoszenie do oceny',
    'behavior.out.assessDoneTitle': 'Dziękujemy',
    'behavior.out.assessDoneText': 'Zgłoszenie zostało przekazane do oceny.',
    'behavior.out.fixDesc': 'Popraw opis',
    'behavior.out.noSlotTitle': 'Brak wolnych terminów',
    'behavior.out.noSlotText': 'Brak wolnych terminów w wybranym czasie. Wybierz inny termin.',
    'behavior.out.otherSlots': 'Zobacz inne terminy',
    'behavior.out.waitlist': 'Lista oczekujących',
    'behavior.out.waitlistText': 'Twoje zgłoszenie zostało dodane do listy oczekujących.',
    'behavior.out.okTitle': 'Wizyta u behawiorysty — podsumowanie',
    'behavior.out.okDate': 'Preferowany termin: {date} o {hour}.',
    'behavior.out.okNoDate': 'Termin do ustalenia z pracownikiem.',
    'behavior.out.changeDate': 'Zmień termin',
    'behavior.out.cancelReq': 'Odwołaj zgłoszenie',
    'behavior.out.cancelledTitle': 'Zgłoszenie odwołane',
    'behavior.out.cancelledText': 'Twoje zgłoszenie zostało anulowane.',

    'donate.title': 'Wesprzyj nasze zwierzaki',
    'donate.subtitle': 'Każda kwota ma znaczenie. Wybierz cel, rodzaj wpłaty i kwotę.',
    'donate.goal': 'Cel darowizny',
    'donate.goal.general': 'Ogólne utrzymanie',
    'donate.goal.general.desc': 'Karma, opieka, schronienie',
    'donate.goal.animal': 'Leczenie konkretnego zwierzaka',
    'donate.goal.animal.desc': 'Zbiórka na zabieg lub terapię',
    'donate.pickPet': 'Wybierz zwierzaka:',
    'donate.frequency': 'Rodzaj wpłaty',
    'donate.once': 'Jednorazowa',
    'donate.once.desc': 'Wpłacam raz',
    'donate.monthly': 'Comiesięczna',
    'donate.monthly.desc': 'Regularne wsparcie',
    'donate.monthlyNote': '<strong>Zlecenie stałe:</strong> Surowe dane do przelewu oraz statyczny kod QR nie pozwalają automatycznie ustawić płatności cyklicznej. Aby wpłata powtarzała się co miesiąc, podczas wpisywania danych lub po zeskanowaniu kodu zaznacz ręcznie w aplikacji bankowej opcję „Zlecenie stałe”.',
    'donate.amount': 'Kwota',
    'donate.custom': 'Inna kwota',
    'donate.custom.label': 'Wpisz własną kwotę (zł)',
    'donate.custom.placeholder': 'np. 75',
    'donate.tab.transfer': 'Przelew tradycyjny',
    'donate.tab.qr': 'Kod QR',
    'donate.tab.tax': '1,5% podatku',
    'donate.yourDonation': 'Twoja darowizna:',
    'donate.enterAmount': 'wpisz kwotę',
    'donate.perMonth': '/ mies.',
    'donate.recipient': 'Odbiorca',
    'donate.iban': 'Numer konta',
    'donate.transferTitle': 'Tytuł przelewu',
    'donate.title.general': 'Darowizna na utrzymanie zwierząt',
    'donate.title.animal': 'Darowizna na leczenie:',
    'donate.title.monthlySuffix': '(comiesięczna)',
    'donate.copy': 'Kopiuj',
    'donate.copied': 'Skopiowano!',
    'donate.qr.title': 'Zeskanuj i zapłać',
    'donate.qr.desc': 'Otwórz aplikację bankową, wybierz „Płać kodem QR” i zeskanuj kod. Kwota i tytuł wypełnią się same.',
    'donate.qr.note': 'Kod jest generowany dla wybranej kwoty i celu.',
    'donate.tax.desc': 'Przekaż część swojego podatku dochodowego. Nic nie dopłacasz, to nie zmienia kwoty podatku.',
    'donate.tax.org': 'Organizacja',
    'donate.tax.krs': 'Numer KRS',
    'donate.tax.goal': 'Cel szczegółowy (opcjonalnie)',
    'donate.tax.goal.general': 'Utrzymanie zwierząt',
    'donate.tax.goal.animal': 'Leczenie:',
    'donate.tax.step1': '<strong>Wpisz KRS</strong> w rocznym zeznaniu podatkowym (PIT) w rubryce o 1,5% dla OPP.',
    'donate.tax.step2': '<strong>Wpisz kwotę</strong> wyliczoną w zeznaniu i dodaj cel szczegółowy.',

    'contact.title': 'Kontakt',
    'contact.phone': 'Telefon',
    'contact.email': 'E-mail',
    'contact.address': 'Adres',
    'contact.hours.title': 'Godziny otwarcia',
    'contact.hours.daily': 'Codziennie (pn–nd, święta)',
    'contact.hours.emergency': 'Telefon alarmowy',
    'contact.hours.247': 'całą dobę',
    'contact.behaviorBtn': 'Zapisać się na konsultację behawioralną',
    'contact.form.title': 'Napisz do nas',
    'contact.form.topic': 'Temat',
    'contact.topic.adoption': 'Adopcja',
    'contact.topic.care': 'Opieka',
    'contact.topic.volunteer': 'Wolontariat',
    'contact.topic.other': 'Inne',
    'contact.form.name': 'Imię i nazwisko',
    'contact.form.email': 'E-mail',
    'contact.form.message': 'Twoja wiadomość',
    'contact.form.send': 'Wyślij wiadomość',
    'contact.form.sentTitle': 'Wiadomość wysłana!',
    'contact.form.sentText': 'Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.',
    'contact.form.sendAnother': 'Wyślij kolejną wiadomość',
    'contact.map.open': 'Otwórz większą mapę'
  },
  en: {
    'emergency.label': 'Animal in danger? Call immediately:',
    'emergency.hours': 'open 24/7',
    'nav.adopt': 'Pets for adoption',
    'nav.match': 'Who matches You?',
    'nav.care': 'Caring for Your pet',
    'nav.volunteer': 'Join us',
    'nav.donate': 'Support us',
    'nav.contact': 'Contact',
    'nav.report': 'Report a found animal',

    'home.hero.title': 'Find your new best friend',
    'home.hero.subtitle': 'Answer a few questions and we will help you find your ideal match.',
    'home.hero.browse': 'Browse pets',
    'home.hero.quiz': 'Start the Match quiz',
    'home.hero.alt.0': 'Staff and volunteers with shelter pets at PawMatch',
    'home.hero.alt.1': 'Dogs playing together on a green grassy yard at the shelter',
    'home.hero.alt.2': 'A young girl playing with kittens in the shelter cat room',
    'home.hero.alt.3': 'Feeding time for dogs in the shelter yard',
    'home.hero.alt.4': 'Caretakers sitting on a bench with dogs and a cat at the shelter',
    'home.hero.eyebrow': 'SHELTER • ADOPTIONS • PET CARE CENTRE • KRAKÓW',
    'home.featured.title': 'Waiting for a loving home',
    'home.featured.all': 'View all',
    'home.quick.title': 'Quick actions',
    'home.quick.behavior.title': 'Book a behavioral consultation',
    'home.quick.behavior.desc': 'Help with behavioral challenges',
    'home.quick.volunteer.title': 'Join our volunteers',
    'home.quick.volunteer.desc': 'Walks, care, transport',
    'home.quick.donate.title': 'Make a donation',
    'home.quick.donate.desc': 'Food, treatment, shelter',
    'home.quick.shelters.title': 'Other shelters',
    'home.quick.shelters.desc': 'Find help nearby',
    'common.more': 'More',
    'common.backHome': 'Back to home page',
    'common.cancel': 'Cancel',

    'catalog.title': 'Pets for adoption',
    'catalog.filters': 'Filters',
    'catalog.search': 'Search',
    'catalog.search.placeholder': 'Pet name',
    'catalog.species': 'Species',
    'catalog.breed': 'Breed',
    'catalog.ageGroup': 'Age',
    'catalog.gender': 'Gender',
    'catalog.size': 'Size',
    'catalog.activity': 'Activity',
    'catalog.reset': 'Clear filters',
    'catalog.found': 'Found:',
    'catalog.empty': 'No results. Try changing the filters.',
    'catalog.missing': 'Pet not found',
    'catalog.back': 'Back to catalog',

    'animal.backMatch': 'Match results',
    'animal.scene.0': 'Portrait',
    'animal.scene.1': 'Playtime',
    'animal.scene.2': 'Nap',
    'animal.scene.3': 'Everyday',
    'animal.stayPrefix': 'in shelter for:',
    'animal.breedPrefix': 'Breed:',
    'animal.trait.0': 'Energy',
    'animal.trait.1': 'With children',
    'animal.trait.2': 'Other animals',
    'animal.trait.3': 'Health',
    'animal.applyBtn': 'Fill out adoption form',
    'animal.meetBtn': 'Schedule a visit',

    'match.title': 'Match a pet to your lifestyle',
    'match.subtitle': 'Answer a few questions to discover compatible pets.',
    'match.results.title': 'Recommended matches for you',
    'match.results.subtitle': 'Results are indicative only.',
    'match.yourAnswers': 'Your answers',
    'match.editAnswers': 'Edit answers',
    'match.restart': 'Start over',
    'match.allSpecies': 'All',
    'match.lowWarning': 'No high matches (70%). Closest options are shown below. Edit your answers or <a href="adopt.html">browse the catalog</a>.',
    'match.uncertain': 'Uncertain match — missing data.',
    'match.score': 'Match:',
    'match.seeResults': 'See matches',
    'match.clear': 'Clear answers',
    'match.howTitle': 'How does Match work?',
    'match.howDesc': 'We compare your answers with each pet’s needs. The score is not a guarantee of a successful adoption.',
    'match.progress': 'Answered {n} of 5 questions',
    'match.missingError': 'Please answer all questions. Missing: ',

    'app.backProfile': 'Pet profile',
    'app.steps': '1. Contact details<br>2. Care conditions<br>3. Review & confirm',
    'app.title': 'Adoption application form',
    'app.subtitle': 'Fill in the details needed for a conversation with our staff.',
    'app.prefillNotice': 'Your Match answers have been prefilled. You can still edit them.',
    'app.contactSection': 'Contact details',
    'app.name': 'Full name',
    'app.phone': 'Phone',
    'app.email': 'E-mail',
    'app.careSection': 'Housing and care',
    'app.city': 'City',
    'app.alone': 'How many hours will the pet be alone?',
    'app.alone.0': 'Up to 4 h',
    'app.alone.1': '4 to 8 h',
    'app.alone.2': 'Over 8 h',
    'app.household': 'Household members',
    'app.why': 'Why do you want to adopt',
    'app.consent': 'I consent to the processing of my personal data to review my adoption application.',
    'app.submit': 'Review application',
    'app.reviewTitle': 'Adoption — review details',
    'app.confirm': 'Confirm application',
    'app.edit': 'Edit details',
    'app.thanksTitle': 'Thank you!',
    'app.thanksText': 'Your application has been received. We will contact you to arrange the next steps.',
    'app.postHelp': 'I need post-adoption help',

    'behavior.backHome': 'Home page',
    'behavior.title': 'Behavioral consultation request',
    'behavior.subtitle': 'Takes about 5 minutes. Fields marked with * are required.',
    'behavior.sec1': '1. Pet information',
    'behavior.species': 'Type of animal *',
    'behavior.pet': 'Pet name *',
    'behavior.age': 'Age *',
    'behavior.breed': 'Breed or type',
    'behavior.sec2': '2. Problem description',
    'behavior.reason': 'Type of problem *',
    'behavior.duration': 'How long has it been happening? *',
    'behavior.notes': 'Describe the situation *',
    'behavior.notesPlaceholder': 'What does the pet do, when, and how often?',
    'behavior.notesCount': 'Entered {n} / minimum 50 characters',
    'behavior.notesInvalid': 'Please enter at least 50 characters.',
    'behavior.health': 'The pet also has health symptoms',
    'behavior.urgent': 'Urgent situation (e.g., breathing difficulty, seizures, serious injury)',
    'behavior.urgentAlert': 'URGENT — contact a veterinarian immediately. Do not wait for a consultation.',
    'behavior.sec3': '3. Contact details and appointment',
    'behavior.date': 'Preferred date',
    'behavior.hour': 'Time',
    'behavior.consent': 'I consent to the processing of my personal data to schedule a behavioral consultation. *',
    'behavior.submit': 'Submit request',
    'behavior.howTitle': 'How does it work?',
    'behavior.howSteps': '1. You describe the issue.<br>2. Staff assess what help is needed.<br>3. You arrange the next steps.',
    'behavior.urgentBoxTitle': 'Urgent situation?',
    'behavior.urgentBoxText': 'Do not wait for a behavioral consultation. Contact an emergency vet.',
    'behavior.illustration': 'Caretaker with pet',
    'behavior.out.vetTitle': 'Veterinary consultation recommended',
    'behavior.out.vetText': 'Health symptoms require a vet’s evaluation. This form does not provide a diagnosis.',
    'behavior.out.backForm': 'Back to form',
    'behavior.out.assessTitle': 'Additional assessment needed',
    'behavior.out.assessText': 'Our staff should determine what kind of support is needed.',
    'behavior.out.sendAssess': 'Send for assessment',
    'behavior.out.assessDoneTitle': 'Thank you',
    'behavior.out.assessDoneText': 'Your request has been forwarded for assessment.',
    'behavior.out.fixDesc': 'Edit description',
    'behavior.out.noSlotTitle': 'No available slots',
    'behavior.out.noSlotText': 'No appointments are available at the selected time. Please choose another slot.',
    'behavior.out.otherSlots': 'Choose another time',
    'behavior.out.waitlist': 'Join waiting list',
    'behavior.out.waitlistText': 'Your request has been added to the waiting list.',
    'behavior.out.okTitle': 'Behavioral consultation — summary',
    'behavior.out.okDate': 'Preferred slot: {date} at {hour}.',
    'behavior.out.okNoDate': 'Appointment time to be arranged with staff.',
    'behavior.out.changeDate': 'Change time',
    'behavior.out.cancelReq': 'Cancel request',
    'behavior.out.cancelledTitle': 'Request cancelled',
    'behavior.out.cancelledText': 'Your request has been cancelled.',

    'donate.title': 'Support our animals',
    'donate.subtitle': 'Every amount matters. Choose a goal, payment type, and amount.',
    'donate.goal': 'Donation goal',
    'donate.goal.general': 'General care',
    'donate.goal.general.desc': 'Food, care, shelter',
    'donate.goal.animal': 'Treatment for a specific pet',
    'donate.goal.animal.desc': 'Fundraiser for surgery or therapy',
    'donate.pickPet': 'Choose a pet:',
    'donate.frequency': 'Payment type',
    'donate.once': 'One-time',
    'donate.once.desc': 'Single donation',
    'donate.monthly': 'Monthly',
    'donate.monthly.desc': 'Regular support',
    'donate.monthlyNote': '<strong>Standing order:</strong> Raw transfer details and a static QR code cannot set up recurring payments automatically. To donate every month, manually select the “Standing order” (recurring transfer) option in your banking app when entering the details or scanning the code.',
    'donate.amount': 'Amount',
    'donate.custom': 'Other amount',
    'donate.custom.label': 'Enter custom amount (PLN)',
    'donate.custom.placeholder': 'e.g. 75',
    'donate.tab.transfer': 'Bank transfer',
    'donate.tab.qr': 'QR Code',
    'donate.tab.tax': '1.5% tax',
    'donate.yourDonation': 'Your donation:',
    'donate.enterAmount': 'enter amount',
    'donate.perMonth': '/ mo.',
    'donate.recipient': 'Recipient',
    'donate.iban': 'Account number',
    'donate.transferTitle': 'Transfer title',
    'donate.title.general': 'Donation for animal care',
    'donate.title.animal': 'Donation for treatment:',
    'donate.title.monthlySuffix': '(monthly)',
    'donate.copy': 'Copy',
    'donate.copied': 'Copied!',
    'donate.qr.title': 'Scan and pay',
    'donate.qr.desc': 'Open your banking app, choose "Pay by QR code", and scan the code. Amount and title will fill in automatically.',
    'donate.qr.note': 'The code is generated for the selected amount and goal.',
    'donate.tax.desc': 'Donate part of your income tax. You pay nothing extra — it does not change your tax amount.',
    'donate.tax.org': 'Organization',
    'donate.tax.krs': 'KRS number',
    'donate.tax.goal': 'Specific purpose (optional)',
    'donate.tax.goal.general': 'Animal care',
    'donate.tax.goal.animal': 'Treatment:',
    'donate.tax.step1': '<strong>Enter the KRS number</strong> in your annual tax return (PIT) in the 1.5% OPP section.',
    'donate.tax.step2': '<strong>Enter the calculated amount</strong> and add the specific purpose.',

    'contact.title': 'Contact',
    'contact.phone': 'Phone',
    'contact.email': 'E-mail',
    'contact.address': 'Address',
    'contact.hours.title': 'Opening hours',
    'contact.hours.daily': 'Daily (Mon–Sun, holidays)',
    'contact.hours.emergency': 'Emergency hotline',
    'contact.hours.247': '24/7',
    'contact.behaviorBtn': 'Book a behavioral consultation',
    'contact.form.title': 'Write to us',
    'contact.form.topic': 'Topic',
    'contact.topic.adoption': 'Adoption',
    'contact.topic.care': 'Care',
    'contact.topic.volunteer': 'Volunteering',
    'contact.topic.other': 'Other',
    'contact.form.name': 'Full name',
    'contact.form.email': 'E-mail',
    'contact.form.message': 'Your message',
    'contact.form.send': 'Send message',
    'contact.form.sentTitle': 'Message sent!',
    'contact.form.sentText': 'Thank you for reaching out. We will get back to you as soon as possible.',
    'contact.form.sendAnother': 'Send another message',
    'contact.map.open': 'Open larger map'
  }
};

// Direct value translations for data.js terms, Match questions & form options
const I18N_VALUES_EN = {
  'Pies': 'Dog', 'Kot': 'Cat', 'Inne': 'Other', 'Królik': 'Rabbit',
  'Młody': 'Junior', 'Dorosły': 'Adult', 'Senior': 'Senior',
  'samiec': 'male', 'samica': 'female', 'Samiec': 'Male', 'Samica': 'Female',
  'Mały': 'Small', 'Średni': 'Medium', 'Duży': 'Large',
  'mały': 'small', 'mała': 'small', 'średni': 'medium', 'średnia': 'medium', 'duży': 'large',
  'Spokojny': 'Calm', 'Umiarkowany': 'Moderate', 'Energiczny': 'Energetic',
  'Mieszaniec': 'Mixed breed', 'Europejski': 'European Shorthair', 'Jamnik': 'Dachshund',
  'Królik miniaturowy': 'Miniature rabbit', 'Brytyjski': 'British Shorthair',
  'Zaszczepiony': 'Vaccinated', 'Zaszczepiona': 'Vaccinated',
  'Wykastrowany': 'Neutered', 'Wysterylizowana': 'Spayed',
  'Zaczipowany': 'Microchipped', 'Zaczipowana': 'Microchipped',
  'Wysoka': 'High', 'Niska': 'Low', 'Umiarkowana': 'Moderate',
  'Przyjazny': 'Friendly', 'Przyjazna': 'Friendly', 'Ostrożny': 'Cautious', 'Ostrożna': 'Cautious',
  'Z psami': 'With dogs', 'Z kotami': 'With cats', 'Wybiórczo': 'Selective',
  'Bardzo dobre': 'Very good', 'Dobre': 'Good', 'Pod kontrolą': 'Monitored',
  'Dzieci': 'Children', 'Psy': 'Dogs', 'Koty': 'Cats', 'Tak': 'Yes',
  'Agresja': 'Aggression', 'Lęk': 'Anxiety', 'Niszczenie': 'Destructive behavior',
  'Załatwianie się': 'House soiling', 'Adaptacja po adopcji': 'Post-adoption adjustment',
  'Rozważam zwrot zwierzęcia': 'Considering returning the pet', 'Nie wiem': 'Not sure',
  'Od kilku dni': 'A few days', 'Od kilku tygodni': 'A few weeks', 'Od kilku miesięcy': 'A few months',
  'Jakie masz warunki mieszkaniowe?': 'What are your housing conditions?',
  'Mieszkanie': 'Apartment', 'Dom bez ogrodu': 'House without a garden', 'Dom z ogrodem': 'House with a garden',
  'Ile czasu dziennie możesz poświęcić na opiekę?': 'How much time per day can you dedicate to care?',
  'Do 1 godziny': 'Up to 1 hour', '1–3 godziny': '1–3 hours', 'Ponad 3 godziny': 'Over 3 hours',
  'Jaki jest Twój poziom aktywności?': 'What is your activity level?',
  'Niski': 'Low', 'Wysoki': 'High',
  'Jakie masz doświadczenie ze zwierzętami?': 'What is your experience with pets?',
  'Brak': 'None', 'Podstawowe': 'Basic', 'Duże': 'Extensive',
  'Jaki masz miesięczny budżet na opiekę?': 'What is your monthly care budget?',
  'Do 200 zł': 'Up to 200 PLN', '200–500 zł': '200–500 PLN', 'Ponad 500 zł': 'Over 500 PLN',
  '1 miesiąca': '1 month', '2 miesięcy': '2 months', '3 miesięcy': '3 months',
  '4 miesięcy': '4 months', '5 miesięcy': '5 months', '6 miesięcy': '6 months', '8 miesięcy': '8 months',
  '6 mies.': '6 mos.', '1 rok': '1 year', '2 lata': '2 years', '3 lata': '3 years',
  '4 lata': '4 years', '5 lat': '5 years', '7 lat': '7 years', '8 lat': '8 years'
};

const I18N_ANIMALS_EN = {
  burek: {
    shortMeta: 'Dog, 3 years, energetic',
    description: 'Loves long walks and playing fetch.',
    profileDesc: 'Burek is a joyful mixed-breed dog who loves walks and playing with a ball. He learns quickly and is looking for an active home.'
  },
  mruczka: {
    shortMeta: 'Cat, 2 years, gentle',
    description: 'Gentle, loves napping on laps.',
    profileDesc: 'A gentle cat who loves resting on laps and is looking for a calm, cozy home.'
  },
  fafik: {
    shortMeta: 'Dog, 8 years, calm',
    description: 'Calm senior, ideal for a house with a garden.',
    profileDesc: 'A calm senior dog who needs rest and gentle, relaxed walks.'
  },
  luna: {
    shortMeta: 'Dog, 1 year, curious',
    description: 'Curious and learns commands quickly.',
    profileDesc: 'Curious and energetic, eager to learn new commands and tricks.'
  },
  tygrys: {
    shortMeta: 'Cat, 4 years, independent',
    description: 'Independent hunter, gets along with kids.',
    profileDesc: 'An independent cat who enjoys playtime and gets along well with children.'
  },
  kropka: {
    shortMeta: 'Dog, 5 years, cuddly',
    description: 'Cuddly, great for apartment living.',
    profileDesc: 'Cuddly and calm, adapts very well to life in an apartment.'
  },
  puszek: {
    shortMeta: 'Cat, 6 mos., full of energy',
    description: 'Energetic kitten looking for a companion.',
    profileDesc: 'A young kitten full of energy who needs playtime and company.'
  },
  reksio: {
    shortMeta: 'Dog, 2 years, active',
    description: 'Active, a great running companion.',
    profileDesc: 'An active dog, a wonderful partner for jogging and long walks.'
  },
  tofik: {
    shortMeta: 'Rabbit, 2 years',
    description: 'Needs space to move and daily care.',
    profileDesc: 'A rabbit who needs room to explore and calm daily care.'
  },
  mila: {
    shortMeta: 'Cat, 7 years',
    description: 'Loves peace and quiet company.',
    profileDesc: 'A calm senior cat who appreciates peace and gentle companionship.'
  }
};

function getLang() {
  return localStorage.getItem('pawmatch.lang') || 'pl';
}

function t(key) {
  const lang = getLang();
  return I18N[lang]?.[key] ?? I18N.pl[key] ?? key;
}

function tVal(value) {
  if (getLang() !== 'en') return value;
  return I18N_VALUES_EN[value] ?? value;
}

function tAnimal(animal, field) {
  if (getLang() === 'en' && I18N_ANIMALS_EN[animal.id]?.[field]) {
    return I18N_ANIMALS_EN[animal.id][field];
  }
  return field === 'profileDesc' ? animal.profile.description : animal[field];
}

function applyTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;

  const map = [
    ['.emergency-bar__label', 'emergency.label'],
    ['.emergency-bar__hours', 'emergency.hours'],
    ['#report-found-btn', 'nav.report'],
    ['.main-nav a[href="adopt.html"]', 'nav.adopt'],
    ['.main-nav a[href="match.html"]', 'nav.match'],
    ['.main-nav a[href="#care"]', 'nav.care'],
    ['.main-nav a[href="#volunteer"]', 'nav.volunteer'],
    ['.main-nav a[href="donate.html"], .main-nav a[href="#donate"]', 'nav.donate'],
    ['.main-nav a[href="contact.html"], .main-nav a[href="behavior.html"]', 'nav.contact']
  ];
  map.forEach(([selector, key]) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll('.lang-switch__btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('lang-switch__btn--active', active);
    btn.setAttribute('aria-pressed', active);
  });
}

function setLang(lang) {
  localStorage.setItem('pawmatch.lang', lang);
  applyTranslations();
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

function mountLangSwitcher() {
  const headerInner = document.querySelector('.site-header__inner');
  const reportBtn = document.getElementById('report-found-btn');
  if (!headerInner || document.querySelector('.lang-switch')) return;

  const switcher = document.createElement('div');
  switcher.className = 'lang-switch';
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', 'Język / Language');
  switcher.innerHTML = `
    <button type="button" class="lang-switch__btn" data-lang="pl">PL</button>
    <button type="button" class="lang-switch__btn" data-lang="en">EN</button>
  `;
  switcher.addEventListener('click', e => {
    const btn = e.target.closest('[data-lang]');
    if (btn) setLang(btn.dataset.lang);
  });

  if (reportBtn) {
    headerInner.insertBefore(switcher, reportBtn);
  } else {
    headerInner.append(switcher);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  mountLangSwitcher();
  applyTranslations();
});