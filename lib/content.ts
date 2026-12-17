export type Lang = "he" | "en";

export type ScooterUsage = "primary" | "secondary" | "shared" | "none";

type Item = { title: string; text: string };

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { label: string; links: { href: string; label: string }[]; cta: string };
  hero: {
    title: [string, string];
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    sceneLabel: string;
    steps: string[];
    pause: string;
    play: string;
  };
  mile: { title: string; lede: string; imageAlt: string; points: Item[] };
  pains: { title: string; lede: string; points: Item[] };
  brk: { kicker: string; title: string; lede: string; ask: string; drop: string };
  day: {
    title: string;
    lede: string;
    before: string;
    after: string;
    moments: { time: string; place: string; scene: string; before: string; after: string }[];
    endTitle: string;
    endLede: string;
    cta: string;
    imageAlt: string;
  };
  how: { title: string; steps: (Item & { alt: string })[] };
  why: { title: string; points: Item[] };
  store: {
    title: string;
    lede: string;
    imageAlt: string;
    places: { place: string; text: string }[];
  };
  join: { title: string; lede: string; imageAlt: string };
  form: {
    name: string;
    email: string;
    age: string;
    city: string;
    scooterUsageLabel: string;
    scooterUsagePlaceholder: string;
    scooterUsageOptions: { value: ScooterUsage; label: string }[];
    scooterModel: string;
    scooterModelPlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    duplicate: string;
    error: string;
    privacy: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    agePlaceholder: string;
    cityPlaceholder: string;
  };
  founder: { kicker: string; title: string; paras: string[]; linkedin: string; facebook: string; investors: string; imageAlt: string };
  footer: { tagline: string; follow: string; rights: string; privacy: string; accessibility: string };
};

