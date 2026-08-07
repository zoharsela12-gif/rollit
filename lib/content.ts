export type Lang = "he" | "en";

export type ScooterUsage = "primary" | "secondary" | "shared" | "none";

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { cta: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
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
      title: "Rollit — תפסיקו לסחוב. תתחילו להתגלגל.",
      description:
        "אביזר פטנט קטן שהופך כל קורקינט אישי לקל כנוצה — לקפל, לשאת ולשכוח שהוא שם. הצטרפו לרשימת ההמתנה ותהיו הראשונים לדעת.",
    },
    nav: {
      cta: "אני בפנים",
    },
    hero: {
      eyebrow: "Keep On Rolling",
      title: "תפסיקו לסחוב את הקורקינט. תתחילו להתגלגל איתו.",
      subtitle:
        "רוליט הוא אביזר פטנט קטן שמתלבש על רוב הקורקינטים והופך אותם לקלים כנוצה — לקפל, לשאת ולשכוח שהוא שם. גם ברכבת, גם בבית קפה, גם בכניסה לקניון.",
      ctaPrimary: "תעדכנו אותי ראשון/ה",
      ctaSecondary: "איך זה עובד",
    },
    problem: {
      title: "אתם מכירים את זה",
      subtitle:
        "קורקינט פרטי הוא הכי כיף שיש בדרך לאנשהו. אז למה ברגע שיורדים ממנו, הכיף נגמר?",
      points: [
        {
          title: "12–26 ק״ג של כאב ראש",
          text: "גם כשהוא מקופל, קורקינט הוא עדיין חתיכת מתכת שלא נעים להחזיק, לא כל שכן לסחוב ברחוב.",
        },
        {
          title: "אין לו איפה “לשבת”",
          text: "בבית קפה, במסעדה, ברכבת, בקניון — תמיד יוצא לחפש פינה, להתנצל או לבקש רשות.",
        },
        {
          title: "השיתופי? כבר הייתם שם",
          text: "יקר בטווח הארוך, לא תמיד זמין, לא תמיד נקי, ואף אחד לא מבטיח לכם שהבלמים בכלל עובדים.",
        },
      ],
    },
    solution: {
      title: "כאן נכנס רוליט",
      subtitle: "אביזר אחד קטן. שינוי ענק בחוויה — מהבית ועד היעד, ובחזרה.",
      points: [
        {
          title: "מתאים כמעט לכל קורקינט",
          text: "לא צריך להחליף קורקינט — רוליט מתלבש על רוב הדגמים בשוק ופשוט עושה את הקסם.",
        },
        {
          title: "נושאים בלי לחשוב פעמיים",
          text: "כף יד אחת, בלי מאמץ, בלי להתפתל — ברחוב, במדרגות, בכל מקום ציבורי.",
        },
        {
          title: "תופס מקום של כלום",
          text: "בבית, במשרד, במסעדה — הקורקינט המקופל פשוט עומד לידכם, ולא תופס מקום.",
        },
        {
          title: "עיצוב שמדבר אורבני",
          text: "קווים נקיים, אנרגיה צעירה, ואישיות שמתאימה למי שחי בקצב של העיר.",
        },
      ],
    },
    why: {
      title: "למה עכשיו",
      points: [
        {
          title: "כי ירוק זה הכיוון",
          text: "עוד ועוד אנשים עוברים לתחבורה ירוקה — רוליט עוזר לכם לעשות את זה בלי להתפשר על נוחות.",
        },
        {
          title: "כי זה הקורקינט שלכם, לא של כולם",
          text: "כשנוסעים על הקורקינט האישי שלכם, אתם יודעים בדיוק מה מצבו — בטוח ונקי יותר מכל שיתופי.",
        },
        {
          title: "כי בסוף זה גם חוסך לכם כסף",
          text: "קורקינט אישי, לאורך זמן, פשוט יוצא הרבה יותר משתלם מנסיעות חוזרות בשיתופי.",
        },
      ],
    },
    patents: {
      title: "מוגן ברמה גלובלית",
      subtitle: "כי רעיון טוב שומרים עליו — בישראל ובעולם",
      countries: ["ישראל", "ארה״ב", "בריטניה", "גרמניה", "סין"],
    },
    form: {
      title: "רוצים להיות בפנים מהיום הראשון?",
      subtitle:
        "השאירו פרטים ותהיו הראשונים לדעת מתי רוליט יוצא לדרך — כולל גישה מוקדמת והטבת השקה בלעדית.",
      name: "שם מלא",
      email: "אימייל",
      age: "גיל",
      city: "עיר מגורים",
      scooterUsageLabel: "ספרו לנו — איך אתם מתנהלים עם קורקינט היום?",
      scooterUsageOptions: [
        { value: "primary", label: "אמצעי התניידות עיקרי שלי" },
        { value: "secondary", label: "אמצעי התניידות משני" },
        { value: "shared", label: "משתמש/ת בקורקינטים שיתופיים" },
        { value: "none", label: "לא משתמש/ת בקורקינט כיום" },
      ],
      submit: "כן, תעדכנו אותי!",
      submitting: "שולח...",
      success: "אתם בפנים! נדבר בקרוב 🎉",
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
      title: "Rollit — Stop carrying. Start rolling.",
      description:
        "A tiny patented add-on that makes your personal scooter featherlight — fold it, carry it, forget it's there. Join the waitlist and be first to know.",
    },
    nav: {
      cta: "I'm in",
    },
    hero: {
      eyebrow: "Keep On Rolling",
      title: "Stop carrying your scooter. Start rolling with it.",
      subtitle:
        "Rollit is a tiny patented add-on that fits most scooters and makes them featherlight — fold it, carry it, forget it's there. On the train, at a café, walking into the mall.",
      ctaPrimary: "Update me first",
      ctaSecondary: "See how it works",
    },
    problem: {
      title: "You know this feeling",
      subtitle:
        "Riding your own scooter is the best part of the trip. So why does the fun stop the second you step off?",
      points: [
        {
          title: "12–26kg of headache",
          text: "Even folded, it's still an awkward hunk of metal nobody wants to hold, let alone carry down the street.",
        },
        {
          title: "It has nowhere to “sit”",
          text: "Cafés, restaurants, trains, malls — you're always hunting for a corner, apologizing, or asking permission.",
        },
        {
          title: "Been there, done shared",
          text: "Pricier long-term, not always around, not always clean, and nobody's guaranteeing those brakes actually work.",
        },
      ],
    },
    solution: {
      title: "Enter Rollit",
      subtitle: "One small add-on. A completely different experience — door to door.",
      points: [
        {
          title: "Fits almost any scooter",
          text: "No need to switch scooters — Rollit clips onto most models already on the market and just works.",
        },
        {
          title: "Carry it without thinking twice",
          text: "One hand, zero effort, no wrestling with it — on the street, on stairs, anywhere people are around.",
        },
        {
          title: "Takes up basically no space",
          text: "At home, at the office, at a restaurant — your folded scooter just sits there, out of everyone's way.",
        },
        {
          title: "Design that gets the city",
          text: "Clean lines, young energy, a look that fits how you actually live.",
        },
      ],
    },
    why: {
      title: "Why now",
      points: [
        {
          title: "Because green is the direction",
          text: "More people are switching to green mobility every day — Rollit lets you do it without giving up comfort.",
        },
        {
          title: "Because it's your scooter, not everyone's",
          text: "Riding your own scooter means knowing exactly what you're riding — safer and cleaner than any shared ride.",
        },
        {
          title: "Because it saves you money too",
          text: "Over time, owning your scooter is simply a better deal than repeated shared-scooter rides.",
        },
      ],
    },
    patents: {
      title: "Protected worldwide",
      subtitle: "Because a good idea is worth protecting — in Israel and beyond",
      countries: ["Israel", "USA", "UK", "Germany", "China"],
    },
    form: {
      title: "Want in from day one?",
      subtitle:
        "Leave your details and be the first to know when Rollit launches — including early access and an exclusive launch offer.",
      name: "Full name",
      email: "Email",
      age: "Age",
      city: "City",
      scooterUsageLabel: "Tell us — how do you get around with a scooter today?",
      scooterUsageOptions: [
        { value: "primary", label: "My main mode of transportation" },
        { value: "secondary", label: "A secondary mode of transportation" },
        { value: "shared", label: "I use shared/public scooters" },
        { value: "none", label: "I don't use a scooter today" },
      ],
      submit: "Yes, keep me posted!",
      submitting: "Submitting...",
      success: "You're in! Talk soon 🎉",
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
