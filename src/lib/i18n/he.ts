// Hebrew strings, keyed by the English source text. Wording avoids gendered
// forms where Hebrew allows it, because signers and senders are not known in
// advance. {placeholders} must be kept as they are.
//
// Legal pages (terms, privacy, accessibility, the e-signature disclosure
// text) are not translated here: their wording should come from counsel.
export const HE: Readonly<Record<string, string>> = {
  // --- Emails -------------------------------------------------------------
  "Hi {name},": "שלום {name},",
  "Hello {name},": "שלום {name},",
  '{sender} requested your signature on "{title}"':
    'בקשה לחתימתך על "{title}" מאת {sender}',
  '{sender} requested your approval on "{title}"':
    'בקשה לאישורך על "{title}" מאת {sender}',
  '{sender} sent you "{title}" through {product}.':
    'המסמך "{title}" נשלח אליך מאת {sender} דרך {product}.',
  "{sender} sent you &ldquo;{title}&rdquo; through {product}.":
    "המסמך &ldquo;{title}&rdquo; נשלח אליך מאת {sender} דרך {product}.",
  "Review and sign the document": "לעיון בחתימה על המסמך",
  "Review and approve or reject the document":
    "לעיון ולאישור או דחייה של המסמך",
  "You do not need a {product} account to sign.":
    "אין צורך בחשבון {product} כדי לחתום.",
  "You do not need a {product} account to approve.":
    "אין צורך בחשבון {product} כדי לאשר.",
  "If you receive a newer invitation or reminder link, use the newest one.":
    "אם התקבל קישור חדש יותר (הזמנה או תזכורת), יש להשתמש בחדש ביותר.",
  "This request expires on {date}.": "תוקף הבקשה מסתיים ב-{date}.",
  'Reminder: {sender} is waiting for your signature on "{title}"':
    'תזכורת: נדרשת חתימתך על "{title}" (בקשה מאת {sender})',
  'Reminder: {sender} is waiting for your approval on "{title}"':
    'תזכורת: נדרש אישורך על "{title}" (בקשה מאת {sender})',
  '{sender} sent you a reminder to sign "{title}"':
    'תזכורת מאת {sender}: יש לחתום על "{title}"',
  '{sender} sent you a reminder to approve "{title}"':
    'תזכורת מאת {sender}: יש לאשר את "{title}"',
  '{sender} is still waiting for your signature on "{title}", sent through {product}.':
    'הבקשה של {sender} לחתימתך על "{title}", שנשלחה דרך {product}, עדיין ממתינה.',
  '{sender} is still waiting for your approval on "{title}", sent through {product}.':
    'הבקשה של {sender} לאישורך על "{title}", שנשלחה דרך {product}, עדיין ממתינה.',
  '{sender} sent you a reminder to sign "{title}" through {product}.':
    'תזכורת מאת {sender} לחתום על "{title}", דרך {product}.',
  '{sender} sent you a reminder to approve "{title}" through {product}.':
    'תזכורת מאת {sender} לאשר את "{title}", דרך {product}.',
  '"{title}" is fully signed': 'המסמך "{title}" נחתם במלואו',
  '"{title}" has been fully signed in {product}.':
    'המסמך "{title}" נחתם במלואו (דרך {product}).',
  "&ldquo;{title}&rdquo; has been fully signed in {product}.":
    "המסמך &ldquo;{title}&rdquo; נחתם במלואו (דרך {product}).",
  "The final signed PDF and certificate are ready in your dashboard.":
    "קובץ ה-PDF החתום הסופי והתעודה זמינים בלוח הבקרה.",
  "Review the completed envelope:": "לצפייה במעטפה שהושלמה:",
  "Review the completed envelope": "לצפייה במעטפה שהושלמה",
  '"{title}" from {sender} has been fully signed in {product}.':
    'המסמך "{title}" מאת {sender} נחתם במלואו (דרך {product}).',
  "&ldquo;{title}&rdquo; from {sender} has been fully signed in {product}.":
    "המסמך &ldquo;{title}&rdquo; מאת {sender} נחתם במלואו (דרך {product}).",
  "{sender} asked for you to receive a copy.":
    "לבקשת {sender}, נשלח אליך עותק.",
  "The completed document and its certificate are attached. Keep them: they are your copy of the agreement.":
    "המסמך שהושלם והתעודה מצורפים. מומלץ לשמור אותם: זהו העותק שלך מההסכם.",
  "The completed document and its certificate are ready.":
    "המסמך שהושלם והתעודה מוכנים.",
  "Download links (available for {days} days; an expired link offers to send a new one):":
    "קישורי הורדה (זמינים למשך {days} ימים; קישור שפג תוקפו מאפשר לבקש קישור חדש):",
  "Download links are available for {days} days. An expired link offers to send a new one.":
    "קישורי ההורדה זמינים למשך {days} ימים. קישור שפג תוקפו מאפשר לבקש קישור חדש.",
  "Signed PDF": "PDF חתום",
  "Redacted certificate": "תעודה מושחרת (ללא פרטים רגישים)",
  "Download signed PDF": "הורדת PDF חתום",
  "Download redacted certificate": "הורדת תעודה מושחרת",
  '"{title}" was declined by {signer}':
    'המסמך "{title}" לא נחתם: {signer} סירבו לחתום',
  '"{title}" was rejected by {signer}': 'המסמך "{title}" נדחה על ידי {signer}',
  '{signer} ({email}) declined "{title}" in {product}.':
    'סירוב לחתום על "{title}" התקבל מאת {signer} ({email}), דרך {product}.',
  '{signer} ({email}) rejected "{title}" in {product}.':
    'המסמך "{title}" נדחה על ידי {signer} ({email}), דרך {product}.',
  "Reason provided: {reason}": "הסיבה שנמסרה: {reason}",
  "Reason provided:": "הסיבה שנמסרה:",
  "Review the envelope:": "לצפייה במעטפה:",
  "Review the envelope": "לצפייה במעטפה",
  '"{title}" was voided by {sender}': 'המסמך "{title}" בוטל על ידי {sender}',
  '{sender} voided "{title}" in {product}.':
    'המסמך "{title}" בוטל על ידי {sender}, דרך {product}.',
  "{sender} voided &ldquo;{title}&rdquo; in {product}.":
    "המסמך &ldquo;{title}&rdquo; בוטל על ידי {sender}, דרך {product}.",
  "The signing process has been canceled, so the document you signed will not be completed. No further action is needed.":
    "תהליך החתימה בוטל, ולכן המסמך שנחתם על ידך לא יושלם. אין צורך בפעולה נוספת.",
  "The signing process has been canceled. No further action is needed.":
    "תהליך החתימה בוטל. אין צורך בפעולה נוספת.",
  'Your code for "{title}"': 'הקוד שלך עבור "{title}"',
  'Your code to open "{title}" in {product} is:':
    'הקוד לפתיחת "{title}" ({product}) הוא:',
  "Your code to open &ldquo;{title}&rdquo; in {product} is:":
    "הקוד לפתיחת &ldquo;{title}&rdquo; ({product}) הוא:",
  "It works for {minutes} minutes. If you did not just open a signing link, ignore this email.":
    "הקוד תקף למשך {minutes} דקות. אם לא פתחת זה עתה קישור לחתימה, אפשר להתעלם מהודעה זו.",
  '"{title}" expired before everyone signed':
    'תוקף "{title}" פג לפני שכולם חתמו',
  'The deadline for "{title}" passed on {date}.':
    'המועד האחרון של "{title}" חלף ב-{date}.',
  "It was still waiting on {who}.": "ההמתנה הייתה עדיין ל-{who}.",
  "Nobody can sign it now.": "לא ניתן עוד לחתום עליו.",
  "To give signers more time, open the envelope and set a new deadline. The signing link that was already sent will work again. If the document is no longer needed, void it.":
    "כדי לתת לחותמים עוד זמן, יש לפתוח את המעטפה ולקבוע מועד אחרון חדש. קישור החתימה שכבר נשלח יפעל שוב. אם המסמך אינו נחוץ עוד, אפשר לבטל אותו.",
  "To give signers more time, open the envelope and set a new deadline. Previous embedded signing links stay expired, so your app will need to request a fresh signing link before signing can resume. If the document is no longer needed, void it.":
    "כדי לתת לחותמים עוד זמן, יש לפתוח את המעטפה ולקבוע מועד אחרון חדש. קישורי חתימה מוטמעים קודמים נשארים פגי תוקף, ולכן האפליקציה צריכה לבקש קישור חתימה חדש לפני שהחתימה תימשך. אם המסמך אינו נחוץ עוד, אפשר לבטל אותו.",
  "Terms of Service": "תנאי שימוש",
  "Privacy Policy": "מדיניות פרטיות",
  "Privacy notice": "הודעת פרטיות",
  Contact: "יצירת קשר",
  "Questions? Contact {address}.": "שאלות? אפשר לפנות אל {address}.",
  "Sent by {organization} using {product}.":
    "נשלח מטעם {organization} באמצעות {product}.",
  "Sent using {product}.": "נשלח באמצעות {product}.",

  // --- Signing page -------------------------------------------------------
  "Something went wrong. Please try again.": "משהו השתבש. אפשר לנסות שוב.",
  "We couldn't load this document right now. Reload the page or request a fresh signing link from the sender.":
    "לא הצלחנו לטעון את המסמך כרגע. אפשר לרענן את הדף או לבקש מהשולח קישור חתימה חדש.",
  "This link has expired": "תוקף הקישור פג",
  "Request a new signing link from the sender.":
    "יש לבקש מהשולח קישור חתימה חדש.",
  "You've already finished": "כבר סיימת",
  "You already signed or approved this document. No further action is needed.":
    "כבר חתמת על המסמך הזה או אישרת אותו. אין צורך בפעולה נוספת.",
  "This envelope has been completed": "המעטפה הושלמה",
  "Everyone has signed this document. No further action is needed.":
    "כל הצדדים חתמו על המסמך. אין צורך בפעולה נוספת.",
  "This envelope has been voided": "המעטפה בוטלה",
  "The sender cancelled this document. No further action is needed.":
    "השולח ביטל את המסמך. אין צורך בפעולה נוספת.",
  "This envelope has been declined": "המעטפה נדחתה",
  "A signer declined, or an approver rejected, this document. No further action is needed.":
    "אחד החותמים סירב לחתום, או שמאשר דחה את המסמך. אין צורך בפעולה נוספת.",
  "Ask the app you are using for a new signing link.":
    "יש לבקש מהאפליקציה שבה אתם משתמשים קישור חתימה חדש.",
  "this document": "המסמך הזה",
  "You're all done.": "סיימת, הכול מוכן.",
  'Your signature has been recorded for "{title}".':
    'החתימה שלך נרשמה עבור "{title}".',
  'Your approval has been recorded for "{title}".':
    'האישור שלך נרשם עבור "{title}".',
  "You'll receive an email with the signed document once all parties have signed.":
    "לאחר שכל הצדדים יחתמו יישלח אליך מייל עם המסמך החתום.",
  "You can close this tab.": "אפשר לסגור את הלשונית.",
  "Confirm it's you": "אימות זהות",
  '{sender} asked for a check before you open "{title}".':
    'לפני פתיחת "{title}", {sender} ביקשו אימות.',
  "Step {step} of {total}.": "שלב {step} מתוך {total}.",
  "Access code": "קוד גישה",
  "The sender gave you this code separately, for example by phone.":
    "השולח מסר לך את הקוד בנפרד, למשל בטלפון.",
  Password: "סיסמה",
  "This document is signed with your own account here. Enter the password you sign in with.":
    "החתימה על המסמך נעשית כאן עם החשבון שלך. יש להזין את הסיסמה שבה אתה נכנס.",
  "Code from your email": "קוד מהמייל",
  "We email a 6-digit code to the address this document was sent to.":
    "נשלח קוד בן 6 ספרות לכתובת המייל שאליה נשלח המסמך.",
  "The address this document was sent to ({email}).":
    "הכתובת שאליה נשלח המסמך ({email}).",
  "Email address": "כתובת מייל",
  Continue: "המשך",
  "Email me a code": "שליחת קוד למייל",
  "Send a new code": "שליחת קוד חדש",
  "Send a new code in {seconds}s": "שליחת קוד חדש בעוד {seconds} שניות",
  "The code could not be sent right now.": "לא ניתן לשלוח את הקוד כרגע.",
  "The code could not be checked right now.": "לא ניתן לבדוק את הקוד כרגע.",
  "A code was sent to {email}.": "נשלח קוד אל {email}.",
  "A new code was sent to {email}.": "נשלח קוד חדש אל {email}.",
  "A code was sent to {email}. If it has not arrived, you can send a new one now.":
    "נשלח קוד אל {email}. אם לא הגיע, אפשר לשלוח קוד חדש עכשיו.",
  "A code was already sent to {email} less than a minute ago, so no new email went out. Use that code, or send a new one when the countdown on the button ends.":
    "קוד כבר נשלח אל {email} לפני פחות מדקה, ולכן לא נשלח מייל חדש. אפשר להשתמש בקוד הזה, או לשלוח חדש כשהספירה לאחור בכפתור תסתיים.",

  "We couldn't finish signing right now. Reload the page or request a fresh signing link from the sender.":
    "לא הצלחנו להשלים את החתימה כרגע. אפשר לרענן את הדף או לבקש מהשולח קישור חתימה חדש.",
  "We couldn't record your decline right now. Reload the page or request a fresh signing link from the sender.":
    "לא הצלחנו לרשום את הסירוב כרגע. אפשר לרענן את הדף או לבקש מהשולח קישור חתימה חדש.",
  "You declined to sign": "סירבת לחתום",
  "Your decline has been recorded. No further action is needed, and this link no longer opens the document.":
    "הסירוב נרשם. אין צורך בפעולה נוספת, והקישור הזה כבר לא פותח את המסמך.",
  "You rejected this document": "דחית את המסמך",
  "Your rejection has been recorded and the sender has been told. No further action is needed, and this link no longer opens the document.":
    "הדחייה נרשמה והשולח קיבל הודעה. אין צורך בפעולה נוספת, והקישור הזה כבר לא פותח את המסמך.",
  "Sign here": "חתימה כאן",
  "Initial here": "ראשי תיבות כאן",
  Date: "תאריך",
  Name: "שם",
  "Enter text": "הזנת טקסט",
  Checkbox: "תיבת סימון",
  "Enter a number": "הזנת מספר",
  "Choose one": "בחירת אפשרות",
  Option: "אפשרות",
  Field: "שדה",
  Sign: "חתימה",
  Initial: "ראשי תיבות",
  Text: "טקסט",
  Number: "מספר",
  Choose: "בחירה",
  Signature: "חתימה",
  Initials: "ראשי תיבות",
  "Text input": "שדה טקסט",
  Dropdown: "רשימה נפתחת",
  Choice: "בחירה",
  "Tap to sign": "לחיצה לחתימה",
  "Not a number": "אין זה מספר",
  Checked: "מסומן",
  Unchecked: "לא מסומן",
  Optional: "אופציונלי",
  "Enter a number, such as 1250 or 12.5.": "יש להזין מספר, למשל 1250 או 12.5.",
  "This answer is too long to fit in its box on the document. Shorten it to {max} characters or fewer.":
    "התשובה ארוכה מדי ולא תיכנס בתיבה במסמך. יש לקצר אותה ל-{max} תווים לכל היותר.",
  "You did not finish signing at {provider}. Nothing was signed, so you can try again.":
    "לא סיימת את החתימה ב-{provider}. שום דבר לא נחתם, ולכן אפשר לנסות שוב.",
  "Your earlier signing session ended before it finished. Nothing was signed, so you can try again.":
    "מפגש החתימה הקודם הסתיים לפני שהושלם. שום דבר לא נחתם, ולכן אפשר לנסות שוב.",
  "The certificate you signed with at {provider} is not in the name this document was sent to. Nothing was signed. If the name is wrong, ask the sender to send the document again under the name on your certificate.":
    "התעודה שבה חתמת ב-{provider} אינה על השם שאליו נשלח המסמך. שום דבר לא נחתם. אם השם שגוי, יש לבקש מהשולח לשלוח את המסמך שוב על השם שבתעודה.",
  "{provider} could not complete your signature. Nothing was signed. Try again, or ask the sender for help.":
    "{provider} לא הצליחה להשלים את החתימה. שום דבר לא נחתם. אפשר לנסות שוב או לפנות לשולח.",
  "Your agreement could not be saved right now.":
    "לא ניתן לשמור את הסכמתך כרגע.",
  Reject: "דחייה",
  Decline: "סירוב",
  "Previous page": "העמוד הקודם",
  "Next page": "העמוד הבא",
  "Page {page} of {count}": "עמוד {page} מתוך {count}",
  Approver: "מאשר",
  "Current signer": "החותם הנוכחי",
  "Ready to finish": "מוכן לסיום",
  "All required fields complete": "כל שדות החובה מולאו",
  "1 required field remaining": "נותר שדה חובה אחד",
  "{count} required fields remaining": "נותרו {count} שדות חובה",
  "{count} required remaining": "נותרו {count} שדות חובה",
  "Previous signer values stay visible but locked. Only your assigned fields are interactive.":
    "ערכים של חותמים קודמים נשארים גלויים אך נעולים. רק השדות שהוקצו לך ניתנים לעריכה.",
  Approve: "אישור",
  Finish: "סיום",
  "Approve this document?": "לאשר את המסמך?",
  "Finish signing?": "לסיים את החתימה?",
  'You are approving "{title}" from {sender}.':
    'אתם מאשרים את "{title}" מאת {sender}.',
  'You are signing "{title}" from {sender}.':
    'אתם חותמים על "{title}" מאת {sender}.',
  "By clicking Approve, you confirm that you reviewed this document and approve it. Your approval is recorded in its audit trail and certificate. You place no signature on the document.":
    'בלחיצה על "אישור" אתם מאשרים שעיינתם במסמך ואישרתם אותו. האישור נרשם ביומן הביקורת ובתעודה של המסמך. לא תתווסף חתימה למסמך.',
  "This document asks for a qualified electronic signature, made with a certificate in your own name.":
    "המסמך דורש חתימה אלקטרונית מוסמכת, שנעשית באמצעות תעודה על שמכם.",
  "This document asks for an advanced electronic signature, made with a certificate in your own name.":
    "המסמך דורש חתימה אלקטרונית מתקדמת, שנעשית באמצעות תעודה על שמכם.",
  "Next, {provider} asks you to confirm who you are and to approve the signature. When it is done, you come back here. By continuing, you confirm that your signature is intended to be binding for this document.":
    "בשלב הבא {provider} יבקשו לאמת את זהותכם ולאשר את החתימה. בסיום תחזרו לכאן. בהמשך אתם מאשרים שהחתימה נועדה לחייב אתכם במסמך זה.",
  "By clicking Finish, you confirm that your electronic signature is intended to be binding for this document.":
    'בלחיצה על "סיום" אתם מאשרים שהחתימה האלקטרונית שלכם נועדה לחייב אתכם במסמך זה.',
  "Meaning of your signature": "משמעות החתימה שלך",
  "I confirm the meaning of my signature": "אני מאשר/ת את משמעות החתימה",
  "I confirm this meaning. My name, the date and time, and this meaning will be printed with my signature.":
    "אני מאשר/ת את המשמעות הזו. שמי, התאריך והשעה והמשמעות יודפסו יחד עם חתימתי.",
  "Enter your account's email address and password to sign.":
    "יש להזין את כתובת המייל והסיסמה של החשבון כדי לחתום.",
  Back: "חזרה",
  "Approving...": "מאשר...",
  "Preparing...": "מכין...",
  "Continue to {provider}": "המשך אל {provider}",
  "Finishing...": "מסיים...",
  "Finish signing": "סיום החתימה",
  '{sender} sent you "{title}" to sign electronically.':
    'המסמך "{title}" נשלח אליך מאת {sender} לחתימה אלקטרונית.',
  '{sender} sent you "{title}" to review and approve electronically.':
    'המסמך "{title}" נשלח אליך מאת {sender} לעיון ולאישור אלקטרוני.',
  "Before you sign": "לפני החתימה",
  "Before you approve": "לפני האישור",
  "I agree to use electronic records and signatures":
    "אני מסכים/ה לשימוש ברשומות ובחתימות אלקטרוניות",
  "Agree and continue": "הסכמה והמשך",
  "The sender ({sender}) will be notified that you declined. This ends the envelope for everyone and cannot be undone.":
    "השולח ({sender}) יקבל הודעה שסירבתם. הפעולה מסיימת את המעטפה לכולם ואי אפשר לבטלה.",
  "The sender ({sender}) will be notified that you rejected it. This ends the envelope for everyone and cannot be undone.":
    "השולח ({sender}) יקבל הודעה שדחיתם את המסמך. הפעולה מסיימת את המעטפה לכולם ואי אפשר לבטלה.",
  "Decline to sign?": "לסרב לחתום?",
  "Reject this document?": "לדחות את המסמך?",
  "Reason (optional)": "סיבה (לא חובה)",
  "I'd like to discuss some terms first...": "אשמח לדון קודם בכמה תנאים...",
  Cancel: "ביטול",
  "Rejecting...": "דוחה...",
  "Declining...": "מסרב...",
  "Decline to sign": "סירוב לחתום",
  "No fields on this page": "אין שדות בעמוד הזה",
  "Locked values visible": "ערכים נעולים גלויים",
  "Current signer view": "תצוגת החותם הנוכחי",
  "No answer": "ללא תשובה",
  "Draw with mouse or finger": "ציור בעכבר או באצבע",
  "Canvas cleared 1 time": "הלוח נוקה פעם אחת",
  "Canvas cleared {count} times": "הלוח נוקה {count} פעמים",
  "Type your initials": "הקלדת ראשי התיבות",
  "Type your signature": "הקלדת החתימה",
  "Add your initials": "הוספת ראשי תיבות",
  "Add your signature": "הוספת חתימה",
  "By signing, you agree that this electronic signature is the legal equivalent of your manual signature.":
    "בחתימה אתם מסכימים שהחתימה האלקטרונית הזו שקולה מבחינה משפטית לחתימה בכתב יד.",
  Clear: "ניקוי",
  "Rendered in signature style": "מוצג בסגנון חתימה",
  "Apply initials": "החלת ראשי תיבות",
  "Apply signature": "החלת חתימה",
  "Draw signature canvas": "לוח לציור חתימה",
  Type: "הקלדה",
  Draw: "ציור",
  "Fix this": "יש לתקן",
  Complete: "הושלם",
  Required: "חובה",

  // --- Verify page and footer ---------------------------------------------
  "Verify a document": "אימות מסמך",
  "Check that a signed PDF or audit certificate is exactly the file this site produced.":
    "בדיקה שקובץ PDF חתום או תעודת ביקורת הם בדיוק הקובץ שהאתר הזה הפיק.",
  "Check that a signed PDF or audit certificate is exactly the file this site produced when signing finished. Any change to the file, however small, gives a different fingerprint.":
    "בדיקה שקובץ PDF חתום או תעודת ביקורת הם בדיוק הקובץ שהאתר הפיק עם סיום החתימה. כל שינוי בקובץ, קטן ככל שיהיה, מוביל לטביעת אצבע שונה.",
  "Checking the seal in a PDF reader": "בדיקת החותמת בתוכנת PDF",
  "Finished documents and certificates also carry a digital seal. Open the file in Adobe Acrobat Reader or another PDF reader and look at its signature panel. The reader says whether the document has been changed since it was sealed. Unless the organization has installed a certificate from a certificate authority, the reader will also say the signer's identity is unknown; that is expected and does not affect the check for changes.":
    "מסמכים ותעודות שהושלמו נושאים גם חותמת דיגיטלית. יש לפתוח את הקובץ ב-Adobe Acrobat Reader או בתוכנת PDF אחרת ולהסתכל בלוח החתימות. התוכנה מציינת אם המסמך שונה מאז שנחתם. אם הארגון לא התקין תעודה מרשות אישורים, התוכנה תציין גם שזהות החותם אינה ידועה. זה צפוי ואינו משפיע על בדיקת השינויים.",
  "Choose a signed PDF or audit certificate": "בחירת PDF חתום או תעודת ביקורת",
  "The file stays on your device. Only its SHA-256 fingerprint is sent.":
    "הקובץ נשאר במכשיר שלך. נשלחת רק טביעת האצבע שלו (SHA-256).",
  "PDF to verify": "PDF לאימות",
  "Checking {name}...": "בודק את {name}...",
  "The file could not be checked right now.": "לא ניתן לבדוק את הקובץ כרגע.",
  "The file could not be read.": "לא ניתן לקרוא את הקובץ.",
  "No match.": "אין התאמה.",
  "This site has no record of this exact file. It may be an unsigned copy, have been changed or saved again by another program, come from somewhere else, or belong to a record that has been removed. Check the digital seal in a PDF reader, or ask the sender for their copy.":
    "באתר הזה אין רישום של הקובץ המדויק הזה. ייתכן שזהו עותק לא חתום, שהקובץ שונה או נשמר מחדש בתוכנה אחרת, שהוא הגיע ממקור אחר, או שהרשומה שלו הוסרה. כדאי לבדוק את החותמת הדיגיטלית בתוכנת PDF או לבקש מהשולח את העותק שלו.",
  "signed document": "המסמך החתום",
  "audit certificate": "תעודת הביקורת",
  "This file is unchanged. It is the {file} this site produced for “{title}”.":
    "הקובץ לא שונה. זהו {file} שהאתר הפיק עבור “{title}”.",
  "This file is unchanged. It is the {file} this site produced.":
    "הקובץ לא שונה. זהו {file} שהאתר הפיק.",
  completed: "הושלמה",
  declined: "נדחתה",
  voided: "בוטלה",
  "The envelope was {status} on {date}.": "המעטפה {status} ב-{date}.",
  "The envelope was {status}.": "המעטפה {status}.",
  "The envelope was {status} on {date} with {people}.":
    "המעטפה {status} ב-{date} עם {people}.",
  "The envelope was {status} with {people}.": "המעטפה {status} עם {people}.",
  "1 signer": "חותם אחד",
  "{count} signers": "{count} חותמים",
  "1 approver": "מאשר אחד",
  "{count} approvers": "{count} מאשרים",
  "{signers} and {approvers}": "{signers} ו-{approvers}",
  "Its envelope record was deleted from this site on {date}.":
    "רשומת המעטפה שלו נמחקה מהאתר ב-{date}.",
  "Its envelope record has since been deleted from this site.":
    "רשומת המעטפה שלו נמחקה מאז מהאתר.",
  "Envelope ID {id}.": "מזהה מעטפה: {id}.",
  Footer: "תחתית הדף",
  Terms: "תנאים",
  Privacy: "פרטיות",
  "What this is for": "למה זה מיועד",
  "E-signatures": "חתימות אלקטרוניות",
  "Powered by {product}": "מופעל על ידי {product}",
  "Free e-signature software for small businesses. Upload, send, sign — no enterprise circus required.":
    "תוכנת חתימה אלקטרונית חינמית לעסקים קטנים. מעלים, שולחים, חותמים.",
};
