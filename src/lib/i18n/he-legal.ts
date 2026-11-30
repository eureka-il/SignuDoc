// Hebrew for the legal and consent texts, keyed by the English source text.
// Kept apart from he.ts so that wording which needs a lawyer's review is in
// one place.
//
// !! The Hebrew wording below is a faithful translation of the English
// !! texts. It has NOT been reviewed by counsel. Before this install is used
// !! for business agreements, an Israeli lawyer must approve it, in
// !! particular against the Electronic Signature Law, 5761-2001 (חוק החתימה
// !! האלקטרונית, התשס"א-2001), the Privacy Protection Law, 5741-1981, and
// !! the e-signature and records disclosure that signers agree to. Several
// !! texts were written for US (ESIGN/UETA) and EU (GDPR/eIDAS) law and
// !! describe those laws, not Israeli law. They are translated as they are,
// !! with nothing added or removed.
//
// {placeholders} must be kept as they are.
export const HE_LEGAL: Readonly<Record<string, string>> = {
  // --- What a signer agrees to before signing (electronic-records-disclosure.ts)
  "Using electronic records and signatures":
    "שימוש במסמכים ובחתימות אלקטרוניים",
  "{sender} asks you to receive this document and sign it electronically instead of on paper. If you agree, your electronic signature has the same effect as a handwritten one, and the documents you receive this way count as delivered to you in writing.":
    "{sender} פונה אליכם בבקשה לקבל מסמך זה ולחתום עליו באופן אלקטרוני במקום על גבי נייר. אם תסכימו, לחתימה האלקטרונית שלכם תהיה אותה השפעה כמו לחתימה בכתב יד, והמסמכים שתקבלו בדרך זו ייחשבו כמסמכים שנמסרו לכם בכתב.",
  "You can choose paper instead": "אפשר לבחור בנייר במקום",
  "You do not have to agree. To sign on paper instead, or to ask for a paper copy of any document after signing, contact {contact}. A paper copy is free unless {sender} tells you otherwise before you ask.":
    "אתם לא חייבים להסכים. כדי לחתום על נייר במקום, או כדי לבקש עותק נייר של מסמך כלשהו לאחר החתימה, יש לפנות אל {contact}. עותק נייר ניתן ללא תשלום, אלא אם נמסר לכם אחרת מאת {sender} לפני הבקשה.",
  "Withdrawing your agreement": "ביטול ההסכמה",
  "You can withdraw this agreement at any time before you sign by declining or by telling {contact}. Withdrawing does not undo a signature you already gave.":
    "אפשר לבטל את ההסכמה בכל עת לפני החתימה, באמצעות סירוב לחתום או הודעה אל {contact}. ביטול ההסכמה אינו מבטל חתימה שכבר נתתם.",
  "What you need": "מה צריך",
  "A current web browser and a device that can open and save PDF files. You will receive the signed document by email, so keep your email address up to date with the sender. Download and keep the signed copy: it is your record.":
    "דפדפן אינטרנט עדכני ומכשיר שיכול לפתוח ולשמור קובצי PDF. המסמך החתום יישלח אליכם בדוא״ל, ולכן יש לעדכן את כתובת הדוא״ל שלכם אצל השולח. מומלץ להוריד ולשמור את העותק החתום: זהו התיעוד שלכם.",
  "This agreement covers": "הסכמה זו חלה על",
  "This document and the notices about it that are sent to you through this site.":
    "מסמך זה וההודעות הנוגעות אליו שיישלחו אליכם דרך אתר זה.",
  "{sender} at {address}": "{sender} בכתובת {address}",
  "I have read the disclosure above, I can open and save PDF files on this device, and I agree to use electronic records and signatures for this document.":
    "קראתי את הגילוי לעיל, אני יכול/ה לפתוח ולשמור קובצי PDF במכשיר זה, ואני מסכים/ה להשתמש במסמכים ובחתימות אלקטרוניים עבור מסמך זה.",
  "Keep this to {max} characters or fewer.":
    "יש להסתפק ב-{max} תווים לכל היותר.",
  'Put some words under each heading. A heading is a line that starts with "## ".':
    'יש לכתוב טקסט מתחת לכל כותרת. כותרת היא שורה שמתחילה ב-"## ".',

  // --- The notice an administrator agrees to (consent-disclosure-notice.ts)
  "Before you change what signers agree to":
    "לפני שמשנים את הנוסח שעליו החותמים מסכימים",
  "The standard text tells signers what the U.S. E-SIGN Act requires before a consumer agrees to sign electronically: that they can choose paper instead, how to get a paper copy, how to withdraw and what that means, and what device and software they need. If you remove or change any of this, your signers' electronic signatures and records may not be valid under E-SIGN or other laws where you or your signers are.":
    "הנוסח הרגיל מוסר לחותמים את מה שחוק E-SIGN האמריקאי דורש לפני שצרכן מסכים לחתום באופן אלקטרוני: שאפשר לבחור בנייר במקום, כיצד מקבלים עותק נייר, כיצד מבטלים את ההסכמה ומה המשמעות של כך, ואילו מכשיר ותוכנה נדרשים. אם תסירו או תשנו משהו מזה, ייתכן שהחתימות והרשומות האלקטרוניות של החותמים שלכם לא יהיו תקפות לפי E-SIGN או לפי דינים אחרים החלים עליכם או על החותמים שלכם.",
  "One more thing, from us to you:": "עוד דבר, מאיתנו אליכם:",
  "we're software folks, not lawyers. Nothing in SignuDoc, including the standard text we include for your signers, is legal advice, and we can't promise any wording will hold up between you and the people who sign. Before you rely on this as part of a legal agreement, please run it past your own legal counsel. They know your business and where your signers are.":
    "אנחנו אנשי תוכנה, לא עורכי דין. שום דבר ב-SignuDoc, כולל הנוסח הרגיל שאנו מציעים לחותמים שלכם, אינו ייעוץ משפטי, ואיננו יכולים להבטיח שנוסח כלשהו יעמוד במבחן מול האנשים שחותמים אצלכם. לפני שתסתמכו על כך כחלק מהסכם משפטי, מומלץ להציג זאת ליועץ המשפטי שלכם, שמכיר את העסק שלכם ואת המקומות שבהם נמצאים החותמים.",
  "I agree": "אני מסכים/ה",
  "We're not lawyers, and nothing here is legal advice, including the standard text we include for your signers. Please check any wording with your own legal counsel before you rely on it.":
    "אנחנו לא עורכי דין, ושום דבר כאן אינו ייעוץ משפטי, כולל הנוסח הרגיל שאנו מציעים לחותמים שלכם. מומלץ לבדוק כל נוסח מול היועץ המשפטי שלכם לפני שמסתמכים עליו.",

  // --- Footer and contact lines of the hosted pages (legal.ts) ------------
  "Terms of Service": "תנאי שימוש",
  Terms: "תנאים",
  "Privacy Policy": "מדיניות פרטיות",
  Privacy: "פרטיות",
  Contact: "יצירת קשר",
  "Accessibility Statement": "הצהרת נגישות",
  Accessibility: "נגישות",
  "To request access, correction, deletion, or account closure, email ":
    "כדי לבקש גישה, תיקון, מחיקה או סגירת חשבון, יש לשלוח דוא״ל אל ",
  " or use the in-app account-closure request flow when available.":
    " או להשתמש בתהליך בקשת סגירת החשבון באפליקציה כשהוא זמין.",
  "To request access, correction, deletion, or account closure, submit a request through the ":
    "כדי לבקש גישה, תיקון, מחיקה או סגירת חשבון, יש להגיש בקשה דרך עמוד ",
  " page or use the in-app account-closure request flow when available.":
    " או להשתמש בתהליך בקשת סגירת החשבון באפליקציה כשהוא זמין.",
  "Privacy questions, requests, and complaints may be sent to ":
    "שאלות, בקשות ותלונות בנושא פרטיות ניתן לשלוח אל ",
  " or through the ": " או דרך עמוד ",
  " page.": ".",
  "Privacy questions, requests, and complaints may be sent through the ":
    "שאלות, בקשות ותלונות בנושא פרטיות ניתן לשלוח דרך עמוד ",
  "Account-closure requests may be submitted through the settings page or by contacting ":
    "בקשות לסגירת חשבון ניתן להגיש דרך עמוד ההגדרות או בפנייה אל ",
  "Account-closure requests may be submitted through the settings page or through the ":
    "בקשות לסגירת חשבון ניתן להגיש דרך עמוד ההגדרות או דרך עמוד ",
  "Questions about these Terms may be sent to ":
    "שאלות על תנאים אלה ניתן לשלוח אל ",
  "Questions about these Terms may be sent through the ":
    "שאלות על תנאים אלה ניתן לשלוח דרך עמוד ",
  "If you need help creating, sending, reviewing, or signing a document, email ":
    "אם דרושה לכם עזרה ביצירה, בשליחה, בעיון או בחתימה על מסמך, יש לשלוח דוא״ל אל ",
  "If you need help creating, sending, reviewing, or signing a document, reach out through the ":
    "אם דרושה לכם עזרה ביצירה, בשליחה, בעיון או בחתימה על מסמך, ניתן לפנות דרך עמוד ",
  "Accessibility feedback helps us prioritize the right fixes. If you find a barrier, email ":
    "משוב על נגישות עוזר לנו לתעדף את התיקונים הנכונים. אם נתקלתם במכשול, יש לשלוח דוא״ל אל ",
  " or use the ": " או להשתמש בעמוד ",
  "Accessibility feedback helps us prioritize the right fixes. If you find a barrier, use the ":
    "משוב על נגישות עוזר לנו לתעדף את התיקונים הנכונים. אם נתקלתם במכשול, ניתן להשתמש בעמוד ",

  // --- Privacy notice for signers (signer-privacy.ts and its page) --------
  "The organization that runs this site": "הארגון שמפעיל את האתר",
  "the organization that runs this site": "הארגון שמפעיל את האתר",
  "where information leaves the European Economic Area, it is protected by the EU-US Data Privacy Framework or by standard contractual clauses.":
    "כאשר מידע יוצא מהאזור הכלכלי האירופי, הוא מוגן במסגרת EU-US Data Privacy Framework או באמצעות סעיפים חוזיים סטנדרטיים.",
  "Where any of those services are based in the United States and information leaves the European Economic Area, it is protected by the EU-US Data Privacy Framework or by standard contractual clauses.":
    "כאשר אחד מהשירותים האלה ממוקם בארצות הברית ומידע יוצא מהאזור הכלכלי האירופי, המידע מוגן במסגרת EU-US Data Privacy Framework או באמצעות סעיפים חוזיים סטנדרטיים.",
  "The other parties to the document see your name, email and signature.":
    "הצדדים האחרים למסמך רואים את שמכם, את כתובת הדוא״ל ואת החתימה שלכם.",
  "file storage (Vercel Blob)": "אחסון קבצים (Vercel Blob)",
  "the site's configured file storage": "אחסון הקבצים שהוגדר באתר",
  "{intro} The services that run this site process it for {organization}: the hosting provider (Vercel), the database provider (such as Neon), {storage} and the email provider (Resend). Some are based in the United States; {transfer}":
    "{intro} השירותים שמפעילים את האתר מעבדים אותו עבור {organization}: ספק האחסון (Vercel), ספק מסד הנתונים (כגון Neon), {storage} וספק הדוא״ל (Resend). חלקם ממוקמים בארצות הברית; {transfer}",
  "{name} hosts this site": "{name} מארח את האתר",
  "{subject} hosts it": "{subject} מארח אותו",
  "for {name}": "עבור {name}",
  "for it": "עבורו",
  "{intro} {host} alongside its database. Any hosting or database provider it uses, file storage (Vercel Blob) and the email provider (Resend) process your information {target}. Some are based in the United States; {transfer}":
    "{intro} {host} לצד מסד הנתונים שלו. כל ספק אחסון או מסד נתונים שבו הוא משתמש, אחסון הקבצים (Vercel Blob) וספק הדוא״ל (Resend) מעבדים את המידע שלכם {target}. חלקם ממוקמים בארצות הברית; {transfer}",
  "{intro} {host} and stores documents on its own storage alongside its database. Any hosting or database provider it uses, and the email provider (Resend) when emails are sent, process your information {target}. {transfer}":
    "{intro} {host} ומאחסן מסמכים באחסון משלו לצד מסד הנתונים שלו. כל ספק אחסון או מסד נתונים שבו הוא משתמש, וספק הדוא״ל (Resend) כאשר נשלחות הודעות דוא״ל, מעבדים את המידע שלכם {target}. {transfer}",
  "Finished documents and their audit trails are deleted {days} days after they are finished.":
    "מסמכים שהושלמו ויומני הביקורת שלהם נמחקים {days} ימים לאחר השלמתם.",
  "Finished documents and their audit trails are kept until the organization deletes them, because they are evidence of an agreement and many must be kept for years by law.":
    "מסמכים שהושלמו ויומני הביקורת שלהם נשמרים עד שהארגון ימחק אותם, כיוון שהם ראיה להסכם ורבים מהם חייבים להישמר שנים על פי דין.",
  "{subject} uses this site to send documents for electronic signature. This notice says what is collected about you when you sign, why, and what you can do about it.":
    "{subject} משתמש באתר זה לשליחת מסמכים לחתימה אלקטרונית. הודעה זו מפרטת איזה מידע נאסף עליכם בעת החתימה, מדוע, ומה אפשר לעשות בנידון.",
  "You can ask {organization} for a copy of your information, to correct it, to restrict or object to its use, or to erase it. A signed record may be kept despite a request to erase it while it is needed as evidence or by law (GDPR Article 17(3)). You can also complain to the data protection authority where you live or work.":
    "אפשר לפנות אל {organization} בבקשה לקבל עותק של המידע שלכם, לתקן אותו, להגביל את השימוש בו או להתנגד לו, או למחוק אותו. רשומה חתומה עשויה להישמר חרף בקשת מחיקה כל עוד היא נדרשת כראיה או על פי דין (סעיף 17(3) ל-GDPR). אפשר גם להגיש תלונה לרשות להגנת המידע במקום מגוריכם או עבודתכם.",
  "How your information is used when you sign a document here.":
    "כיצד נעשה שימוש במידע שלכם כאשר אתם חותמים כאן על מסמך.",
  "Privacy notice for signers": "הודעת פרטיות לחותמים",
  "Who is responsible": "מי אחראי",
  "{subject} is responsible for your information (the “controller”).":
    "{subject} אחראי למידע שלכם (״בעל השליטה״).",
  "Contact them at": "ניתן ליצור קשר בכתובת",
  "Contact them through the person who sent you the document.":
    "ניתן ליצור קשר באמצעות מי ששלח לכם את המסמך.",
  "What is collected": "איזה מידע נאסף",
  "Your name and email address, given by the sender.":
    "שמכם וכתובת הדוא״ל שלכם, כפי שנמסרו על ידי השולח.",
  "What you enter: your signature or initials (typed or drawn), dates, text and checkboxes, or your reason for declining.":
    "מה שאתם מזינים: החתימה או ראשי התיבות (בהקלדה או בציור), תאריכים, טקסט ותיבות סימון, או סיבת הסירוב.",
  "Evidence of signing: when you opened, agreed and signed, your IP address, your browser's description of itself, and the checks you passed (such as an emailed code).":
    "ראיות לחתימה: מתי פתחתם, הסכמתם וחתמתם, כתובת ה-IP שלכם, התיאור שהדפדפן שלכם מוסר על עצמו, והבדיקות שעברתם (כגון קוד שנשלח בדוא״ל).",
  "Records of the emails sent to you about the document.":
    "רישומים של הודעות הדוא״ל שנשלחו אליכם בנוגע למסמך.",
  "Why, and on what basis": "מדוע ועל סמך מה",
  "To let you review and sign the document, to deliver copies, and to keep evidence of who signed what and when. The basis is taking steps for or performing a contract you are part of (GDPR Article 6(1)(b)), the organization's legitimate interest in being able to prove the agreement (Article 6(1)(f)), and any legal duty to keep records (Article 6(1)(c)).":
    "כדי לאפשר לכם לעיין במסמך ולחתום עליו, למסור עותקים ולשמור ראיות לגבי מי חתם על מה ומתי. הבסיס הוא נקיטת צעדים לקראת חוזה שאתם צד לו או ביצועו (סעיף 6(1)(b) ל-GDPR), האינטרס הלגיטימי של הארגון להיות מסוגל להוכיח את ההסכם (סעיף 6(1)(f)), וכל חובה חוקית לשמור רשומות (סעיף 6(1)(c)).",
  "Who else handles it": "מי עוד מטפל במידע",
  "How long it is kept": "למשך כמה זמן המידע נשמר",
  "{retention} Unsent drafts are deleted after {days} days without changes.":
    "{retention} טיוטות שלא נשלחו נמחקות לאחר {days} ימים ללא שינוי.",
  "Your rights": "הזכויות שלכם",

  // --- What this is for (permitted-uses.ts and its page) ------------------
  "Which documents can be signed here, and what kind of electronic signature this is.":
    "אילו מסמכים אפשר לחתום עליהם כאן, ואיזה סוג של חתימה אלקטרונית זו.",
  "Electronic signatures: what this is for": "חתימות אלקטרוניות: למה זה מיועד",
  "{product} uses Signudoc to collect electronic signatures. This page says which documents that is meant for, and which it is not.":
    "{product} משתמש ב-Signudoc לאיסוף חתימות אלקטרוניות. בעמוד זה מפורט אילו מסמכים זה מיועד להם ואילו לא.",
  "Do not send these documents (United States)":
    "אין לשלוח את המסמכים האלה (ארצות הברית)",
  "The federal ESIGN Act (15 U.S.C. 7003) and the Uniform Electronic Transactions Act adopted by the states leave these out, so an electronic signature may not make them valid:":
    "חוק ESIGN הפדרלי (15 U.S.C. 7003) וחוק העסקאות האלקטרוניות האחיד (UETA) שאימצו המדינות מוציאים אותם מתחולתם, ולכן ייתכן שחתימה אלקטרונית לא תהפוך אותם לתקפים:",
  "Take care with these (European Union)":
    "יש לנהוג זהירות במסמכים האלה (האיחוד האירופי)",
  "eIDAS lets member states decide which documents need a stronger form. Commonly these do:":
    "תקנת eIDAS מאפשרת למדינות החברות להחליט אילו מסמכים דורשים צורה חזקה יותר. בדרך כלל אלה הם:",
  "Who decides": "מי מחליט",
  "{product} runs this site and decides what it may be used for. Before each send, the sender confirms the document is not one of the kinds listed here. This page is general information, not legal advice.":
    "{product} מפעיל את האתר ומחליט למה מותר להשתמש בו. לפני כל שליחה, השולח מאשר שהמסמך אינו מהסוגים המפורטים כאן. עמוד זה הוא מידע כללי ואינו ייעוץ משפטי.",
  "What Signudoc is": "מהו Signudoc",
  "A tool for ordinary business agreements: sales and service contracts, NDAs, offer letters, purchase orders, consent and approval forms, and similar documents.":
    "כלי להסכמים עסקיים רגילים: חוזי מכר ושירות, הסכמי סודיות (NDA), מכתבי הצעה, הזמנות רכש, טפסי הסכמה ואישור ומסמכים דומים.",
  "In the US, signatures made here are electronic signatures under ESIGN and UETA (and New York's ESRA).":
    "בארצות הברית, חתימות שנעשות כאן הן חתימות אלקטרוניות לפי ESIGN ו-UETA (ולפי ESRA של מדינת ניו יורק).",
  "In the EU and UK, they are simple electronic signatures (SES) under eIDAS. A court cannot refuse them only because they are electronic, but you may need to show who signed. The audit certificate, the sealed PDF and the optional access code or email code help with that.":
    "באיחוד האירופי ובבריטניה הן חתימות אלקטרוניות פשוטות (SES) לפי eIDAS. בית משפט אינו יכול לסרב להן רק מפני שהן אלקטרוניות, אך ייתכן שיהיה צורך להראות מי חתם. תעודת הביקורת, ה-PDF החתום וקוד הגישה או קוד הדוא״ל האופציונליים מסייעים בכך.",
  "What Signudoc is not": "מה Signudoc אינו",
  "Not an advanced (AdES) or qualified (QES) electronic signature under eIDAS as it comes. An install can add a signing provider, and then a sender can ask each signer to sign with an advanced or qualified signature in their own name through it; without one, the seal on finished PDFs is the install's own or, with a seal certificate the organization buys, an advanced electronic seal for the organization, not for the signers.":
    "אינו חתימה אלקטרונית מתקדמת (AdES) או מאושרת (QES) לפי eIDAS במצבו הרגיל. אפשר להוסיף להתקנה ספק חתימה, ואז שולח יכול לבקש מכל חותם לחתום דרכו בחתימה מתקדמת או מאושרת על שמו; בלעדיו, החותמת על קובצי PDF שהושלמו היא של ההתקנה עצמה, או, עם תעודת חותמת שהארגון רוכש, חותמת אלקטרונית מתקדמת של הארגון ולא של החותמים.",
  "Not a validated FDA 21 CFR Part 11 system as it comes. An administrator can turn on Part 11 mode (signers sign with their own confirmed accounts and password, and each signature shows its meaning), but your organization still has to validate the install, write and follow its own procedures, and certify its electronic signatures to the FDA.":
    "אינו מערכת מאומתת לפי FDA 21 CFR Part 11 במצבו הרגיל. מנהל יכול להפעיל מצב Part 11 (החותמים חותמים בחשבונות מאושרים משלהם ובסיסמה, וכל חתימה מציגה את משמעותה), אך הארגון עדיין צריך לאמת את ההתקנה, לכתוב נהלים משלו ולפעול לפיהם, ולאשר את החתימות האלקטרוניות שלו מול ה-FDA.",
  "Not a HIPAA-covered service. Do not send protected health information unless your organization has its own agreements and controls for every service the install uses.":
    "אינו שירות מכוסה HIPAA. אין לשלוח מידע רפואי מוגן, אלא אם לארגון יש הסכמים ובקרות משלו לכל שירות שההתקנה משתמשת בו.",
  "Not a consumer-disclosure system beyond the electronic-records agreement each signer gives. If a law requires you to deliver specific consumer notices electronically, check that its own rules are met.":
    "אינו מערכת למסירת גילויים לצרכנים מעבר להסכמה לרשומות אלקטרוניות שכל חותם נותן. אם חוק מחייב אתכם למסור הודעות מסוימות לצרכנים באופן אלקטרוני, יש לוודא שדרישותיו מתקיימות.",
  "Not legal advice. Whoever runs this install decides which documents it may be used for.":
    "אינו ייעוץ משפטי. מי שמפעיל את ההתקנה הזו מחליט לאילו מסמכים מותר להשתמש בה.",
  "Wills, codicils and testamentary trusts.":
    "צוואות, תוספות לצוואה ונאמנויות צוואתיות.",
  "Adoption, divorce and other family-law matters.":
    "אימוץ, גירושין וענייני משפחה אחרים.",
  "Court orders, notices and official court documents such as briefs and pleadings.":
    "צווים והודעות של בית משפט ומסמכים רשמיים של בית משפט, כגון כתבי טענות וכתבי בי-דין.",
  "Notices of default, foreclosure, eviction or repossession under a credit agreement or lease of a primary residence.":
    "הודעות על הפרה, עיקול משכנתה, פינוי או החזרת חזקה לפי הסכם אשראי או חוזה שכירות של מקום מגורים עיקרי.",
  "Notices that utility services (water, heat, power) will be cancelled or terminated.":
    "הודעות על ביטול או הפסקה של שירותי תשתית (מים, חימום, חשמל).",
  "Notices that health or life insurance benefits will be cancelled or terminated (not including annuities).":
    "הודעות על ביטול או הפסקה של הטבות ביטוח בריאות או ביטוח חיים (לא כולל קצבאות).",
  "Product recall notices and notices of material failure that risk health or safety.":
    "הודעות על ריקול מוצרים והודעות על כשל מהותי שמסכן בריאות או בטיחות.",
  "Documents required to accompany the transport or handling of hazardous materials, pesticides or other toxic or dangerous materials.":
    "מסמכים שחובה שילוו הובלה או טיפול בחומרים מסוכנים, בחומרי הדברה או בחומרים רעילים או מסוכנים אחרים.",
  "Most of the Uniform Commercial Code other than sales and leases (for example negotiable instruments such as promissory notes meant to be transferred).":
    "רוב החוק המסחרי האחיד (UCC) מלבד מכר והשכרה (למשל שטרות סחירים כגון שטרי חוב שנועדו להעברה).",
  "Anything else your state or country requires on paper, notarized or witnessed in person, such as many real property deeds.":
    "כל דבר אחר שהמדינה או הארץ שלכם דורשת בכתב על נייר, באישור נוטריוני או בנוכחות עדים, כגון שטרות מקרקעין רבים.",
  "Contracts creating or transferring rights in real estate (other than rental), which most member states require in notarial form.":
    "חוזים שיוצרים או מעבירים זכויות במקרקעין (מלבד שכירות), שרוב המדינות החברות דורשות בצורה נוטריונית.",
  "Contracts that by law need a court, public authority or notary.":
    "חוזים שלפי דין דורשים בית משפט, רשות ציבורית או נוטריון.",
  "Suretyship and guarantee contracts given by consumers, and family or succession law matters, in many member states.":
    "חוזי ערבות שניתנו על ידי צרכנים, וענייני דיני משפחה או ירושה, במדינות חברות רבות.",
  "Anything your law requires to carry a qualified electronic signature (QES), unless this install has a signing provider and the envelope is sent with qualified signatures, each signer holding a qualified certificate.":
    "כל דבר שהדין שלכם דורש שיישא חתימה אלקטרונית מאושרת (QES), אלא אם להתקנה יש ספק חתימה והמעטפה נשלחת עם חתימות מאושרות, וכל חותם מחזיק בתעודה מאושרת.",
};