export const content: Record<Lang, Dictionary> = {
  he: {
    meta: {
      title: "Rollit. מתגלגל גם מקופל.",
      description:
        "Rollit מתחבר לקורקינט שכבר יש לך, כך שהוא מתגלגל איתך מהבית, דרך התחנה ועד השולחן במשרד. הפתרון לקילומטר הראשון והאחרון.",
    },
    nav: {
      label: "ניווט",
      links: [
        { href: "#mile", label: "בלי לסחוב" },
        { href: "#route", label: "הבוקר שלך" },
        { href: "#why", label: "למה Rollit" },
        { href: "#join", label: "הצטרפו לרשימה" },
      ],
      cta: "רשימת המתנה",
    },
    hero: {
      title: ["מתגלגל", "גם מקופל."],
      subtitle:
        "Rollit מתחבר לקורקינט שכבר יש לך, כך שהוא מתגלגל איתך מהבית, דרך התחנה ועד השולחן במשרד. בלי לסחוב ובלי סרבול.",
      ctaPrimary: "להצטרף לרשימת ההמתנה",
      ctaSecondary: "איך זה עובד",
      sceneLabel:
        "אנימציה: נוסעת על קורקינט עם Rollit מהבית לתחנה, מקפלת ומגלגלת אותו לרכבת, יוצאת, פותחת ונוסעת למשרד, שם הקורקינט עומד זקוף ליד השולחן",
      steps: [
        "נוסעים מהבית",
        "מקפלים בתחנה",
        "מגלגלים לרציף",
        "בקרון, לידך",
        "יוצאים ופותחים",
        "נוסעים לעבודה",
        "ליד השולחן",
      ],
      pause: "עצירת האנימציה",
      play: "הפעלת האנימציה",
    },
    mile: {
      title: "הפתרון לקילומטר הראשון והאחרון.",
      lede: "רכבת ואוטובוס מצוינים באמצע הדרך. הבעיה היא להגיע אליהם ומהם. קורקינט פותר את זה, אבל עד היום היה צריך לסחוב אותו לתוך התחבורה הציבורית, ולכן הרבה אנשים פשוט נשארו ברכב. Rollit סוגר את הפער.",
      imageAlt: "קורקינט עם Rollit בשביל ירוק באור שקיעה",
      points: [
        { title: "בלי פקקים ובלי חניה", text: "לא מחפשים חניה ולא עומדים בפקק בכניסה לעיר." },
        { title: "בלי לסחוב בתחנה", text: "בתחנה הקורקינט מתקפל ומתגלגל לצידך, ברציף, בקרון ובאוטובוס." },
        { title: "נסיעה ירוקה מדלת לדלת", text: "רכב אחד פחות על הכביש, ואפס פליטות בקילומטרים שבהם פעם נסעת ברכב." },
      ],
    },
    pains: {
      title: "מכירים את זה?",
      lede: "קורקינט פרטי הוא הכי כיף שיש בדרך לאנשהו. אז למה ברגע שיורדים ממנו, הכיף נגמר?",
      points: [
        { title: "12–26 ק\"ג של כאב ראש", text: "גם כשהוא מקופל, קורקינט הוא עדיין חתיכת מתכת שלא נעים לסחוב ולהרים." },
        { title: "אין לו איפה \"לשבת\"", text: "בבית קפה, במסעדה, ברכבת, בקניון – תמיד צריך לחפש פינה, להתנצל או לבקש רשות." },
        { title: "השיתופי?", text: "יקר בטווח הארוך, לא תמיד זמין, לא תמיד נקי, ואף אחד לא מבטיח לכם שהבלמים בכלל עובדים." },
      ],
    },
    brk: {
      kicker: "על הקורקינט",
      title: "הכי כיף שיש.",
      lede: "רוח בפנים, אפס פקקים, שומרים על הסביבה ועל איכות כלי התחבורה שלך. קורקינט פרטי הוא הדרך הכי טובה לעבור את העיר.",
      ask: "אז למה ברגע שיורדים ממנו הכיף נגמר?",
      drop: "ואז יורדים ממנו.",
    },
    day: {
      title: "אותו בוקר, פשוט קל יותר.",
      lede: "אותה דרך לעבודה ואותו קורקינט. ההבדל הוא מה שקורה בכל הרגעים שבהם לא נוסעים עליו.",
      before: "לפני Rollit",
      after: "עם Rollit",
      moments: [
        { time: "07:40", place: "בבית", scene: "home", before: "הקורקינט שוכב לרוחב המסדרון, ומדלגים מעליו כדי לצאת.", after: "הוא עומד זקוף בפינה, כמו מזוודה. לוקחים ויוצאים." },
        { time: "08:05", place: "בתחנה", scene: "stairs", before: "16 ק\"ג בידיים, מדרגה אחרי מדרגה.", after: "מקפלים, והוא מתגלגל לידך עד הרציף." },
        { time: "08:20", place: "בקרון", scene: "train", before: "מחזיקים אותו כל הנסיעה וחוסמים את המעבר.", after: "הוא עומד לידך ותופס מקום של תיק." },
        { time: "08:50", place: "במשרד", scene: "office", before: "נשאר למטה בחניה, ומקווים שיחכה.", after: "נכנס איתך למעלית ועומד ליד השולחן." },
        { time: "13:00", place: "בצהריים", scene: "cafe", before: "נעול לעמוד ברחוב, ואוכלים בעין אחת עליו.", after: "נכנס איתך לבית הקפה ועומד ליד הכיסא." },
      ],
      endTitle: "אותו בוקר. בלי לסחוב כלום.",
      endLede: "הנסיעה היא החלק הקל. כל השאר הוא Rollit.",
      cta: "להצטרף לרשימת ההמתנה",
      imageAlt: "קורקינט מקופל עם Rollit עומד זקוף על רקע ליים",
    },
    how: {
      title: "מתקינים פעם אחת. מגלגלים תמיד.",
      steps: [
        { title: "מתחבר לקורקינט שלך", text: "אחרי ההתקנה הוא נשאר עליו גם בנסיעה, בלי לפרק ולהרכיב.", alt: "תקריב של מנגנון Rollit המותקן על הקורקינט" },
        { title: "מקפלים כרגיל", text: "הקורקינט נעמד זקוף על הגלגל של Rollit ותופס בערך שטח של מזוודה.", alt: "קורקינט מקופל עם Rollit עומד זקוף ברחוב" },
        { title: "מגלגלים לאן שצריך", text: "רציף, מעלית, משרד, מסעדה. וכשרוצים לנסוע שוב, פותחים וממשיכים.", alt: "נוסע מגלגל קורקינט מקופל עם Rollit בתחנת רכבת" },
      ],
    },
    why: {
      title: "למה Rollit.",
      points: [
        { title: "עיצוב שהוא חלק מהקורקינט", text: "Rollit מתוכנן להשתלב בקורקינט כאילו תמיד היה שם. קו עירוני ונקי, בלי תוספות בולטות ובלי לוותר על הפונקציונליות." },
        { title: "מגלגלים, לא סוחבים", text: "בתחנת הרכבת, בקניון ובמדרגות הקורקינט מתגלגל לצידך. בבית, במשרד ובמסעדה הוא עומד זקוף ותופס מינימום מקום." },
        { title: "הקורקינט שלך נשאר איתך", text: "לא צריך לקשור אותו לעמוד ברחוב ולקוות שיחכה. וכשהקורקינט פרטי, יודעים בדיוק באיזה מצב הבלמים והצמיגים, וכך הנסיעה בטוחה יותר." },
        { title: "חוסך כסף וזמן", text: "קורקינט פרטי זול יותר לאורך זמן מנסיעות יומיות בשיתופי. אין המתנה ואין חיפוש, כי כלי התחבורה שלך תמיד לידך." },
        { title: "ירוק, וגם מסודר", text: "אפס פליטות בדרך לעבודה, ופחות קורקינטים שזרוקים על המדרכה או קשורים לעמודים." },
      ],
    },
    store: {
      title: "הוא נוסע מעט. הוא עומד כל היום.",
      lede: "על הנסיעה כולם חושבים. אבל רוב הזמן קורקינט חונה: בלילה בבית, ביום במשרד, ובין לבין בבית קפה או בקרון. שם Rollit עושה את ההבדל.",
      imageAlt: "קורקינט מקופל עם Rollit עומד זקוף בפינה בבית",
      places: [
        { place: "בבית", text: "מקופל ועומד זקוף בפינה, במקום לשכב לרוחב המסדרון. אין צורך לפנות לו מחסן או מרפסת." },
        { place: "במקום העבודה", text: "נכנס איתך למעלית ועומד ליד השולחן, בלי לחפש לו פינה ובלי להשאיר אותו למטה." },
        { place: "בדרך", text: "רכבת, אוטובוס, קניון ובית קפה: מגלגלים לצידך ולא מרימים, ובקרון הוא תופס מקום של תיק." },
        { place: "ובנסיעה", text: "Rollit נשאר מותקן על הקורקינט, כך שאין מה לפרק, לזכור או לסחוב בנפרד." },
      ],
    },
    join: {
      title: "מתגלגלים ראשונים.",
      lede: "Rollit בדרך לייצור. הצטרפו לרשימת ההמתנה, ונעדכן לפני כולם כשההזמנות ייפתחו, כולל מחיר השקה שמור לרשימה.",
      imageAlt: "קורקינט פתוח עם Rollit, לוגו וסלוגן Keep on roll",
    },
    form: {
      name: "שם",
      email: "אימייל",
      age: "גיל",
      city: "עיר",
      scooterUsageLabel: "איך הקורקינט משתלב אצלך היום?",
      scooterUsagePlaceholder: "בחרו אפשרות",
      scooterUsageOptions: [
        { value: "primary", label: "אמצעי התניידות עיקרי שלי" },
        { value: "secondary", label: "אמצעי התניידות משני" },
        { value: "shared", label: "משתמש/ת בקורקינטים שיתופיים" },
        { value: "none", label: "לא משתמש/ת בקורקינט כיום" },
      ],
      scooterModel: "איזה קורקינט יש לך? (יצרן ודגם, לא חובה)",
      scooterModelPlaceholder: "לדוגמה: Xiaomi Pro 2",
      submit: "להצטרף לרשימה",
      submitting: "שולח...",
      success: "תודה, נרשמת! כשההזמנות ייפתחו, נעדכן אותך לפני כולם.",
      duplicate: "האימייל הזה כבר ברשימה. נעדכן אותך לפני כולם.",
      error: "משהו השתבש. נסו שוב או צרו איתנו קשר ישירות.",
      privacy: "נשתמש בפרטים רק כדי לעדכן אותך על Rollit. אפשר לבקש להסיר אותם בכל עת.",
      namePlaceholder: "לדוגמה: דנה כהן",
      emailPlaceholder: "you@example.com",
      agePlaceholder: "27",
      cityPlaceholder: "תל אביב",
    },
    founder: {
      kicker: "מי אני",
      title: "נעים מאוד, אני זוהר.",
      paras: [
        "אחרי 12 שנים בצבא, רגע לפני השחרור, מצאתי את עצמי על המדרגות של תחנת הרכבת עם קורקינט של 16 ק\"ג בידיים. הנסיעה הייתה הכי קלה שיש. כל מה שבא אחריה היה הכי קשה.",
        "שם נולד Rollit. פיתחתי אותו כדי שהקורקינט שכבר יש לך יתגלגל לצידך גם כשהוא מקופל: ברכבת, במשרד ובבית הקפה. היום הוא מוגן בפטנט בישראל, בארה\"ב, בבריטניה, בגרמניה ובסין.",
        "אני משתפת את כל הדרך, מהשרטוט הראשון ועד הייצור.",
      ],
      linkedin: "הלינקדאין שלי",
      facebook: "Rollit בפייסבוק",
      investors: "משקיעים ושותפים? אשמח לדבר.",
      imageAlt: "זוהר מרכיבה את Rollit על קורקינט",
    },
    footer: {
      tagline: "Rollit. Keep on roll.",
      follow: "עקבו אחרי התהליך בעמוד הפייסבוק של Rollit",
      rights: "© 2026 Rollit",
      privacy: "מדיניות פרטיות",
      accessibility: "הצהרת נגישות",
    },
  },
  en: {
    meta: {
      title: "Rollit. Rolls even when folded.",
      description:
        "Rollit attaches to the scooter you already own, so it rolls with you from home, through the station, all the way to your desk. The first and last mile, solved.",
    },
    nav: {
      label: "Navigation",
      links: [
        { href: "#mile", label: "No carrying" },
        { href: "#route", label: "Your morning" },
        { href: "#why", label: "Why Rollit" },
        { href: "#join", label: "Join the list" },
      ],
      cta: "Waitlist",
    },
    hero: {
      title: ["Rolls", "even folded."],
      subtitle:
        "Rollit attaches to the scooter you already own, so it rolls with you from home, through the station, all the way to your desk. No carrying, no hassle.",
      ctaPrimary: "Join the waitlist",
      ctaSecondary: "How it works",
      sceneLabel:
        "Animation: a rider takes a scooter with Rollit from home to the station, folds it and rolls it onto the train, gets off, unfolds it and rides to the office, where the scooter stands upright by the desk",
      steps: [
        "Ride from home",
        "Fold at the station",
        "Roll to the platform",
        "On the train, beside you",
        "Step out and unfold",
        "Ride to work",
        "By your desk",
      ],
      pause: "Pause animation",
      play: "Play animation",
    },
    mile: {
      title: "The first and last mile, solved.",
      lede: "Trains and buses are great for the middle of the trip. The hard part is getting to them and from them. A scooter solves that, but until now you had to carry it onto public transport, so many people just stayed in the car. Rollit closes the gap.",
      imageAlt: "A scooter with Rollit on a green path at sunset",
      points: [
        { title: "No traffic, no parking", text: "No hunting for parking and no queue at the city entrance." },
        { title: "No carrying at the station", text: "At the station the scooter folds and rolls beside you, on the platform, the train and the bus." },
        { title: "Green, door to door", text: "One less car on the road, and zero emissions on the miles you used to drive." },
      ],
    },
    pains: {
      title: "Sound familiar?",
      lede: "A personal scooter is the most fun way to get somewhere. So why does the fun stop the moment you step off?",
      points: [
        { title: "12–26 kg of headache", text: "Even folded, a scooter is still a chunk of metal that's no fun to carry or lift." },
        { title: "Nowhere for it to \"sit\"", text: "At a café, a restaurant, on the train, at the mall: you always end up hunting for a corner, apologizing or asking permission." },
        { title: "Shared scooters?", text: "Pricey over time, not always available, not always clean, and nobody promises the brakes even work." },
      ],
    },
    brk: {
      kicker: "On the scooter",
      title: "Pure fun.",
      lede: "Wind in your face, zero traffic, kinder to the planet and to the ride you own. A personal scooter is the best way to cross the city.",
      ask: "So why does the fun stop the moment you step off?",
      drop: "Then you step off.",
    },
    day: {
      title: "Same morning, just easier.",
      lede: "Same route to work, same scooter. The difference is everything that happens when you're not riding it.",
      before: "Before Rollit",
      after: "With Rollit",
      moments: [
        { time: "07:40", place: "At home", scene: "home", before: "The scooter lies across the hallway, and you step over it to get out.", after: "It stands upright in the corner, like a suitcase. Grab it and go." },
        { time: "08:05", place: "At the station", scene: "stairs", before: "16 kg in your hands, one stair at a time.", after: "Fold it, and it rolls beside you to the platform." },
        { time: "08:20", place: "On the train", scene: "train", before: "You hold it the whole ride and block the aisle.", after: "It stands beside you and takes the space of a bag." },
        { time: "08:50", place: "At the office", scene: "office", before: "It stays downstairs in the parking lot, and you hope it waits.", after: "It rides the elevator with you and stands by your desk." },
        { time: "13:00", place: "Lunch", scene: "cafe", before: "Locked to a pole outside, and you eat with one eye on it.", after: "It comes into the café with you and stands by your chair." },
      ],
      endTitle: "Same morning. Nothing to carry.",
      endLede: "The ride is the easy part. Everything else is Rollit.",
      cta: "Join the waitlist",
      imageAlt: "A folded scooter with Rollit standing upright on a lime background",
    },
    how: {
      title: "Install once. Roll always.",
      steps: [
        { title: "Attaches to your scooter", text: "Once installed it stays on, even while riding. Nothing to take off or put back.", alt: "Close-up of the Rollit mechanism installed on a scooter" },
        { title: "Fold as usual", text: "The scooter stands upright on the Rollit wheel and takes about as much room as a suitcase.", alt: "A folded scooter with Rollit standing upright on the street" },
        { title: "Roll wherever you go", text: "Platform, elevator, office, restaurant. When you want to ride again, unfold and go.", alt: "A commuter rolling a folded scooter with Rollit in a train station" },
      ],
    },
    why: {
      title: "Why Rollit.",
      points: [
        { title: "Designed as part of the scooter", text: "Rollit is built to blend into the scooter as if it was always there. A clean urban line, no bulky add-ons, no compromise on function." },
        { title: "Roll it, don't carry it", text: "At the train station, in the mall and on stairs the scooter rolls beside you. At home, at work and in a restaurant it stands upright and takes minimal space." },
        { title: "Your scooter stays with you", text: "No locking it on the street and hoping it waits. And because it is yours, you know exactly how the brakes and tires are, so every ride is safer." },
        { title: "Saves money and time", text: "Owning a scooter costs less over time than daily shared rides. No waiting and no searching, your ride is always beside you." },
        { title: "Green, and tidy too", text: "Zero emissions on the way to work, and fewer scooters dumped on sidewalks or chained to poles." },
      ],
    },
    store: {
      title: "It rides a little. It stands all day.",
      lede: "Everyone thinks about the ride. But most of the time a scooter is parked: at home at night, at work during the day, and in between at a café or on the train. That is where Rollit makes the difference.",
      imageAlt: "A folded scooter with Rollit standing upright in a corner at home",
      places: [
        { place: "At home", text: "Folded and standing upright in the corner instead of lying across the hallway. No need to clear a storage room or balcony." },
        { place: "At work", text: "Comes with you into the elevator and stands by your desk. No hunting for a corner, no leaving it downstairs." },
        { place: "On the way", text: "Train, bus, mall and café: roll it beside you instead of lifting it, and on the train it takes the space of a bag." },
        { place: "And riding", text: "Rollit stays installed on the scooter, so there is nothing to detach, remember or carry separately." },
      ],
    },
    join: {
      title: "Be the first to roll.",
      lede: "Rollit is on its way to production. Join the waitlist and we will tell you first when orders open, with a launch price for early sign-ups.",
      imageAlt: "An open scooter with Rollit, the logo and the Keep on roll slogan",
    },
    form: {
      name: "Name",
      email: "Email",
      age: "Age",
      city: "City",
      scooterUsageLabel: "How does a scooter fit into your day today?",
      scooterUsagePlaceholder: "Choose one",
      scooterUsageOptions: [
        { value: "primary", label: "My main way to get around" },
        { value: "secondary", label: "A secondary way to get around" },
        { value: "shared", label: "I use shared scooters" },
        { value: "none", label: "I don't use a scooter today" },
      ],
      scooterModel: "Which scooter do you have? (make and model, optional)",
      scooterModelPlaceholder: "e.g. Xiaomi Pro 2",
      submit: "Join the list",
      submitting: "Sending...",
      success: "Thanks, you're on the list! We'll tell you first when orders open.",
      duplicate: "This email is already on the list. We'll tell you first.",
      error: "Something went wrong. Please try again or contact us directly.",
      privacy: "We only use your details to update you about Rollit. You can ask us to remove them at any time.",
      namePlaceholder: "e.g. Dana Cohen",
      emailPlaceholder: "you@example.com",
      agePlaceholder: "27",
      cityPlaceholder: "Tel Aviv",
    },
    founder: {
      kicker: "About me",
      title: "Hi, I'm Zohar.",
      paras: [
        "After 12 years in the army, just before my release, I found myself on the stairs of a train station holding a 16 kg scooter. The ride was the easy part. Everything after it was the hard part.",
        "That is where Rollit was born. I built it so the scooter you already own rolls beside you even when folded: on the train, at the office, at the café. Today it is patented in Israel, the US, the UK, Germany and China.",
        "I am sharing the whole journey, from the first sketch to production.",
      ],
      linkedin: "My LinkedIn",
      facebook: "Rollit on Facebook",
      investors: "Investors and partners? Let's talk.",
      imageAlt: "Zohar fitting Rollit to a scooter",
    },
    footer: {
      tagline: "Rollit. Keep on roll.",
      follow: "Follow the build on the Rollit Facebook page",
      rights: "© 2026 Rollit",
      privacy: "Privacy policy",
      accessibility: "Accessibility statement",
    },
  },
};
