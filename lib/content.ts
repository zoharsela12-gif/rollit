export type Lang = "he" | "en";

export type ScooterUsage = "primary" | "secondary" | "shared" | "none";

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { how: string; why: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badge: string;
  };
  problem: {
    title: string;
    subtitle: string;
    points: { title: string; text: string }[];
  };
  solution: {
    title: string;
    subtitle: string;
    points: { title: string; text: string }[];
  };
  why: { title: string; points: { title: string; text: string }[] };
  patents: { title: string; subtitle: string; countries: string[] };
  form: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    age: string;
    city: string;
    scooterUsageLabel: string;
    scooterUsageOptions: { value: ScooterUsage; label: string }[];
    submit: string;
    submitting: string;
    success: string;
    error: string;
    privacy: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    agePlaceholder: string;
    cityPlaceholder: string;
  };
  footer: { tagline: string; rights: string; contact: string };
};

export const content: Record<Lang, Dictionary> = {
  he: {
    meta: {
      title: "Rollit — ההתגלגלות המושלמת | Keep on Rolling",
      description:
        "Rollit הופך את חוויית הקורקינט האישי לחוויה מושלמת — נשיאה ואחסון קלים בכל מקום. הצטרפו לרשימת ההמתנה.",
    },
    nav: {
      how: "איך זה עובד",
      why: "למה רוליט",
      cta: "הצטרפו לרשימה",
    },
    hero: {
      eyebrow: "Keep On Rolling",
      title: "עד עכשיו הנסיעה בקורקינט הייתה קלה. מעכשיו — גם הנשיאה והאחסון.",
      subtitle:
        "Rollit הוא אביזר פטנט שמתלבש על רוב סוגי הקורקינטים ההופך אותם לקלים לנשיאה ולאחסון — בבית, ברכבת, בקניון ובכל מקום ציבורי.",
      ctaPrimary: "הצטרפו לרשימת ההמתנה",
      ctaSecondary: "איך זה עובד",
      badge: "רשום בפטנט עולמי",
    },
    problem: {
      title: "הבעיה שכולנו מכירים",
      subtitle:
        "קורקינט פרטי הוא הכי נוח לנסיעה — אבל ברגע שהנסיעה נגמרת, מתחילה הבעיה.",
      points: [
        {
          title: "כבד ומסורבל",
          text: "קורקינט שוקל בין 12–26 ק״ג, וגם כשהוא מקופל הוא לא נוח לאחיזה או לנשיאה.",
        },
        {
          title: "לא תמיד יש איפה להניח אותו",
          text: "בבית קפה, במסעדה, ברכבת ובקניון — תמיד צריך לחפש פינה, לשמור עליו או לבקש רשות.",
        },
        {
          title: "קורקינט שיתופי הוא לא הפתרון",
          text: "עולה יקר בשימוש ממושך, לא תמיד זמין, פחות היגייני ואין ערבות לבטיחות הכלי.",
        },
      ],
    },
    solution: {
      title: "מה Rollit נותן לכם",
      subtitle:
        "אביזר קטן שהופך את הקורקינט האישי שלכם לפתרון הניידות המושלם — מהבית ועד היעד, ובחזרה.",
      points: [
        {
          title: "מתלבש על רוב הקורקינטים",
          text: "פתרון אוניברסלי שמתאים לרוב הדגמים הקיימים בשוק, בלי לוותר על הקורקינט שאתם כבר אוהבים.",
        },
        {
          title: "נשיאה קלה ונוחה",
          text: "השטח הנדרש לאחיזה ולאחסון מינימלי — קל להסתובב איתו בכל מקום ציבורי.",
        },
        {
          title: "אחסון חכם בכל מקום",
          text: "בבית, במשרד או במסעדה — הקורקינט המקופל עומד לידכם בלי לתפוס מקום.",
        },
        {
          title: "עיצוב אורבני וצעיר",
          text: "שפה עיצובית נקייה, ידידותית לסביבה ולמשתמש — בהשראת חיי העיר.",
        },
      ],
    },
    why: {
      title: "למה עכשיו",
      points: [
        {
          title: "תחבורה ירוקה",
          text: "עידוד השימוש בתחבורה ירוקה והפחתת זיהום הסביבה — מגמה שרק מתחזקת בישראל ובעולם.",
        },
        {
          title: "בטיחות ואיכות אישית",
          text: "נסיעה בקורקינט האישי מאפשרת לדעת את מצב הכלי — בטיחותית וסטרילית יותר משיתופי.",
        },
        {
          title: "חיסכון לאורך זמן",
          text: "קורקינט אישי חוסך בהוצאות היום־יומיות לעומת שימוש ממושך בקורקינט שיתופי.",
        },
      ],
    },
    patents: {
      title: "רשום בפטנט",
      subtitle: "הגנה על הקניין הרוחני במדינות מפתח בעולם",
      countries: ["ישראל", "ארה״ב", "בריטניה", "גרמניה", "סין"],
    },
    form: {
      title: "היו הראשונים לדעת",
      subtitle:
        "השאירו פרטים ונעדכן אתכם ברגע שרוליט יוצא לדרך — כולל גישה מוקדמת והטבת השקה.",
      name: "שם מלא",
      email: "אימייל",
      age: "גיל",
      city: "עיר מגורים",
      scooterUsageLabel: "איך אתם משתמשים בקורקינט היום?",
      scooterUsageOptions: [
        { value: "primary", label: "אמצעי התניידות עיקרי" },
        { value: "secondary", label: "אמצעי התניידות משני" },
        { value: "shared", label: "משתמש/ת בקורקינטים שיתופיים" },
        { value: "none", label: "לא משתמש/ת בקורקינט כיום" },
      ],
      submit: "הצטרפו לרשימת ההמתנה",
      submitting: "שולח...",
      success: "תודה שנרשמתם! נחזור אליכם בקרוב 🎉",
      error: "משהו השתבש. נסו שוב או צרו איתנו קשר ישירות.",
      privacy: "הפרטים שלכם נשמרים באופן מאובטח ולא יועברו לצד שלישי.",
      namePlaceholder: "לדוגמה: דנה כהן",
      emailPlaceholder: "you@example.com",
      agePlaceholder: "לדוגמה: 27",
      cityPlaceholder: "תל אביב",
    },
    footer: {
      tagline: "Keep on Rolling.",
      rights: "כל הזכויות שמורות.",
      contact: "יצירת קשר",
    },
  },
  en: {
    meta: {
      title: "Rollit — The Perfect Scooter Experience | Keep on Rolling",
      description:
        "Rollit turns your personal kick scooter into the perfect ride — effortless to carry and store anywhere. Join the waitlist.",
    },
    nav: {
      how: "How it works",
      why: "Why Rollit",
      cta: "Join the waitlist",
    },
    hero: {
      eyebrow: "Keep On Rolling",
      title: "Riding your scooter was always easy. Now carrying and storing it is too.",
      subtitle:
        "Rollit is a patented accessory that fits most kick scooters and makes them effortless to carry and store — at home, on the train, at the mall, anywhere.",
      ctaPrimary: "Join the waitlist",
      ctaSecondary: "See how it works",
      badge: "Globally patented",
    },
    problem: {
      title: "A problem every rider knows",
      subtitle:
        "A personal scooter is the best way to ride — but the moment the ride ends, the hassle begins.",
      points: [
        {
          title: "Heavy and awkward",
          text: "Scooters weigh 12–26 kg, and even folded they're bulky and uncomfortable to hold.",
        },
        {
          title: "Nowhere good to put it",
          text: "In cafes, restaurants, trains and malls — you're always hunting for a corner or asking permission.",
        },
        {
          title: "Shared scooters aren't the answer",
          text: "Expensive over time, not always available, less hygienic, and no guarantee on safety or quality.",
        },
      ],
    },
    solution: {
      title: "What Rollit gives you",
      subtitle:
        "A small accessory that turns your own scooter into the perfect mobility solution — door to door.",
      points: [
        {
          title: "Fits most scooters",
          text: "A universal solution that works with most models already on the market — keep the scooter you love.",
        },
        {
          title: "Effortless to carry",
          text: "Minimal grip and footprint needed — easy to move through any public space.",
        },
        {
          title: "Smart storage anywhere",
          text: "At home, at the office, or at a restaurant — your folded scooter stays neatly by your side.",
        },
        {
          title: "Urban, youthful design",
          text: "A clean design language, friendly to both the environment and the user — inspired by city life.",
        },
      ],
    },
    why: {
      title: "Why now",
      points: [
        {
          title: "Green transportation",
          text: "A growing global and local push toward green mobility and lower emissions.",
        },
        {
          title: "Safety and quality",
          text: "Riding your own scooter means knowing its condition — safer and more hygienic than sharing.",
        },
        {
          title: "Saves money over time",
          text: "Owning a personal scooter is cheaper day-to-day than repeated shared-scooter rides.",
        },
      ],
    },
    patents: {
      title: "Patent protected",
      subtitle: "IP protection registered across key global markets",
      countries: ["Israel", "USA", "UK", "Germany", "China"],
    },
    form: {
      title: "Be the first to know",
      subtitle:
        "Leave your details and we'll update you the moment Rollit launches — including early access and a launch offer.",
      name: "Full name",
      email: "Email",
      age: "Age",
      city: "City",
      scooterUsageLabel: "How do you use a scooter today?",
      scooterUsageOptions: [
        { value: "primary", label: "Main mode of transportation" },
        { value: "secondary", label: "Secondary mode of transportation" },
        { value: "shared", label: "I use shared/public scooters" },
        { value: "none", label: "I don't use a scooter today" },
      ],
      submit: "Join the waitlist",
      submitting: "Submitting...",
      success: "Thanks for signing up! We'll be in touch soon 🎉",
      error: "Something went wrong. Please try again or contact us directly.",
      privacy: "Your details are stored securely and never shared with third parties.",
      namePlaceholder: "e.g. Dana Cohen",
      emailPlaceholder: "you@example.com",
      agePlaceholder: "e.g. 27",
      cityPlaceholder: "Tel Aviv",
    },
    footer: {
      tagline: "Keep on Rolling.",
      rights: "All rights reserved.",
      contact: "Contact",
    },
  },
};
