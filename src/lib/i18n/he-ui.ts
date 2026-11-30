/**
 * Hebrew for the app's screens, forms, errors and emails. Keys are the
 * English source strings; `{name}` placeholders must match on both sides.
 */
export const HE_UI: Readonly<Record<string, string>> = {
  finish: "מסיימים",
  finishes: "מסיים",
  "Something went wrong while loading this page. Please try again.":
    "משהו השתבש בטעינת העמוד. אפשר לנסות שוב.",
  "Try again": "ניסיון חוזר",
  "We couldn't load this page.": "לא הצלחנו לטעון את העמוד.",
  "Loading page": "טוען עמוד",
  "This page hit an unexpected error. Please try again.":
    "אירעה שגיאה בלתי צפויה בעמוד. אפשר לנסות שוב.",
  "Something went wrong.": "משהו השתבש.",
  "Loading authentication page": "טוען את עמוד ההתחברות",
  "Something went wrong while opening this document. Please try again.":
    "משהו השתבש בפתיחת המסמך. אפשר לנסות שוב.",
  "Reload canvas": "טעינה מחדש של הקנבס",
  "We couldn't open this document.": "לא הצלחנו לפתוח את המסמך.",
  "Unable to submit the closure request.": "לא ניתן לשלוח את בקשת הסגירה.",
  "Unable to update your profile.": "לא ניתן לעדכן את הפרופיל.",
  "The key could not be revoked.": "לא ניתן היה לבטל את המפתח.",
  "Give the key a name of up to 80 characters, read or write access, and an expiry of 30, 90 or 365 days or none.":
    "יש לתת למפתח שם של עד 80 תווים, לבחור גישת קריאה או כתיבה ותוקף של 30, 90 או 365 ימים, או ללא תפוגה.",
  "The key could not be created.": "לא ניתן היה ליצור את המפתח.",
  "The audit trail could not be read.": "לא ניתן היה לקרוא את יומן הביקורת.",
  "Email setup could not be checked. Please try again.":
    'לא ניתן היה לבדוק את הגדרת הדוא"ל. אפשר לנסות שוב.',
  "Unknown action.": "פעולה לא מוכרת.",
  "Embedded signing is for self-hosted installs.":
    "חתימה מוטמעת זמינה רק בהתקנות באירוח עצמי.",
  "The logo must be 512 KB or smaller.": "הלוגו יכול להיות עד 512KB.",
  "This site does not use its own logo.": "האתר הזה אינו משתמש בלוגו משלו.",
  "The logo could not be saved.": "לא ניתן היה לשמור את הלוגו.",
  "The logo could not be removed.": "לא ניתן היה להסיר את הלוגו.",
  "Say whether Part 11 mode should be on.":
    "יש לציין אם מצב Part 11 צריך להיות פעיל.",
  "Part 11 mode is for self-hosted installs.":
    "מצב Part 11 זמין רק בהתקנות באירוח עצמי.",
  "That change could not be saved.": "לא ניתן היה לשמור את השינוי.",
  "Choose verify, revoke or unlock.": "יש לבחור אימות, ביטול או שחרור.",
  "Choose administrator or member.": "יש לבחור מנהל מערכת או חבר.",
  "Turn off your own two-step sign-in under Settings, Two-step sign-in.":
    "את האימות הדו-שלבי של החשבון שלך אפשר לכבות בהגדרות, באימות דו-שלבי.",
  "The list of people could not be loaded.":
    "לא ניתן היה לטעון את רשימת האנשים.",
  "Say whether two-step sign-in should be required, or choose both session limits.":
    "יש לציין אם אימות דו-שלבי נדרש, או לבחור את שתי מגבלות ההתחברות.",
  "This setting is for self-hosted installs.":
    "ההגדרה הזו זמינה רק בהתקנות באירוח עצמי.",
  "The settings could not be saved.": "לא ניתן היה לשמור את ההגדרות.",
  "That request could not be completed.": "לא ניתן היה להשלים את הבקשה.",
  "The teams could not be loaded.": "לא ניתן היה לטעון את הצוותים.",
  "Updates could not be checked. Please try again.":
    "לא ניתן היה לבדוק עדכונים. אפשר לנסות שוב.",
  "Choose at least one event, keep the description to 200 characters, and set enabled to true or false.":
    "יש לבחור לפחות אירוע אחד, להגביל את התיאור ל-200 תווים ולהגדיר את enabled כ-true או false.",
  "That endpoint does not exist.": "נקודת הקצה לא קיימת.",
  "Turn the endpoint on first.": "יש להפעיל קודם את נקודת הקצה.",
  "That delivery does not exist, or is being sent right now.":
    "המשלוח לא קיים, או שהוא נשלח כרגע.",
  "Choose at least one event, and keep the description to 200 characters.":
    "יש לבחור לפחות אירוע אחד ולהגביל את התיאור ל-200 תווים.",
  "Not found.": "לא נמצא.",
  "Unable to send your message right now.": "לא ניתן לשלוח את ההודעה כרגע.",
  "New links could not be sent right now.":
    "לא ניתן היה לשלוח קישורים חדשים כרגע.",
  "Too many requests. Please try again soon.":
    "יותר מדי בקשות. אפשר לנסות שוב בעוד רגע.",
  "Unable to start this download.": "לא ניתן להתחיל את ההורדה.",
  "The audit trail could not be exported.":
    "לא ניתן היה לייצא את יומן הביקורת.",
  "Invalid copy request.": "בקשת העתקה לא תקינה.",
  "Unable to copy this envelope.": "לא ניתן להעתיק את המעטפה הזו.",
  "Choose a deadline between 1 and 365 days from now.":
    "יש לבחור מועד אחרון בין יום אחד ל-365 ימים מהיום.",
  "Unable to change the deadline.": "לא ניתן לשנות את המועד האחרון.",
  "Unable to cancel this deletion.": "לא ניתן לבטל את המחיקה.",
  "Unable to schedule this envelope's deletion.":
    "לא ניתן לתזמן את מחיקת המעטפה.",
  "Unable to load this draft document.": "לא ניתן לטעון את מסמך הטיוטה.",
  "Invalid download request.": "בקשת הורדה לא תקינה.",
  "Invalid field update request.": "בקשת עדכון שדות לא תקינה.",
  "Unable to update this draft field list.":
    "לא ניתן לעדכן את רשימת השדות של הטיוטה.",
  "Unable to send a reminder.": "לא ניתן לשלוח תזכורת.",
  "Choose reminders between 1 and 30 days apart, or turn them off.":
    "יש לבחור תזכורות במרווח של 1 עד 30 ימים, או לכבות אותן.",
  "Unable to change the reminders.": "לא ניתן לשנות את התזכורות.",
  "Unable to delete this draft envelope.": "לא ניתן למחוק את טיוטת המעטפה.",
  "Confirm that this envelope is an ordinary business agreement before sending.":
    "יש לאשר שהמעטפה היא הסכם עסקי רגיל לפני השליחה.",
  "Choose a deadline between 1 and 365 days from now, reminders between 1 and 30 days apart, and a signature type this install offers.":
    "יש לבחור מועד אחרון בין יום אחד ל-365 ימים מהיום, תזכורות במרווח של 1 עד 30 ימים וסוג חתימה שההתקנה מציעה.",
  "Unable to send this envelope.": "לא ניתן לשלוח את המעטפה.",
  "Invalid signer correction.": "תיקון חותם לא תקין.",
  "Unable to correct this signer.": "לא ניתן לתקן את פרטי החותם.",
  "Invalid signer update request.": "בקשת עדכון חותם לא תקינה.",
  "Unable to update this draft signer list.":
    "לא ניתן לעדכן את רשימת החותמים של הטיוטה.",
  "Invalid template request.": "בקשת תבנית לא תקינה.",
  "Unable to save this as a template.": "לא ניתן לשמור כתבנית.",
  "Unable to load this thumbnail.": "לא ניתן לטעון את התמונה הממוזערת.",
  "The thumbnail is too large.": "התמונה הממוזערת גדולה מדי.",
  "Only the sender can save this thumbnail.":
    "רק השולח יכול לשמור את התמונה הממוזערת הזו.",
  "Unable to save this thumbnail.": "לא ניתן לשמור את התמונה הממוזערת.",
  "Unable to void this envelope.": "לא ניתן לבטל את המעטפה.",
  "Unable to create the draft envelope.": "לא ניתן ליצור את טיוטת המעטפה.",
  "Invalid envelope request.": "בקשת מעטפה לא תקינה.",
  "This file exceeds the 20 MB limit.": "הקובץ חורג ממגבלת 20MB.",
  "The upload could not be read. Choose the PDF again and retry.":
    "לא ניתן היה לקרוא את הקובץ שהועלה. יש לבחור את ה-PDF שוב ולנסות שוב.",
  "Direct uploads are not available on this install.":
    "העלאה ישירה אינה זמינה בהתקנה הזו.",
  "Invalid upload reference.": "הפניה להעלאה לא תקינה.",
  "The account could not be created.": "לא ניתן היה ליצור את החשבון.",
  "Choose a different password.": "יש לבחור סיסמה אחרת.",
  "This password has appeared in a breach. Choose another.":
    "הסיסמה הזו הופיעה בדליפת מידע. יש לבחור סיסמה אחרת.",
  "Send this request as JSON.": "יש לשלוח את הבקשה כ-JSON.",
  "Setup could not be completed. Please try again.":
    "לא ניתן היה להשלים את ההגדרה. אפשר לנסות שוב.",
  "Invalid approval.": "אישור לא תקין.",
  "Unable to record the approval.": "לא ניתן לתעד את האישור.",
  "Invalid request.": "בקשה לא תקינה.",
  "Invalid decline request.": "בקשת סירוב לא תקינה.",
  "Unable to decline this document.": "לא ניתן לסרב למסמך.",
  "Unable to load this document.": "לא ניתן לטעון את המסמך.",
  "The answer could not be checked right now.":
    "לא ניתן היה לבדוק את התשובה כרגע.",
  "Invalid signing submission.": "הגשת חתימה לא תקינה.",
  "Unable to start signing.": "לא ניתן להתחיל את החתימה.",
  "Unable to load this signing link.": "לא ניתן לטעון את קישור החתימה.",
  "Unable to finish signing.": "לא ניתן להשלים את החתימה.",
  "Several codes were sent already. Check your email.":
    'כבר נשלחו כמה קודים. יש לבדוק את הדוא"ל.',
  "Too many tries. Wait a few minutes and try again.":
    "יותר מדי ניסיונות. יש להמתין כמה דקות ולנסות שוב.",
  "Enter the code.": "יש להזין את הקוד.",
  "This CSV is too large to send in one batch.":
    "קובץ ה-CSV גדול מדי לשליחה באצווה אחת.",
  "This request was not valid JSON.": "הבקשה אינה JSON תקין.",
  "Invalid bulk send request.": "בקשת שליחה בכמות לא תקינה.",
  "Unable to send this template to many people.":
    "לא ניתן לשלוח את התבנית לאנשים רבים.",
  "Unable to delete this template.": "לא ניתן למחוק את התבנית.",
  "Unable to start an envelope from this template.":
    "לא ניתן להתחיל מעטפה מהתבנית.",
  "Unable to start the upload.": "לא ניתן להתחיל את ההעלאה.",
  "Send the file's SHA-256 value.": "יש לשלוח את ערך ה-SHA-256 של הקובץ.",
  "Get in touch with SignuDoc for support, privacy questions, accessibility requests, or legal inquiries.":
    "אפשר ליצור קשר עם SignuDoc בנושאי תמיכה, פרטיות, נגישות או פניות משפטיות.",
  "Contact | SignuDoc": "יצירת קשר | SignuDoc",
  "Use the form below for product support, privacy requests, accessibility accommodations, legal notices, or questions about a document sent through SignuDoc.":
    "אפשר להשתמש בטופס שלהלן לתמיכה במוצר, בקשות פרטיות, התאמות נגישות, הודעות משפטיות או שאלות על מסמך שנשלח דרך SignuDoc.",
  "Download link expired": "קישור ההורדה פג תוקף",
  "Download links work for a limited time. You can have new ones sent to the email address this document was sent to.":
    'קישורי הורדה פעילים לזמן מוגבל. אפשר לבקש קישורים חדשים לכתובת הדוא"ל שאליה נשלח המסמך.',
  "This download link has expired": "קישור ההורדה הזה פג תוקף",
  SignuDoc: "SignuDoc",
  "Create the administrator account for this site.":
    "יצירת חשבון מנהל מערכת לאתר.",
  "Set up": "הגדרה",
  "Verify your email before logging in. Check your inbox for a fresh link.":
    'יש לאמת את כתובת הדוא"ל לפני ההתחברות. קישור חדש מחכה בתיבת הדואר.',
  "This reset link is invalid or has expired.":
    "קישור האיפוס אינו תקין או שתוקפו פג.",
  "Enter a valid email address": 'יש להזין כתובת דוא"ל תקינה',
  "Enter your password": "יש להזין סיסמה",
  "Too many wrong passwords. Try again in 15 minutes.":
    "יותר מדי סיסמאות שגויות. אפשר לנסות שוב בעוד 15 דקות.",
  "Invalid email or password. Please try again.":
    'דוא"ל או סיסמה שגויים. אפשר לנסות שוב.',
  "We couldn't send the reset link. Please try again.":
    "לא הצלחנו לשלוח את קישור האיפוס. אפשר לנסות שוב.",
  "Check your email for a reset link.": 'קישור לאיפוס נשלח לדוא"ל.',
  "We couldn't resend the verification email.":
    'לא הצלחנו לשלוח שוב את דוא"ל האימות.',
  "Verification email sent. Check your inbox.":
    'דוא"ל האימות נשלח. יש לבדוק את תיבת הדואר.',
  "Log in": "התחברות",
  "Welcome back": "ברוכים השבים",
  or: "או",
  Email: 'דוא"ל',
  "Logging in...": "מתחבר...",
  "Sending...": "שולח...",
  "Resend verification email": 'שליחה חוזרת של דוא"ל האימות',
  "Sign in with a password instead": "התחברות עם סיסמה במקום זאת",
  "Forgot your password?": "שכחת את הסיסמה?",
  "Don't have an account?": "אין לך חשבון?",
  "Sign up": "הרשמה",
  "Reset your password": "איפוס סיסמה",
  "Enter the email address associated with your account and we'll send you a reset link.":
    'יש להזין את כתובת הדוא"ל של החשבון ונשלח קישור לאיפוס.',
  "Send reset link": "שליחת קישור לאיפוס",
  "Your password has been reset. Log in with your new password.":
    "הסיסמה אופסה. אפשר להתחבר עם הסיסמה החדשה.",
  "Reset password": "איפוס הסיסמה",
  "Create a new password": "יצירת סיסמה חדשה",
  "New password": "סיסמה חדשה",
  "Updating password...": "מעדכן סיסמה...",
  "Update password": "עדכון הסיסמה",
  "Enter the 6-digit code your authenticator app shows.":
    "יש להזין את הקוד בן 6 הספרות שמוצג באפליקציית האימות.",
  "Enter one of your backup codes.": "יש להזין אחד מקודי הגיבוי.",
  "That code is not right. Check the time on your phone and try the newest code.":
    "הקוד שגוי. כדאי לבדוק את השעה בטלפון ולנסות את הקוד העדכני ביותר.",
  "That backup code is not right, or it was used before.":
    "קוד הגיבוי שגוי או שכבר נעשה בו שימוש.",
  "Too many wrong codes. Two-step sign-in is locked for 15 minutes.":
    "יותר מדי קודים שגויים. האימות הדו-שלבי נעול ל-15 דקות.",
  "Too many wrong codes. Log in again to get a new try.":
    "יותר מדי קודים שגויים. יש להתחבר מחדש כדי לנסות שוב.",
  "That took too long. Log in again.": "עבר יותר מדי זמן. יש להתחבר מחדש.",
  "Two-step sign-in": "אימות דו-שלבי",
  "Enter a backup code": "הזנת קוד גיבוי",
  "Enter your code": "הזנת הקוד",
  "Each backup code works once.": "כל קוד גיבוי תקף לשימוש חד-פעמי.",
  "Open your authenticator app and enter the 6-digit code it shows.":
    "יש לפתוח את אפליקציית האימות ולהזין את הקוד בן 6 הספרות שמוצג בה.",
  "Backup code": "קוד גיבוי",
  "Checking...": "בודק...",
  "Use a code from your app instead": "שימוש בקוד מהאפליקציה",
  "Lost your phone? Use a backup code": "הטלפון אבד? שימוש בקוד גיבוי",
  "Check your email to verify your sender account.":
    'יש לבדוק את הדוא"ל כדי לאמת את חשבון השולח.',
  "Your account is created, but this site can't send email yet, so the email that verifies your address couldn't be sent. Ask an administrator to finish email setup in Settings, Organization. Once it's set up, log in and the verification email will be sent.":
    'החשבון נוצר, אך האתר עדיין לא יכול לשלוח דוא"ל, ולכן לא נשלח דוא"ל לאימות הכתובת. יש לפנות למנהל המערכת כדי להשלים את הגדרת הדוא"ל בהגדרות, ארגון. לאחר ההגדרה, אחרי התחברות יישלח דוא"ל האימות.',
  "Create account": "יצירת חשבון",
  "Create your account": "יצירת החשבון",
  "Full name": "שם מלא",
  "Jane Smith": "ישראל ישראלי",
  "Enter a password": "יש להזין סיסמה",
  "Go to log in": "מעבר להתחברות",
  "Creating account...": "יוצר חשבון...",
  "Already have an account?": "כבר יש לך חשבון?",
  "Sign-up is closed": "ההרשמה סגורה",
  "New accounts are not being accepted on this site. If you were sent a document to sign, use the link in that email. You do not need an account.":
    'האתר אינו מקבל חשבונות חדשים. מי שקיבלו מסמך לחתימה יכולים להשתמש בקישור שבדוא"ל. אין צורך בחשבון.',
  "Enter your full name": "יש להזין שם מלא",
  "New accounts are not being accepted.": "האתר אינו מקבל חשבונות חדשים.",
  "This email is already registered": 'כתובת הדוא"ל כבר רשומה',
  "Continue with {name}": "המשך עם {name}",
  "One more step": "עוד צעד אחד",
  "Set up two-step sign-in": "הגדרת אימות דו-שלבי",
  "Your organization requires two-step sign-in on":
    "הארגון מחייב אימות דו-שלבי ב-",
  ". Set it up for": ". יש להגדיר אותו עבור",
  "to continue. It takes about a minute with an authenticator app on your phone.":
    "כדי להמשיך. זה לוקח כדקה עם אפליקציית אימות בטלפון.",
  "Sign out": "התנתקות",
  "Enter your name": "יש להזין שם",
  "Message must be 5000 characters or fewer":
    "ההודעה יכולה להכיל עד 5000 תווים",
  "Enter a message": "יש להזין הודעה",
  "Your message was sent. We’ll follow up at {email} if we need more detail.":
    "ההודעה נשלחה. ניצור קשר בכתובת {email} אם יידרשו פרטים נוספים.",
  Company: "חברה",
  "Your name": "שם",
  Message: "הודעה",
  "Tell us what you need, and include any account email, sender name, document title, or link that helps us identify the request.":
    'אפשר לפרט מה נדרש, ולצרף כתובת דוא"ל של החשבון, שם השולח, כותרת המסמך או קישור שיעזרו לנו לזהות את הפנייה.',
  "Send message": "שליחת הודעה",
  "Everyone's": "של כולם",
  Mine: "שלי",
  "My team": "הצוות שלי",
  "Track drafts, sent envelopes, and completed agreements in one place.":
    "מעקב אחר טיוטות, מעטפות שנשלחו והסכמים שהושלמו במקום אחד.",
  Completed: "הושלמו",
  Declined: "נדחו",
  Draft: "טיוטה",
  Sent: "נשלחו",
  Voided: "בוטלו",
  "New envelope": "מעטפה חדשה",
  "Every envelope in your organization, whoever sent it.":
    "כל המעטפות בארגון, בלי קשר למי ששלח.",
  "Your envelopes, and the ones your teammates have sent.":
    "המעטפות שלך ואלה ששלחו חברי הצוות.",
  "All envelopes": "כל המעטפות",
  "Team envelopes": "מעטפות הצוות",
  Documents: "מסמכים",
  "Whose envelopes": "מעטפות של",
  "Filter documents": "סינון מסמכים",
  "Search by title or email...": 'חיפוש לפי כותרת או דוא"ל...',
  Showing: "מוצגות",
  of: "מתוך",
  envelopes: "מעטפות",
  Pages: "עמודים",
  Newer: "חדשות יותר",
  Older: "ישנות יותר",
  "We couldn't load your documents. Please try again.":
    "לא הצלחנו לטעון את המסמכים. אפשר לנסות שוב.",
  Retry: "ניסיון חוזר",
  "Sent by": "נשלח על ידי",
  "Status: {value}": "סטטוס: {value}",
  Expired: "פג תוקף",
  Created: "נוצר",
  "Upload a PDF": "העלאת PDF",
  "No documents match your search": "אין מסמכים שתואמים את החיפוש",
  "Try a different title, signer email, or status filter.":
    'אפשר לנסות כותרת, דוא"ל חותם או מסנן סטטוס אחרים.',
  "Reset filters": "איפוס מסננים",
  "No envelopes yet": "אין מעטפות עדיין",
  "Nobody in your organization has started an envelope.":
    "אף אחד בארגון עדיין לא התחיל מעטפה.",
  "No documents yet": "אין מסמכים עדיין",
  "Upload a PDF and send it for signatures in minutes.":
    "אפשר להעלות PDF ולשלוח אותו לחתימה תוך דקות.",
  "New links are on their way to": "קישורים חדשים בדרך אל",
  "Email me new download links": 'שליחת קישורי הורדה חדשים לדוא"ל',
  Pending: "ממתין",
  Signed: "חתם",
  Waiting: "בהמתנה",
  "Couldn't load this envelope. Please try again.":
    "לא הצלחנו לטעון את המעטפה. אפשר לנסות שוב.",
  "Couldn't load this envelope": "לא הצלחנו לטעון את המעטפה",
  "Back to documents": "חזרה למסמכים",
  "We couldn't find this envelope, or you no longer have access to it.":
    "לא מצאנו את המעטפה, או שאין לך עוד גישה אליה.",
  Unavailable: "לא זמין",
  "This envelope is unavailable": "המעטפה אינה זמינה",
  "You can send another reminder after {nextAvailableAtLabel}.":
    "אפשר לשלוח תזכורת נוספת אחרי {nextAvailableAtLabel}.",
  "Unable to send a reminder right now.": "לא ניתן לשלוח תזכורת כרגע.",
  "Unable to delete this draft.": "לא ניתן למחוק את הטיוטה.",
  "Could not reach the server. Reload the page to see whether the deletion was scheduled.":
    "לא ניתן להתחבר לשרת. יש לרענן את העמוד כדי לראות אם המחיקה תוזמנה.",
  "Could not reach the server. Reload the page to see whether the deletion was cancelled.":
    "לא ניתן להתחבר לשרת. יש לרענן את העמוד כדי לראות אם המחיקה בוטלה.",
  "View {title} (opens in a new tab)": "פתיחת {title} (נפתח בלשונית חדשה)",
  "View document": "צפייה במסמך",
  "Delete draft": "מחיקת טיוטה",
  "Continue editing": "המשך עריכה",
  "Void envelope": "ביטול המעטפה",
  "Send reminder": "שליחת תזכורת",
  "Download certificate": "הורדת תעודה",
  "Copy to new draft": "העתקה לטיוטה חדשה",
  "Export audit trail": "ייצוא יומן ביקורת",
  "Cancel deletion": "ביטול המחיקה",
  "Delete envelope": "מחיקת המעטפה",
  "Scheduled to be deleted on": "מתוזמנת למחיקה בתאריך",
  "An administrator ({requestedByEmail}) asked for it. Download the signed PDF and the certificate before then if you need to keep them.":
    "מנהל מערכת ({requestedByEmail}) ביקש זאת. אם צריך לשמור את ה-PDF החתום ואת התעודה, יש להוריד אותם לפני כן.",
  "Reason:": "סיבה:",
  "Set a new deadline": "קביעת מועד אחרון חדש",
  "Change deadline": "שינוי מועד אחרון",
  "Change reminders": "שינוי תזכורות",
  "Saved as the template “": "נשמר כתבנית “",
  "View templates": "צפייה בתבניות",
  "Send this kind of document often? Keep its fields and signing order as a template.":
    "שולחים לעיתים קרובות סוג כזה של מסמך? אפשר לשמור את השדות וסדר החתימה כתבנית.",
  "Save as template": "שמירה כתבנית",
  Signers: "חותמים",
  total: "בסך הכול",
  Approved: "אושר",
  Rejected: "נדחה",
  Change: "שינוי",
  "Receives a copy": "מקבל עותק",
  Timeline: "ציר זמן",
  events: "אירועים",
  "This draft has not been sent yet.": "הטיוטה עדיין לא נשלחה.",
  "Deleting it will permanently remove the draft and its placed fields.":
    "מחיקה תסיר לצמיתות את הטיוטה ואת השדות שהוצבו בה.",
  "Delete this draft?": "למחוק את הטיוטה?",
  "Schedule deletion": "תזמון מחיקה",
  "The envelope, its signed PDF, its certificate and its audit trail will be deleted for good in 14 days. Download links already sent to signers will stop working then.":
    "המעטפה, ה-PDF החתום, התעודה ויומן הביקורת יימחקו לצמיתות בעוד 14 ימים. קישורי הורדה שכבר נשלחו לחותמים יפסיקו לעבוד אז.",
  "Its sender is emailed now, with a link to download what they need to keep.":
    'השולח מקבל דוא"ל עכשיו, עם קישור להורדת מה שצריך לשמור.',
  "Until then any administrator can cancel. The install's audit log records the request, and the deletion with the document's fingerprints.":
    "עד אז כל מנהל מערכת יכול לבטל. יומן הביקורת של ההתקנה מתעד את הבקשה ואת המחיקה, יחד עם טביעות האצבע של המסמך.",
  "Schedule this envelope for deletion?": "לתזמן את המעטפה למחיקה?",
  "Reason (required)": "סיבה (חובה)",
  "Kept in the install's audit log.": "נשמר ביומן הביקורת של ההתקנה.",
  "The envelope stays as it is and will not be deleted.":
    "המעטפה נשארת כמות שהיא ולא תימחק.",
  "If its sender was told it would be deleted, they are told it will not.":
    "אם השולח קיבל הודעה שהיא תימחק, הוא יקבל הודעה שהיא לא תימחק.",
  "Cancel this deletion?": "לבטל את המחיקה?",
  "This will cancel the signing process.": "הפעולה תבטל את תהליך החתימה.",
  "Signers who were sent the envelope, including those who already signed, will be told it was voided.":
    "חותמים שנשלחה אליהם המעטפה, כולל מי שכבר חתמו, יקבלו הודעה שהיא בוטלה.",
  "This action cannot be undone.": "לא ניתן לבטל פעולה זו.",
  "Void this envelope?": "לבטל את המעטפה?",
  "Kept in the envelope's audit trail.": "נשמר ביומן הביקורת של המעטפה.",
  "Copy to a new draft": "העתקה לטיוטה חדשה",
  "This starts a new draft with the same document, the same people and the same fields. Nothing that was filled in is copied.":
    "זה פותח טיוטה חדשה עם אותו מסמך, אותם אנשים ואותם שדות. שום דבר ממה שמולא לא מועתק.",
  "Access codes are not copied: they are stored hashed, so they cannot be brought across. You can set new ones before sending.":
    "קודי גישה לא מועתקים: הם נשמרים בהצפנה חד-כיוונית ולכן אי אפשר להעביר אותם. אפשר להגדיר קודים חדשים לפני השליחה.",
  "Nobody is emailed, and this envelope is left as it is.":
    'לא נשלח דוא"ל לאף אחד, והמעטפה נשארת כמות שהיא.',
  "Copying...": "מעתיק...",
  "Change the deadline": "שינוי המועד האחרון",
  "Signing deadline": "מועד אחרון לחתימה",
  "days from now": "ימים מעכשיו",
  "Saving...": "שומר...",
  "Save deadline": "שמירת המועד האחרון",
  "Automatic reminders": "תזכורות אוטומטיות",
  "A reminder goes to the signer whose turn it is when they have not heard from you for this long. Reminders stop once everyone has signed or the deadline passes.":
    "תזכורת נשלחת לחותם שתורו הגיע אם לא שמע מכם במשך פרק הזמן הזה. התזכורות נפסקות כשכולם חתמו או כשהמועד האחרון עבר.",
  "Send a reminder": "שליחת תזכורת",
  "Save reminders": "שמירת תזכורות",
  "Correct this signer": "תיקון פרטי החותם",
  "The signing link already sent to this person will stop working. If it is their turn, a new invitation goes to the corrected address.":
    "קישור החתימה ששלחנו לאדם הזה יפסיק לעבוד. אם תורו הגיע, הזמנה חדשה תישלח לכתובת המתוקנת.",
  Save: "שמירה",
  "Resize {label} field from {corner}":
    "שינוי גודל של שדה {label} מהפינה {corner}",
  "Rendered PDF page {pageNumber}": "עמוד PDF מעובד {pageNumber}",
  "We couldn't render this PDF page.": "לא הצלחנו להציג את עמוד ה-PDF הזה.",
  "Rendering document page...": "מעבד את עמוד המסמך...",
  "Reload the page or try this draft again in a moment.":
    "אפשר לרענן את העמוד או לנסות שוב את הטיוטה בעוד רגע.",
  "Preparing the source PDF so placed fields stay aligned with the stored page size.":
    "מכין את ה-PDF המקורי כדי שהשדות שהוצבו יישארו מיושרים לגודל העמוד השמור.",
  "Radio button": "לחצן רדיו",
  "Add a signer first": "יש להוסיף חותם קודם",
  "This document has only approvers, and approvers have no fields to place.":
    "במסמך הזה יש רק מאשרים, ולמאשרים אין שדות להצבה.",
  "Back to recipients": "חזרה לנמענים",
  "Couldn't load this document": "לא הצלחנו לטעון את המסמך",
  "Your changes could not be saved. Try again.":
    "לא ניתן היה לשמור את השינויים. אפשר לנסות שוב.",
  Fields: "שדות",
  "Document page": "עמוד המסמך",
  "Page {activePage} of {pageCount}": "עמוד {activePage} מתוך {pageCount}",
  "Selected signer": "חותם נבחר",
  "Open field tools": "פתיחת כלי השדות",
  "Place {label} on page {activePage}": "הצבת {label} בעמוד {activePage}",
  Place: "הצבת",
  "on the document page": "בעמוד המסמך",
  "No fields placed yet": "עדיין לא הוצבו שדות",
  "Pick a field, then click the page to place it for the selected signer.":
    "יש לבחור שדה ואז ללחוץ על העמוד כדי למקם אותו עבור החותם שנבחר.",
  "Radio button: {label}": "לחצן רדיו: {label}",
  "Ready to place": "מוכן להצבה",
  "Click the page to place": "יש ללחוץ על העמוד כדי למקם",
  for: "עבור",
  Inspector: "מפקח",
  "Close field tools": "סגירת כלי השדות",
  "Field tools": "כלי שדות",
  Done: "סיום",
  Placing: "מציב",
  field: "שדה",
  placed: "הוצבו",
  "Signature ready": "החתימה מוכנה",
  "Signature needed": "נדרשת חתימה",
  "No field selected": "לא נבחר שדה",
  "Click the document to place {value} for {name}.":
    "יש ללחוץ על המסמך כדי למקם {value} עבור {name}.",
  "Select a field on the page to edit its settings, or choose a field tool on the left to place a new one.":
    "יש לבחור שדה בעמוד כדי לערוך את ההגדרות שלו, או לבחור כלי שדה מימין כדי למקם שדה חדש.",
  "Placing {value}": "מציב {value}",
  "New fields will be assigned here": "שדות חדשים יוקצו לכאן",
  "Save failed": "השמירה נכשלה",
  Saved: "נשמר",
  "Field settings": "הגדרות השדה",
  "Assigned to": "מוקצה ל",
  Choices: "אפשרויות",
  "Yes\nNo\nNot sure": "כן\nלא\nלא בטוח",
  "One choice per line. Add at least two.":
    "אפשרות אחת בכל שורה. יש להוסיף לפחות שתיים.",
  "One choice per line. {optionCount} of up to {MAX_FIELD_OPTIONS}. The signer picks one.":
    "אפשרות אחת בכל שורה. {optionCount} מתוך עד {MAX_FIELD_OPTIONS}. החותם בוחר אחת.",
  "What this button means": "מה הלחצן הזה מייצג",
  Yes: "כן",
  "A radio button needs at least one more in its group.":
    "ללחצן רדיו נדרש לפחות לחצן נוסף אחד בקבוצה שלו.",
  "+ Add a button to this group": "+ הוספת לחצן לקבוצה",
  "Required (whole group)": "חובה (כל הקבוצה)",
  Delete: "מחיקה",
  "Option 1": "אפשרות 1",
  "Option {value}": "אפשרות {value}",
  Upload: "העלאה",
  "Place fields": "הצבת שדות",
  Review: "סקירה",
  "Failed to send. Please try again.": "השליחה נכשלה. אפשר לנסות שוב.",
  "Advanced electronic signatures through {providerName}":
    "חתימות אלקטרוניות מתקדמות דרך {providerName}",
  "Qualified electronic signatures through {providerName}":
    "חתימות אלקטרוניות מוכשרות דרך {providerName}",
  "SignuDoc signatures": "חתימות SignuDoc",
  "Envelope sent. {firstSignerName} has been notified.":
    "המעטפה נשלחה. {firstSignerName} קיבל הודעה.",
  "Signer 1": "חותם 1",
  "Step 4 of 4 - Review and send": "שלב 4 מתוך 4 - סקירה ושליחה",
  "We couldn't load this draft summary. Try again after checking the earlier steps.":
    "לא הצלחנו לטעון את סיכום הטיוטה. אפשר לנסות שוב אחרי בדיקת השלבים הקודמים.",
  "Couldn't load the review summary": "לא הצלחנו לטעון את סיכום הסקירה",
  "Back to prepare": "חזרה להכנה",
  "Add signers and place fields before you review the final summary for this envelope.":
    "יש להוסיף חותמים ולהציב שדות לפני סקירת הסיכום הסופי של המעטפה.",
  "Incomplete draft": "טיוטה לא שלמה",
  "Nothing to review yet": "אין מה לסקור עדיין",
  "Opening the envelope detail view...": "פותח את תצוגת פרטי המעטפה...",
  Document: "מסמך",
  "pages -": "עמודים -",
  "Signing order": "סדר חתימה",
  Signer: "חותם",
  "Approves or rejects the document. No fields.":
    "מאשר או דוחה את המסמך. ללא שדות.",
  "Copies when everyone has signed": "עותקים כשכולם חתמו",
  "After you send, everyone numbered 1 receives an email with a link to sign. Signers with the same number sign at the same time, and the next number is invited once they have all signed.":
    'אחרי השליחה, כל מי שמספרם 1 מקבלים דוא"ל עם קישור לחתימה. חותמים עם אותו מספר חותמים באותו זמן, והמספר הבא מוזמן אחרי שכולם חתמו.',
  "After you send, Signer 1 will receive an email with a link to sign. Each signer is notified in order after the previous signer completes.":
    'אחרי השליחה, חותם 1 יקבל דוא"ל עם קישור לחתימה. כל חותם מקבל הודעה לפי הסדר, אחרי שהקודם השלים.',
  days: "ימים",
  "Signing links stop working at the deadline. Reminders go to the signer whose turn it is until they sign. You can change both later from the envelope.":
    "קישורי החתימה מפסיקים לעבוד במועד האחרון. תזכורות נשלחות לחותם שתורו הגיע עד שיחתום. אפשר לשנות את שני הערכים אחר כך מהמעטפה.",
  "Signature type": "סוג חתימה",
  "Signers sign here, and the finished PDF is sealed by this install.":
    "החותמים חותמים כאן, וה-PDF הסופי נחתם בחותמת של ההתקנה הזו.",
  "Each signer proves who they are at {name} and signs with a certificate in their own name. {value}Which type a document needs is a legal question; this is not legal advice.":
    "כל חותם מזהה את עצמו ב-{name} וחותם עם תעודה על שמו. {value}איזה סוג נדרש למסמך היא שאלה משפטית; זה אינו ייעוץ משפטי.",
  "These signatures are added one after another, so signers cannot sign at the same time. Give each signer their own step, or choose SignuDoc signatures.":
    "החתימות האלה מתווספות זו אחר זו, ולכן חותמים לא יכולים לחתום באותו זמן. יש לתת לכל חותם שלב משלו, או לבחור חתימות SignuDoc.",
  "← Back": "→ חזרה",
  "Send envelope": "שליחת המעטפה",
  "Send this envelope?": "לשלוח את המעטפה?",
  '" will be sent to': '" יישלח אל',
  "The first {firstLabel} ({firstSignerName}) will be notified immediately.":
    "ה{firstLabel} הראשון ({firstSignerName}) יקבל הודעה מיד.",
  "The request expires in": "תוקף הבקשה יפוג בעוד",
  "days.": "ימים.",
  "Signature type:": "סוג החתימה:",
  ". It cannot be changed once the envelope is sent.":
    ". אי אפשר לשנות אותו אחרי שליחת המעטפה.",
  "By sending, you confirm this document is an ordinary business agreement and not a will, court order, legally required consumer disclosure, or other":
    "בשליחה, מאשרים שהמסמך הוא הסכם עסקי רגיל ואינו צוואה, צו בית משפט, גילוי נאות לצרכן הנדרש בחוק או",
  "document that cannot be signed electronically":
    "מסמך אחר שאי אפשר לחתום עליו באופן אלקטרוני",
  "Send now": "שליחה עכשיו",
  "No fields placed yet (0 fields)": "עדיין לא הוצבו שדות (0 שדות)",
  "No extra check": "ללא בדיקה נוספת",
  "Email them a one-time code when they open the link":
    'שליחת קוד חד-פעמי בדוא"ל כשהקישור נפתח',
  "Ask for an access code you give them yourself":
    "בקשת קוד גישה שנמסר להם ישירות",
  "Name is required": "שם הוא שדה חובה",
  "Type the code you will give them": "יש להקליד את הקוד שיימסר להם",
  "Use 4 to 64 characters": "יש להשתמש ב-4 עד 64 תווים",
  "Signer {value}": "חותם {value}",
  "Receives the invitation immediately after send, and signs at the same time as the others in step 1.":
    "מקבל את ההזמנה מיד אחרי השליחה, וחותם באותו זמן עם האחרים בשלב 1.",
  "Receives the invitation immediately after send.":
    "מקבל את ההזמנה מיד אחרי השליחה.",
  "Signs at the same time as Signer {value}, once {previous} {finishes}.":
    "חותם באותו זמן עם חותם {value}, כש-{previous} {finishes}.",
  "Receives the document after {previous} {finishes}.":
    "מקבל את המסמך אחרי ש-{previous} {finishes}.",
  "Signer {order} role": "תפקיד חותם {order}",
  "Signs the document": "חותם על המסמך",
  "Approves or rejects it (no fields)": "מאשר או דוחה אותו (ללא שדות)",
  "Sign at the same time as Signer": "חתימה באותו זמן עם חותם",
  "Move signer {order} earlier": "הקדמת חותם {order}",
  Earlier: "קודם",
  "Move signer {order} later": "דחיית חותם {order}",
  Later: "מאוחר",
  "Remove signer {order}": "הסרת חותם {order}",
  Remove: "הסרה",
  "Signer {order} name": "שם חותם {order}",
  "Signer {order} email": 'דוא"ל חותם {order}',
  "What this signature means": "משמעות החתימה",
  "Part 11 mode is on. The meaning is printed beside the signature with the signer's name and the time. The signer needs an account here with a confirmed email address, and an administrator must have confirmed who they are.":
    'מצב Part 11 פעיל. המשמעות מודפסת ליד החתימה עם שם החותם והשעה. החותם צריך חשבון כאן עם כתובת דוא"ל מאומתת, ומנהל מערכת צריך לאשר את זהותו.',
  "Signer {order} signature meaning": "משמעות חתימה של חותם {order}",
  "Choose a meaning": "בחירת משמעות",
  "Extra check before signing": "בדיקה נוספת לפני חתימה",
  "(optional)": "(אופציונלי)",
  "By default anyone holding the emailed link can sign. Pick a check when the signer's identity matters.":
    'כברירת מחדל כל מי שמחזיק בקישור שנשלח בדוא"ל יכול לחתום. כשחשוב לאמת זהות, אפשר לבחור בדיקה.',
  "This signer has both an emailed code and an access code, so they must pass both. Picking one option below removes the other.":
    'לחותם הזה יש גם קוד בדוא"ל וגם קוד גישה, ולכן עליו לעבור את שניהם. בחירה באחת האפשרויות שלהלן מסירה את האחרת.',
  "Signer {order} check: {label}": "בדיקת חותם {order}: {label}",
  "Access code you will give them yourself, for example by phone":
    "קוד גישה שתמסרו להם ישירות, למשל בטלפון",
  "Signer {order} access code": "קוד גישה של חותם {order}",
  "At least 4 characters": "לפחות 4 תווים",
  Copy: "עותק",
  "Remove copy recipient {position}": "הסרת נמען עותק {position}",
  "Copy recipient {position} name": "שם נמען עותק {position}",
  "Alex Jones": "ישראל ישראלי",
  "Copy recipient {position} email": 'דוא"ל נמען עותק {position}',
  "Signers {value} and {value2}": "חותמים {value} ו-{value2}",
  "Step 2 of 4 - Add signers": "שלב 2 מתוך 4 - הוספת חותמים",
  "We couldn't load this draft's signer list. Try again and confirm the upload step completed successfully.":
    "לא הצלחנו לטעון את רשימת החותמים של הטיוטה. אפשר לנסות שוב ולוודא ששלב ההעלאה הושלם.",
  "Couldn't load signer setup": "לא הצלחנו לטעון את הגדרת החותמים",
  "Signers will receive the document in this order.":
    "החותמים יקבלו את המסמך לפי הסדר הזה.",
  "Up to": "עד",
  "signers per document.": "חותמים בכל מסמך.",
  "In Part 11 mode each signer signs after the one before.":
    "במצב Part 11 כל חותם חותם אחרי הקודם.",
  "Signers who sign at the same time are invited together, and the next signer is invited once they have all signed.":
    "חותמים שחותמים באותו זמן מוזמנים יחד, והחותם הבא מוזמן אחרי שכולם חתמו.",
  "+ Add another signer": "+ הוספת חותם",
  "Maximum reached": "הגעת למקסימום",
  "Send a copy to": "שליחת עותק אל",
  "These people do not sign. They receive the finished document and its certificate once everyone has signed.":
    "האנשים האלה לא חותמים. הם מקבלים את המסמך הסופי ואת התעודה אחרי שכולם חתמו.",
  "+ Add a copy recipient": "+ הוספת נמען עותק",
  "Next →": "הבא ←",
  "Only PDF files are supported. Please upload a valid PDF.":
    "נתמכים רק קבצי PDF. יש להעלות PDF תקין.",
  "Start from a template": "התחלה מתבנית",
  "Step 1 of 4 - Upload document": "שלב 1 מתוך 4 - העלאת מסמך",
  "Envelope title": "כותרת המעטפה",
  "Document upload dropzone": "אזור העלאת מסמך",
  "Upload progress": "התקדמות ההעלאה",
  "Uploading...": "מעלה...",
  "Validating the PDF before you continue to signer setup.":
    "בודק את ה-PDF לפני המעבר להגדרת החותמים.",
  "Drag and drop your PDF here": "גוררים לכאן את ה-PDF",
  "click to browse": "לחיצה לעיון",
  "PDF only - 20 MB max": "PDF בלבד - עד 20MB",
  "Next ->": "הבא ←",
  "Upload PDF": "העלאת PDF",
  "Mar 15, 2026": "15 במרץ 2026",
  "Master Services Agreement": "הסכם שירותים מסגרת",
  "Sent to: counsel@oakline.example, finance@aster.example":
    "נשלח אל: counsel@oakline.example, finance@aster.example",
  "Mar 10, 2026": "10 במרץ 2026",
  "Independent Contractor Agreement": "הסכם קבלן עצמאי",
  "Waiting on: team@harbor.example": "ממתין ל: team@harbor.example",
  "Mar 8, 2026": "8 במרץ 2026",
  "NDA - Product Demo": "הסכם סודיות - הדגמת מוצר",
  "Voided on Mar 10, 2026": "בוטל ב-10 במרץ 2026",
  "Supplier Terms - Atlas": "תנאי ספק - אטלס",
  "Declined by: arivera@samplemail.example":
    "נדחה על ידי: arivera@samplemail.example",
  "Feb 27, 2026": "27 בפברואר 2026",
  "Offer Letter - A. Rivera": "מכתב הצעה - א. ריברה",
  "Go to dashboard": "מעבר ללוח הבקרה",
  "Start free": "התחלה בחינם",
  "Upload your PDF": "מעלים את ה-PDF",
  "Bring the contract you already wrote. No template rebuilding.":
    "מביאים את החוזה שכבר נכתב. בלי לבנות תבניות מחדש.",
  "Add signers": "מוסיפים חותמים",
  "Pick who signs first, second, third. Each person gets invited after the last one finishes.":
    "בוחרים מי חותם ראשון, שני ושלישי. כל אדם מוזמן אחרי שהקודם סיים.",
  "Drop signature, initials, date, text, and checkbox fields onto the page.":
    "מציבים בעמוד שדות חתימה, ראשי תיבות, תאריך, טקסט ותיבת סימון.",
  "Send and track": "שולחים ועוקבים",
  "Fire off a signing link. Nudge the slow ones. Download the final PDF.":
    "שולחים קישור לחתימה. מזכירים למי שמתעכב. מורידים את ה-PDF הסופי.",
  Price: "מחיר",
  "Free forever": "חינם לתמיד",
  "Per user, every month": "לכל משתמש, כל חודש",
  "Envelopes per month": "מעטפות בחודש",
  Unlimited: "ללא הגבלה",
  "Capped by plan": "מוגבל לפי התכנית",
  "Signers per document": "חותמים בכל מסמך",
  "Up to 25": "עד 25",
  "Varies by plan": "משתנה לפי תכנית",
  Reminders: "תזכורות",
  "Higher plans only": "בתכניות גבוהות בלבד",
  "Do signers need a SignuDoc account?": "האם חותמים צריכים חשבון SignuDoc?",
  "Nope. You sign in to send documents, but your signers just click a link and sign. No account, no friction.":
    "לא. נכנסים כדי לשלוח מסמכים, אבל החותמים פשוט לוחצים על קישור וחותמים. בלי חשבון, בלי טרחה.",
  "What field types can I place on a document?":
    "אילו סוגי שדות אפשר להציב במסמך?",
  "Signature, initials, date, text, and checkbox. Everything most documents need.":
    "חתימה, ראשי תיבות, תאריך, טקסט ותיבת סימון. כל מה שרוב המסמכים צריכים.",
  "Can I remind a signer if they are taking too long?":
    "אפשר להזכיר לחותם אם הוא מתעכב?",
  "Yes. Hit the remind button and they get a nudge. No need to resend the whole document.":
    "כן. לוחצים על כפתור התזכורת והחותם מקבל תזכורת. אין צורך לשלוח את כל המסמך שוב.",
  "What do I get when everyone finishes signing?":
    "מה מקבלים כשכולם סיימו לחתום?",
  "You get the final signed PDF plus a tamper-proof certificate. Download both in one click.":
    "מקבלים את ה-PDF החתום הסופי ותעודה חסינת שינויים. אפשר להוריד את שניהם בלחיצה אחת.",
  "Encrypted at rest and in transit": "מוצפן באחסון ובמעבר",
  "Documents are kept in private, encrypted storage. All connections use HTTPS with HSTS enforcement.":
    "המסמכים נשמרים באחסון פרטי ומוצפן. כל החיבורים משתמשים ב-HTTPS עם אכיפת HSTS.",
  "Complete audit trail": "יומן ביקורת מלא",
  "Every view, signature, and decline is logged with timestamps and IP addresses. Download the certificate PDF as proof.":
    "כל צפייה, חתימה וסירוב נרשמים עם חותמות זמן וכתובות IP. אפשר להוריד את תעודת ה-PDF כהוכחה.",
  "Secure signing links": "קישורי חתימה מאובטחים",
  "Each signer gets a unique cryptographic token. Links expire at the deadline the sender sets and can't be guessed or reused.":
    "כל חותם מקבל אסימון קריפטוגרפי ייחודי. הקישורים פגים במועד האחרון שהשולח קבע, ואי אפשר לנחש אותם או להשתמש בהם שוב.",
  "Open source": "קוד פתוח",
  "The entire codebase is public. Inspect the security model, audit the logic, or self-host on your own infrastructure.":
    "כל הקוד פומבי. אפשר לבדוק את מודל האבטחה, לבקר את הלוגיקה או להתקין באירוח עצמי על התשתית שלכם.",
  "Public navigation": "ניווט ציבורי",
  "Free e-signature software": "תוכנה חינמית לחתימה אלקטרונית",
  "Sign PDFs Online for Free.": "חותמים על PDF אונליין בחינם.",
  "No catch.": "בלי תנאים נסתרים.",
  "Upload a PDF, drop in signature fields, and send. That's it.":
    "מעלים PDF, מציבים שדות חתימה ושולחים. זה הכול.",
  "See how it works": "איך זה עובד",
  "How it works": "איך זה עובד",
  "Four steps. One signed document.": "ארבעה שלבים. מסמך חתום אחד.",
  "Upload a PDF, set the signing order, place fields, and hit send. Your signers don't even need an account.":
    "מעלים PDF, קובעים את סדר החתימה, מציבים שדות ושולחים. החותמים אפילו לא צריכים חשבון.",
  Security: "אבטחה",
  "Your documents stay safe.": "המסמכים שלכם נשארים בטוחים.",
  "Every PDF is encrypted, every action is logged, and every signing link is cryptographically secured. The code is open source so you can verify it yourself.":
    "כל PDF מוצפן, כל פעולה נרשמת וכל קישור לחתימה מאובטח קריפטוגרפית. הקוד פתוח ואפשר לאמת אותו בעצמכם.",
  Pricing: "תמחור",
  "Free beats $120 a year.": "חינם עדיף על 120 דולר בשנה.",
  "Everything below is included. Forever. For $0. See how that stacks up against a typical per-seat e-signature plan.":
    "כל מה שלהלן כלול. לתמיד. ב-0 דולר. הנה ההשוואה לתכנית חתימה אלקטרונית טיפוסית לפי משתמש.",
  "Your signers never need to create an account.":
    "החותמים שלכם אף פעם לא צריכים ליצור חשבון.",
  FAQ: "שאלות נפוצות",
  "Quick answers.": "תשובות קצרות.",
  "Send your next agreement. On us.": "שולחים את ההסכם הבא. עלינו.",
  "No credit card. No per-envelope fees. Just upload and send.":
    "בלי כרטיס אשראי. בלי תשלום לכל מעטפה. רק מעלים ושולחים.",
  "Free • no signer account required • up to 25 signers per document":
    "חינם • בלי חשבון לחותמים • עד 25 חותמים בכל מסמך",
  Feature: "תכונה",
  "Per-seat plans": "תכניות לפי משתמש",
  Included: "כלול",
  "Not included": "לא כלול",
  Workspace: "סביבת עבודה",
  "Account menu for {name}": "תפריט החשבון של {name}",
  Settings: "הגדרות",
  "Signing out...": "מתנתק...",
  "Email is not set up yet.": 'הדוא"ל עדיין לא הוגדר.',
  "Until it is, signers and new users will not receive messages from this site.":
    "עד שיוגדר, חותמים ומשתמשים חדשים לא יקבלו הודעות מהאתר הזה.",
  "Finish email setup": 'השלמת הגדרת הדוא"ל',
  Templates: "תבניות",
  "Last updated": "עודכן לאחרונה",
  "Open account menu": "פתיחת תפריט החשבון",
  Dashboard: "לוח בקרה",
  "Log out": "התנתקות",
  "Go to Dashboard": "מעבר ללוח הבקרה",
  "Go to Home": "מעבר לדף הבית",
  "Page not found": "העמוד לא נמצא",
  "The page you're looking for doesn't exist or has been moved.":
    "העמוד שחיפשת לא קיים או שהועבר.",
  Revoked: "בוטל",
  Stopped: "הופסק",
  Active: "פעיל",
  "API keys": "מפתחות API",
  "Let another app create and send envelopes through the":
    "מאפשרים לאפליקציה אחרת ליצור ולשלוח מעטפות דרך",
  "SignuDoc API": "SignuDoc API",
  ". A key acts as the administrator who made it: what it sends shows in their documents. Keys skip two-step sign-in, so keep them in the app's secret settings, never in a browser, and revoke one as soon as it may have leaked.":
    ". מפתח פועל בשם מנהל המערכת שיצר אותו: מה שהוא שולח מופיע במסמכים שלו. מפתחות מדלגים על אימות דו-שלבי, ולכן יש לשמור אותם בהגדרות הסוד של האפליקציה, לעולם לא בדפדפן, ולבטל מפתח מיד כשיש חשש שנחשף.",
  "For example: Billing app": "לדוגמה: אפליקציית חיוב",
  Access: "גישה",
  "Read and write": "קריאה וכתיבה",
  "Read only": "קריאה בלבד",
  Expires: "תפוגה",
  "In 30 days": "בעוד 30 ימים",
  "In 90 days": "בעוד 90 ימים",
  "In a year": "בעוד שנה",
  Never: "ללא",
  "Creating...": "יוצר...",
  "Create key": "יצירת מפתח",
  "Copy the key for": "יש להעתיק את המפתח של",
  "now. It is not shown again.": "עכשיו. הוא לא יוצג שוב.",
  Copied: "הועתק",
  "The keys could not be loaded. {listError}":
    "לא ניתן היה לטעון את המפתחות. {listError}",
  "The list may be out of date. {listError}":
    "ייתכן שהרשימה לא מעודכנת. {listError}",
  "No keys yet.": "אין מפתחות עדיין.",
  "Made by": "נוצר על ידי",
  on: "בתאריך",
  "Last used {lastUsed}.": "שימוש אחרון: {lastUsed}.",
  "Not used yet.": "עדיין לא נעשה בו שימוש.",
  "is closing their account, so apps using this key are turned away. It is deleted with the account.":
    "סוגר את החשבון שלו, ולכן אפליקציות שמשתמשות במפתח הזה נדחות. המפתח יימחק יחד עם החשבון.",
  "Revoke this key? It can never be used again.":
    "לבטל את המפתח? אי אפשר להשתמש בו שוב לעולם.",
  "Revoke this key? Apps using it stop working at once.":
    "לבטל את המפתח? אפליקציות שמשתמשות בו יפסיקו לעבוד מיד.",
  "Revoking...": "מבטל...",
  Revoke: "ביטול",
  "Revoke {name}": "ביטול {name}",
  "The logo must be a PNG, JPEG or WebP image.":
    "הלוגו חייב להיות תמונת PNG, JPEG או WebP.",
  "Logo and color": "לוגו וצבע",
  "Optional. Your logo goes in the header of this site, on the pages signers see and at the top of emails. Your color is used for buttons and links.":
    'אופציונלי. הלוגו מופיע בכותרת האתר, בעמודים שהחותמים רואים ובראש הודעות הדוא"ל. הצבע משמש לכפתורים ולקישורים.',
  Logo: "לוגו",
  "No logo yet. The header shows your organization’s name.":
    "אין לוגו עדיין. הכותרת מציגה את שם הארגון.",
  "Logo image": "תמונת לוגו",
  "Replace logo": "החלפת לוגו",
  "Upload a logo": "העלאת לוגו",
  "Removing...": "מסיר...",
  "Remove logo": "הסרת לוגו",
  "PNG, JPEG or WebP, up to 512 KB. A wide logo on a transparent background works best. It is saved as soon as you choose it.":
    "PNG, JPEG או WebP, עד 512KB. לוגו רחב על רקע שקוף עובד הכי טוב. הוא נשמר מיד עם הבחירה.",
  "Brand color": "צבע מותג",
  "Color picker": "בורר צבעים",
  "Use the default": "שימוש בברירת המחדל",
  Button: "כפתור",
  Status: "סטטוס",
  Link: "קישור",
  "This color is too light for white text to be read on it, so a darker shade of it is used.":
    "הצבע הזה בהיר מדי לטקסט לבן, ולכן נעשה שימוש בגוון כהה יותר שלו.",
  "Six letters and digits, such as #1a73e8. Leave empty for the default. Saved with the button below.":
    "שש אותיות וספרות, כמו #1a73e8. אפשר להשאיר ריק לברירת המחדל. נשמר עם הכפתור שלהלן.",
  "Embedded signing": "חתימה מוטמעת",
  "Let an app show the signing page inside its own site, for envelopes it sends through the API with":
    "מאפשרים לאפליקציה להציג את דף החתימה בתוך האתר שלה, עבור מעטפות שהיא שולחת דרך ה-API עם",
  "embedded delivery": "משלוח מוטמע",
  ". No invitations are emailed for those: the app signs the person in and says who they are, so list only sites you trust. Every other page of SignuDoc stays impossible to frame.":
    '. לא נשלחות הזמנות בדוא"ל עבור המעטפות האלה: האפליקציה מחברת את האדם ואומרת מי הוא, ולכן יש לרשום רק אתרים מהימנים. כל שאר עמודי SignuDoc נשארים בלתי ניתנים להטמעה.',
  Site: "אתר",
  "Adding...": "מוסיף...",
  "Allow site": "הרשאת אתר",
  "The allowed sites could not be loaded. {listError}":
    "לא ניתן היה לטעון את האתרים המורשים. {listError}",
  "No sites yet, so embedded signing is off.":
    "אין אתרים עדיין, ולכן חתימה מוטמעת כבויה.",
  "Sites allowed to embed signing": "אתרים המורשים להטמיע חתימה",
  "Remove {origin}": "הסרת {origin}",
  "Only people whose email address is at one of your domains can create an account.":
    'רק אנשים שכתובת הדוא"ל שלהם באחד הדומיינים שלך יכולים ליצור חשבון.',
  "People at my organization": "אנשים בארגון שלי",
  "Nobody new can create an account.": "אף אחד חדש לא יכול ליצור חשבון.",
  Nobody: "אף אחד",
  "Anyone who finds this site can create an account.":
    "כל מי שמוצא את האתר הזה יכול ליצור חשבון.",
  Anyone: "כל אחד",
  "Organization settings saved.": "הגדרות הארגון נשמרו.",
  Administrator: "מנהל מערכת",
  Organization: "ארגון",
  "These settings apply to everyone who uses this site. Only you, the administrator, can see and change them.":
    "ההגדרות האלה חלות על כל מי שמשתמש באתר. רק מנהלי המערכת יכולים לראות ולשנות אותן.",
  "Organization name": "שם הארגון",
  "Who can create an account": "מי יכול ליצור חשבון",
  "Part 11 mode is on, so this covers signers too. A Part 11 envelope goes only to someone with an account here whose identity an administrator has confirmed under People, so choose a rule that lets the people you send to create one.":
    "מצב Part 11 פעיל, ולכן זה חל גם על חותמים. מעטפת Part 11 נשלחת רק למי שיש לו חשבון כאן ושמנהל מערכת אישר את זהותו תחת אנשים, ולכן יש לבחור כלל שמאפשר לאנשים שאליהם שולחים ליצור חשבון.",
  "This is about people who send documents. People who are sent a document to sign don't need an account.":
    "הכוונה לאנשים ששולחים מסמכים. מי שנשלח אליו מסמך לחתימה לא צריך חשבון.",
  "Email domains": 'דומייני דוא"ל',
  "Email addresses": 'כתובות דוא"ל',
  "Set by the RESEND_FROM_EMAIL environment variable.":
    "נקבע על ידי משתנה הסביבה RESEND_FROM_EMAIL.",
  "The address emails come from, at a domain you own. A subdomain such as notifications@sign.yourcompany.com keeps this site's mail apart from your everyday email.":
    'הכתובת שממנה נשלחים הדוא"לים, בדומיין שבבעלותכם. תת-דומיין כמו notifications@sign.yourcompany.com מפריד את הדואר של האתר מהדוא"ל היומיומי.',
  "Send email from": 'שליחת דוא"ל מהכתובת',
  "Set by the SUPPORT_EMAIL environment variable.":
    "נקבע על ידי משתנה הסביבה SUPPORT_EMAIL.",
  "Where replies and questions from signers go.":
    "לאן מגיעות תשובות ושאלות מחותמים.",
  "Support address": "כתובת תמיכה",
  "Your terms and privacy policy": "תנאי השימוש ומדיניות הפרטיות שלכם",
  "Optional. Links to pages on your own website, shown in the footer of this site and of its emails.":
    'אופציונלי. קישורים לעמודים באתר שלכם, שמוצגים בתחתית האתר והדוא"לים.',
  "Terms link": "קישור לתנאי השימוש",
  "Privacy policy link": "קישור למדיניות הפרטיות",
  "Without a privacy policy link, signers see":
    "בלי קישור למדיניות פרטיות, החותמים רואים",
  "a notice built from these settings": "הודעה שנבנית מההגדרות האלה",
  ". Check that it is right for your organization.":
    ". יש לוודא שהיא מתאימה לארגון.",
  "What signers agree to before signing": "מה החותמים מסכימים לו לפני החתימה",
  "Optional. Signers read this and tick a box to agree to use electronic records and signatures before they sign. Leave it empty to use the standard text, or press “Start from the standard text” to edit it. The words each signer saw are kept with their record.":
    'אופציונלי. החותמים קוראים את זה ומסמנים תיבה כדי להסכים לשימוש ברשומות וחתימות אלקטרוניות לפני החתימה. אפשר להשאיר ריק לשימוש בנוסח הרגיל, או ללחוץ על "התחלה מהנוסח הרגיל" כדי לערוך אותו. המילים שכל חותם ראה נשמרות ברשומה שלו.',
  "Disclosure text": "נוסח הגילוי",
  "Standard text": "נוסח רגיל",
  "Separate paragraphs with a blank line. Start a line with ## and a space to make a heading. Write":
    "מפרידים פסקאות בשורה ריקה. שורה שמתחילה ב-## ורווח היא כותרת. יש לכתוב",
  "where the sender's name goes and": "במקום שבו יופיע שם השולח, ו",
  "where the address to write to goes.": "במקום שבו תופיע כתובת הפנייה.",
  "Start from the standard text": "התחלה מהנוסח הרגיל",
  "Use the standard text": "שימוש בנוסח הרגיל",
  "How long to keep finished documents": "כמה זמן לשמור מסמכים שהושלמו",
  "Optional. After this many days a completed, declined or voided envelope is deleted with its audit trail. Its sender is emailed 30 days before. Leave empty to keep them until someone deletes them. Many records must be kept for years, so check what applies to you before setting this.":
    'אופציונלי. אחרי מספר הימים הזה מעטפה שהושלמה, נדחתה או בוטלה נמחקת יחד עם יומן הביקורת שלה. השולח מקבל דוא"ל 30 יום לפני כן. אפשר להשאיר ריק כדי לשמור עד שמישהו ימחק. רשומות רבות חייבות להישמר שנים, ולכן כדאי לבדוק מה חל עליכם לפני הקביעה.',
  "Off while Part 11 mode is on: those records are deleted by hand only.":
    "כבוי כל עוד מצב Part 11 פעיל: רשומות כאלה נמחקות ידנית בלבד.",
  "Days to keep": "ימים לשמירה",
  "Keep until deleted": "שמירה עד למחיקה",
  "Save organization settings": "שמירת הגדרות הארגון",
  "Test email sent to {to}. Check that inbox.":
    'דוא"ל בדיקה נשלח אל {to}. יש לבדוק את תיבת הדואר.',
  "Email setup": 'הגדרת דוא"ל',
  "Checking email…": 'בודק את הדוא"ל…',
  "Set up {domain}": "הגדרת {domain}",
  "Check DNS records": "בדיקת רשומות DNS",
  "Send me a test email": 'שליחת דוא"ל בדיקה אליי',
  "Open Resend": "פתיחת Resend",
  "This is a development setup. Emails are saved to a folder on this machine instead of being sent.":
    'זו הגדרת פיתוח. דוא"לים נשמרים בתיקייה במחשב הזה במקום להישלח.',
  "Emails are being captured, not sent": 'דוא"לים נקלטים ואינם נשלחים',
  "In this project on Vercel, open Settings, then Environment Variables, and remove EMAIL_DRIVER (or set it to resend).":
    "בפרויקט הזה ב-Vercel, יש לפתוח Settings, אחר כך Environment Variables, ולהסיר את EMAIL_DRIVER (או להגדיר אותו ל-resend).",
  "Resend on the Vercel Marketplace": "Resend ב-Vercel Marketplace",
  "Connect Resend and check that RESEND_API_KEY is listed for Production.":
    "יש לחבר את Resend ולוודא ש-RESEND_API_KEY מופיע ב-Production.",
  "Open Deployments, open the ••• menu on the latest Production deployment and choose Redeploy, then reload this page.":
    "יש לפתוח Deployments, לפתוח את תפריט ••• של פריסת ה-Production האחרונה ולבחור Redeploy, ואז לרענן את העמוד.",
  "Email cannot be sent with EMAIL_DRIVER=capture":
    'אי אפשר לשלוח דוא"ל כש-EMAIL_DRIVER=capture',
  "Remove EMAIL_DRIVER=capture from the environment variables where this site runs (or set EMAIL_DRIVER=resend).":
    "יש להסיר את EMAIL_DRIVER=capture ממשתני הסביבה שבהם האתר רץ (או להגדיר EMAIL_DRIVER=resend).",
  "Resend API keys": "מפתחות API של Resend",
  "Configure a delivery provider by setting RESEND_API_KEY if it is not set already.":
    "יש להגדיר ספק משלוח באמצעות RESEND_API_KEY אם הוא עדיין לא מוגדר.",
  "Restart the app, then reload this page.":
    "יש להפעיל מחדש את האפליקציה ולרענן את העמוד.",
  "This site has no Resend API key, so it cannot send anything: no sign-up confirmations and no signing invitations.":
    "לאתר אין מפתח API של Resend ולכן הוא לא יכול לשלוח דבר: לא אישורי הרשמה ולא הזמנות לחתימה.",
  "Open Resend on the Vercel Marketplace. Choose Install (or Connect Project if your team already has Resend) and connect it to this project.":
    "יש לפתוח את Resend ב-Vercel Marketplace, לבחור Install (או Connect Project אם בצוות כבר יש Resend) ולחבר אותו לפרויקט הזה.",
  "In this project on Vercel, open Settings, then Environment Variables, and check that RESEND_API_KEY is listed for Production.":
    "בפרויקט הזה ב-Vercel, יש לפתוח Settings, אחר כך Environment Variables, ולוודא ש-RESEND_API_KEY מופיע ב-Production.",
  "Open Deployments, open the ••• menu on the latest Production deployment and choose Redeploy. Environment variables only reach deployments made after they were added, so a site deployed before Resend was connected still has no key until it is redeployed.":
    "יש לפתוח Deployments, לפתוח את תפריט ••• של פריסת ה-Production האחרונה ולבחור Redeploy. משתני סביבה מגיעים רק לפריסות שנעשו אחרי שנוספו, ולכן אתר שנפרס לפני חיבור Resend עדיין בלי מפתח עד לפריסה מחדש.",
  "When the new deployment is ready, reload this page.":
    "כשהפריסה החדשה מוכנה, יש לרענן את העמוד.",
  "Email is not connected": 'הדוא"ל לא מחובר',
  "Create an API key in Resend with full access, so this page can add your domain and check its DNS records.":
    "יש ליצור ב-Resend מפתח API עם גישה מלאה, כדי שהעמוד יוכל להוסיף את הדומיין ולבדוק את רשומות ה-DNS שלו.",
  "Set it as the RESEND_API_KEY environment variable where this site runs.":
    "יש להגדיר אותו כמשתנה הסביבה RESEND_API_KEY במקום שבו האתר רץ.",
  "Emails are going out from Resend's shared test address ({senderAddress}). Resend only delivers those to the owner of the Resend account, so signers and new users will not receive anything yet.":
    'דוא"לים נשלחים מכתובת הבדיקה המשותפת של Resend ({senderAddress}). Resend מוסרת אותם רק לבעל חשבון Resend, ולכן חותמים ומשתמשים חדשים עדיין לא יקבלו דבר.',
  'Enter an address at your own domain in "Send email from" above and save. The DNS records to add will appear here.':
    'יש להזין כתובת בדומיין שלכם ב"שליחת דוא"ל מהכתובת" למעלה ולשמור. רשומות ה-DNS להוספה יופיעו כאן.',
  "Email only reaches you so far": 'הדוא"ל מגיע רק אליכם בינתיים',
  "Add these records where {domain}'s DNS is managed, then check them. DNS changes can take a few minutes to be seen, and sometimes longer.":
    "יש להוסיף את הרשומות האלה במקום שבו מנוהל ה-DNS של {domain} ואז לבדוק אותן. שינויי DNS יכולים לקחת כמה דקות להיראות, ולפעמים יותר.",
  "Resend has verified part of this domain, so sending may already work. Send yourself a test email to find out. If it arrives, email is working.":
    'Resend אימתה חלק מהדומיין הזה, ולכן ייתכן שהשליחה כבר עובדת. כדאי לשלוח לעצמכם דוא"ל בדיקה. אם הוא מגיע, הדוא"ל עובד.',
  "Waiting for {domain}'s DNS records": "ממתין לרשומות ה-DNS של {domain}",
  "This site's Resend key is only allowed to send email, so it cannot check {domain} from here. Open Resend to add the domain and see its DNS records.":
    'למפתח ה-Resend של האתר יש הרשאה רק לשלוח דוא"ל, ולכן הוא לא יכול לבדוק את {domain} מכאן. יש לפתוח את Resend כדי להוסיף את הדומיין ולראות את רשומות ה-DNS שלו.',
  "When that is done, send yourself a test email. If it arrives, email is working.":
    'בסיום, כדאי לשלוח לעצמכם דוא"ל בדיקה. אם הוא מגיע, הדוא"ל עובד.',
  "Finish the domain in Resend": "השלמת הדומיין ב-Resend",
  "Emails are sent from {senderAddress}, and {domain} is verified.":
    'דוא"לים נשלחים מ-{senderAddress}, והדומיין {domain} מאומת.',
  "Email is working": 'הדוא"ל עובד',
  "Resend could not be asked about this site's email: {message}":
    'לא ניתן היה לשאול את Resend על הדוא"ל של האתר: {message}',
  "Email could not be checked": 'לא ניתן היה לבדוק את הדוא"ל',
  "Resend did not list any records for": "Resend לא רשמה רשומות עבור",
  ". Open Resend to see them.": ". יש לפתוח את Resend כדי לראות אותן.",
  "DNS records to add for": "רשומות DNS להוספה עבור",
  Value: "ערך",
  Priority: "עדיפות",
  Found: "נמצא",
  "Not found yet": "עדיין לא נמצא",
  "FDA 21 CFR Part 11 mode": "מצב FDA 21 CFR Part 11",
  "For regulated records. While it is on, envelopes are sent only to people with an account here whose identity an administrator has confirmed under People. Each signer gives their email address and password to open the document and again to sign, and confirms what the signature means, which is printed beside it with their name and the time. Five wrong passwords lock the account for signing and email the administrators. Finished envelopes are never deleted by the retention period or a data request, and a void needs a reason.":
    'לרשומות מוסדרות. כשהמצב פעיל, מעטפות נשלחות רק למי שיש לו חשבון כאן ושמנהל מערכת אישר את זהותו תחת אנשים. כל חותם מזין את כתובת הדוא"ל והסיסמה שלו כדי לפתוח את המסמך ושוב כדי לחתום, ומאשר מה משמעות החתימה, שמודפסת לידה עם שמו והשעה. חמש סיסמאות שגויות נועלות את החשבון לחתימה ושולחות דוא"ל למנהלי המערכת. מעטפות שהושלמו לא נמחקות לעולם בגלל תקופת שמירה או בקשת נתונים, וביטול דורש סיבה.',
  "Turning it on does not by itself make this site compliant. Your organization still validates the system, writes and follows its own procedures, trains its people and certifies its electronic signatures to the FDA.":
    "הפעלת המצב אינה הופכת את האתר לתואם בפני עצמה. הארגון עדיין צריך לאמת את המערכת, לכתוב נהלים ולפעול לפיהם, להכשיר את אנשיו ולהסמיך את חתימותיו האלקטרוניות מול ה-FDA.",
  Off: "כבוי",
  "Turn off Part 11 mode": "כיבוי מצב Part 11",
  "Turn on Part 11 mode": "הפעלת מצב Part 11",
  People: "אנשים",
  "Everyone with an account here. Administrators can change these settings, answer signer data requests and receive the finished documents of accounts that are closed. When someone stops being an administrator, the documents they received that way move to an administrator who stays. Keep at least two, so that one person leaving does not lock everyone out.":
    "כל מי שיש לו חשבון כאן. מנהלי מערכת יכולים לשנות את ההגדרות האלה, לענות לבקשות נתוני חותמים ולקבל את המסמכים שהושלמו של חשבונות שנסגרו. כשמישהו מפסיק להיות מנהל מערכת, המסמכים שקיבל כך עוברים למנהל מערכת שנשאר. כדאי להשאיר לפחות שניים, כדי שעזיבה של אדם אחד לא תנעל את כולם.",
  "Loading people...": "טוען אנשים...",
  "Find a person": "חיפוש אדם",
  "Name or email": 'שם או דוא"ל',
  Member: "חבר",
  You: "את/ה",
  "Email not confirmed": 'הדוא"ל לא אומת',
  Closing: "בסגירה",
  "Identity confirmed": "הזהות אומתה",
  "Identity not confirmed": "הזהות לא אומתה",
  "Signing locked": "החתימה נעולה",
  "Two-step on": "אימות דו-שלבי פעיל",
  "Turn off their two-step sign-in and sign them out everywhere?":
    "לכבות את האימות הדו-שלבי שלו ולנתק אותו מכל המכשירים?",
  "Resetting...": "מאפס...",
  Reset: "איפוס",
  "Reset two-step sign-in for {name}": "איפוס אימות דו-שלבי עבור {name}",
  "For someone who lost their phone and their backup codes.":
    "למי שאיבד את הטלפון ואת קודי הגיבוי.",
  "Reset two-step sign-in": "איפוס אימות דו-שלבי",
  "Confirm {name}'s identity": "אישור הזהות של {name}",
  "Confirm identity": "אישור זהות",
  "Take back {name}'s identity confirmation": "ביטול אישור הזהות של {name}",
  "Take back confirmation": "ביטול אישור",
  "Unlock signing for {name}": "שחרור החתימה של {name}",
  "Unlock signing": "שחרור החתימה",
  "How did you check who this is?": "איך נבדקה זהות האדם?",
  "For example: passport seen in person, HR record 4417":
    "לדוגמה: דרכון שנבדק פנים אל פנים, רשומת משאבי אנוש 4417",
  "Remove {name} as administrator": "הסרת {name} ממנהלי המערכת",
  "There has to be at least one administrator.":
    "חייב להיות לפחות מנהל מערכת אחד.",
  "Remove as administrator": "הסרה ממנהלי המערכת",
  "Make {name} an administrator": "מינוי {name} למנהל מערכת",
  "Make administrator": "מינוי למנהל מערכת",
  "Nobody matches that.": "אין התאמה.",
  "Showing the first": "מוצגים הראשונים",
  ". Type part of a name or an email address above to find the others.":
    '. יש להקליד חלק משם או מכתובת דוא"ל למעלה כדי למצוא את השאר.',
  "Account closure requested": "התבקשה סגירת חשבון",
  "Account deleted": "חשבון נמחק",
  "Email domain changed": 'דומיין הדוא"ל שונה',
  "Site allowed to embed signing": "אתר הורשה להטמיע חתימה",
  "Site no longer allowed to embed signing": "אתר כבר לא מורשה להטמיע חתימה",
  "Finished envelope deleted": "מעטפה שהושלמה נמחקה",
  "Envelope deletion cancelled": "מחיקת מעטפה בוטלה",
  "Envelope deletion scheduled": "מחיקת מעטפה תוזמנה",
  "Another member's file downloaded": "קובץ של חבר אחר הורד",
  "Identity confirmation taken back": "אישור זהות בוטל",
  "Logo changed": "הלוגו שונה",
  "Part 11 mode changed": "מצב Part 11 שונה",
  "Password changed": "הסיסמה שונתה",
  "Password reset by email link": 'הסיסמה אופסה בקישור בדוא"ל',
  "Wrong password while signing": "סיסמה שגויה בזמן חתימה",
  "Role changed": "התפקיד שונה",
  "Settings changed": "הגדרות שונו",
  "Sign-in failed": "ההתחברות נכשלה",
  "Sign-in stopped after wrong passwords": "ההתחברות נעצרה אחרי סיסמאות שגויות",
  "Signed in": "התחבר",
  "Signed out everywhere": "התנתק מכל המכשירים",
  "Signed out": "התנתק",
  "Signing unlocked": "החתימה שוחררה",
  "Team made": "צוות נוצר",
  "Team deleted": "צוות נמחק",
  "Added to a team": "נוסף לצוות",
  "Removed from a team": "הוסר מצוות",
  "Team changed": "צוות שונה",
  "New backup codes made": "נוצרו קודי גיבוי חדשים",
  "Two-step sign-in turned off": "אימות דו-שלבי כובה",
  "Two-step sign-in turned on": "אימות דו-שלבי הופעל",
  "Two-step sign-in requirement changed": "דרישת האימות הדו-שלבי שונתה",
  "Two-step sign-in reset by an administrator":
    "אימות דו-שלבי אופס על ידי מנהל מערכת",
  "Webhook endpoint changed": "נקודת קצה של webhook שונתה",
  "Webhook endpoint added": "נקודת קצה של webhook נוספה",
  "Webhook endpoint removed": "נקודת קצה של webhook הוסרה",
  "Turned on": "פעיל",
  "Turned off": "כבוי",
  "Session limits saved.": "מגבלות ההתחברות נשמרו.",
  "Sign-in security": "אבטחת התחברות",
  "Two-step sign-in asks for a code from an authenticator app (such as 1Password, Google Authenticator or Microsoft Authenticator) after the password. When you require it, anyone with a password who has not set it up is asked to do so the next time they open the app, and can do nothing else until they have. Accounts that only use single sign-on are managed by their identity provider instead. Ten wrong passwords for one email address stop sign-in for it for 15 minutes either way.":
    'אימות דו-שלבי מבקש קוד מאפליקציית אימות (כמו 1Password, Google Authenticator או Microsoft Authenticator) אחרי הסיסמה. כשהוא נדרש, כל מי שיש לו סיסמה ולא הגדיר אותו יתבקש לעשות זאת בפעם הבאה שייכנס לאפליקציה, ולא יוכל לעשות דבר אחר עד שיסיים. חשבונות שמשתמשים רק בכניסה חד-פעמית (SSO) מנוהלים אצל ספק הזהות. עשר סיסמאות שגויות לכתובת דוא"ל אחת עוצרות את ההתחברות בשבילה ל-15 דקות בכל מקרה.',
  "Required for everyone": "נדרש לכולם",
  "Stop requiring two-step sign-in": "הפסקת הדרישה לאימות דו-שלבי",
  "Require two-step sign-in": "דרישת אימות דו-שלבי",
  Sessions: "התחברויות פעילות",
  "How long someone stays signed in. A change applies to everyone who is signed in now, from their next click. Anyone can also sign out everywhere from their own Settings.":
    "כמה זמן אדם נשאר מחובר. שינוי חל על כל מי שמחובר עכשיו, מהלחיצה הבאה שלו. כל אחד יכול גם להתנתק מכל המכשירים מההגדרות שלו.",
  "Sign out after no use for": "התנתקות אחרי חוסר פעילות של",
  "Sign out at the latest after": "התנתקות לכל המאוחר אחרי",
  "7 days (the default)": "7 ימים (ברירת המחדל)",
  "Save session limits": "שמירת מגבלות ההתחברות",
  "Site audit trail": "יומן ביקורת של האתר",
  Refresh: "רענון",
  "Download as CSV": "הורדה כ-CSV",
  "Sign-ins and failed sign-ins, changes to how people sign in, and changes to settings, roles, the logo, identity confirmations and signing locks. Each envelope has its own trail too, which its sender can export from the envelope's page.":
    "התחברויות והתחברויות שנכשלו, שינויים באופן ההתחברות, ושינויים בהגדרות, תפקידים, לוגו, אישורי זהות ונעילות חתימה. לכל מעטפה יש גם יומן משלה, שהשולח שלה יכול לייצא מעמוד המעטפה.",
  "Hash chain intact across {events} events.":
    "שרשרת ה-hash תקינה לאורך {events} אירועים.",
  "The hash chain is broken at event {brokenAtSequence}: a row was changed or removed.":
    "שרשרת ה-hash נשברה באירוע {brokenAtSequence}: שורה שונתה או הוסרה.",
  "Nothing recorded yet.": "עדיין לא נרשם דבר.",
  "Signed-in devices": "מכשירים מחוברים",
  "If you signed in on a computer that is not yours, or lost a device, sign out everywhere. Every browser signed in to your account, including this one, has to sign in again.":
    "אם התחברת במחשב שאינו שלך, או שאיבדת מכשיר, יש להתנתק מכל המכשירים. כל דפדפן שמחובר לחשבון, כולל זה, יצטרך להתחבר מחדש.",
  "Sign out everywhere": "התנתקות מכל המכשירים",
  "Enter your current password": "יש להזין את הסיסמה הנוכחית",
  "Please correct the highlighted fields.": "יש לתקן את השדות המסומנים.",
  "Enter a different email address": 'יש להזין כתובת דוא"ל אחרת',
  "Profile updated. If the email change can proceed, you'll receive the next steps by email.":
    'הפרופיל עודכן. אם אפשר להמשיך בשינוי הדוא"ל, השלבים הבאים יישלחו בדוא"ל.',
  "If the email change can proceed, you'll receive the next steps by email.":
    'אם אפשר להמשיך בשינוי הדוא"ל, השלבים הבאים יישלחו בדוא"ל.',
  "Profile updated.": "הפרופיל עודכן.",
  "Current password is incorrect": "הסיסמה הנוכחית שגויה",
  "Password updated.": "הסיסמה עודכנה.",
  "Password reset link sent.": "קישור לאיפוס סיסמה נשלח.",
  "We've received your request. Download any documents you want to keep within 30 days.":
    "קיבלנו את הבקשה. יש להוריד תוך 30 ימים את המסמכים שרוצים לשמור.",
  "Manage your sender profile, password, two-step sign-in and account lifecycle.":
    "ניהול פרופיל השולח, הסיסמה, האימות הדו-שלבי ומחזור חיי החשבון.",
  Profile: "פרופיל",
  "Email changes are verified through your current inbox first, then the new inbox.":
    'שינויי דוא"ל מאומתים קודם בתיבה הנוכחית ואחר כך בתיבה החדשה.',
  "Save changes": "שמירת שינויים",
  "Current password": "סיסמה נוכחית",
  "Updating...": "מעדכן...",
  "Email me a reset link": 'שליחת קישור איפוס בדוא"ל',
  "Danger zone": "אזור מסוכן",
  "Request account closure": "בקשת סגירת חשבון",
  "Before closing your account, download any documents you want to keep. After closure, {productName} keeps a 30-day export window and then deletes your stored documents, templates and envelope records. Signers keep the copies they were emailed.":
    'לפני סגירת החשבון יש להוריד מסמכים שרוצים לשמור. אחרי הסגירה {productName} שומרת חלון ייצוא של 30 יום ואז מוחקת את המסמכים, התבניות ורשומות המעטפות השמורים. החותמים שומרים את העותקים שנשלחו אליהם בדוא"ל.',
  "Before closing your account, download any documents you want to keep. After 30 days your drafts, unfinished envelopes and templates are deleted. Finished documents and their audit trails stay with {productName}: they move to an administrator, because they are the organization's records.":
    "לפני סגירת החשבון יש להוריד מסמכים שרוצים לשמור. אחרי 30 יום הטיוטות, המעטפות שלא הושלמו והתבניות נמחקים. מסמכים שהושלמו ויומני הביקורת שלהם נשארים אצל {productName}: הם עוברים למנהל מערכת, כי הם רשומות הארגון.",
  "Request account closure?": "לבקש סגירת חשבון?",
  'Type "close my account" to confirm:': 'יש להקליד "close my account" לאישור:',
  "Requesting...": "שולח בקשה...",
  "Request closure": "בקשת סגירה",
  "Deleted {deletedEnvelopes} finished envelope(s) and removed the signer from {removedFromDrafts} draft(s).{webhookDeliveries}{skipped}{kept}":
    "נמחקו {deletedEnvelopes} מעטפות שהושלמו, והחותם הוסר מ-{removedFromDrafts} טיוטות.{webhookDeliveries}{skipped}{kept}",
  "Signer data requests": "בקשות נתונים של חותמים",
  "When a signer asks what you hold about them, download it here. When they ask for it to be erased, you can delete every finished envelope they signed, with its files, audit trail and stored webhook deliveries. Signed records are often ones you must keep, so erase only when no law or open dispute requires them.":
    "כשחותם שואל איזה מידע נשמר עליו, אפשר להוריד אותו כאן. כשהוא מבקש למחוק אותו, אפשר למחוק כל מעטפה שהושלמה שחתם עליה, עם הקבצים, יומן הביקורת ומשלוחי ה-webhook השמורים שלה. רשומות חתומות הן לרוב כאלה שחובה לשמור, ולכן מוחקים רק כשאין חוק או מחלוקת פתוחה שדורשים אותן.",
  "Signer's email": 'דוא"ל החותם',
  "Download their data (JSON)": "הורדת הנתונים שלו (JSON)",
  "Confirm erasure": "אישור המחיקה",
  "Erase this signer's records": "מחיקת רשומות החותם",
  "New name for the team": "שם חדש לצוות",
  'Delete the team "{name}"? Its members keep their envelopes, but stop seeing each other\'s.':
    'למחוק את הצוות "{name}"? החברים בו שומרים על המעטפות שלהם, אבל מפסיקים לראות זה את זה.',
  Teams: "צוותים",
  "People on a team see the envelopes their teammates send: who has signed, the audit trail, and the signed PDF and certificate once it is finished. Only the sender can change, remind or void an envelope, and drafts stay private. Administrators see every sent envelope.":
    "אנשי צוות רואים את המעטפות ששולחים חבריהם: מי חתם, יומן הביקורת, וה-PDF החתום והתעודה אחרי הסיום. רק השולח יכול לשנות מעטפה, להזכיר או לבטל אותה, והטיוטות נשארות פרטיות. מנהלי מערכת רואים כל מעטפה שנשלחה.",
  "Team name": "שם הצוות",
  Sales: "מכירות",
  "Add team": "הוספת צוות",
  "Loading teams...": "טוען צוותים...",
  "No teams yet. Without one, each person sees only their own envelopes.":
    "אין צוותים עדיין. בלי צוות, כל אחד רואה רק את המעטפות שלו.",
  Rename: "שינוי שם",
  "Members of {name}": "חברי {name}",
  "Remove {email} from {name}": "הסרת {email} מ-{name}",
  "No members yet.": "אין חברים עדיין.",
  "Email of someone to add to {name}": 'דוא"ל של מי שמוסיפים ל-{name}',
  "Add member": "הוספת חבר",
  "That password is not right.": "הסיסמה שגויה.",
  "QR code for your authenticator app": "קוד QR לאפליקציית האימות",
  "Each code works once, in place of a code from your authenticator app.":
    "כל קוד עובד פעם אחת, במקום קוד מאפליקציית האימות.",
  "Keep these backup codes somewhere safe, such as your password manager. Each one works once, in place of a code from your app, if you lose your phone. You will not see them again.":
    "יש לשמור את קודי הגיבוי במקום בטוח, כמו מנהל הסיסמאות. כל אחד עובד פעם אחת, במקום קוד מהאפליקציה, אם הטלפון אבד. לא יוצגו שוב.",
  "Backup codes": "קודי גיבוי",
  "Download codes": "הורדת הקודים",
  "Enter your password.": "יש להזין סיסמה.",
  "Enter the 6-digit code your app shows.":
    "יש להזין את הקוד בן 6 הספרות שמוצג באפליקציה.",
  "Make new backup codes": "יצירת קודי גיבוי חדשים",
  "Turn off two-step sign-in": "כיבוי אימות דו-שלבי",
  "Your password": "הסיסמה שלך",
  "Make new codes": "יצירת קודים חדשים",
  "Turn off": "כיבוי",
  "Scan this code with your authenticator app.":
    "יש לסרוק את הקוד באפליקציית האימות.",
  "Or type in this key:": "או להקליד את המפתח הזה:",
  "2. Save your backup codes": "2. שמירת קודי הגיבוי",
  "3. Enter the code your app shows": "3. הזנת הקוד שמוצג באפליקציה",
  "Turn on two-step sign-in": "הפעלת אימות דו-שלבי",
  "New backup codes made. The old ones no longer work.":
    "נוצרו קודי גיבוי חדשים. הישנים כבר לא עובדים.",
  "This site runs SignuDoc version": "האתר הזה מריץ את SignuDoc בגרסה",
  "(commit": "(commit",
  ". New versions are published on": ". גרסאות חדשות מתפרסמות ב-",
  GitHub: "GitHub",
  "Check for updates": "בדיקת עדכונים",
  "is out. This site runs": "יצאה. האתר הזה מריץ",
  "What's new": "מה חדש",
  "Read the release on GitHub": "קריאת הגרסה ב-GitHub",
  "You are up to date.": "האתר מעודכן.",
  "is the latest release.": "היא הגרסה האחרונה.",
  "See the releases": "רשימת הגרסאות",
  "How to update": "איך מעדכנים",
  "In your repository": "במאגר שלך",
  ", open the Update SignuDoc workflow and press":
    ", יש לפתוח את תהליך העדכון Update SignuDoc וללחוץ על",
  "Run workflow": "Run workflow",
  ". It also runs by itself once a week.": ". הוא גם רץ מעצמו פעם בשבוע.",
  "It opens a pull request with the new version, and Vercel builds a preview of it. Your own changes to the code are kept; if they clash with the update, the workflow says which files.":
    "הוא פותח בקשת מיזוג עם הגרסה החדשה, ו-Vercel בונה לה תצוגה מקדימה. השינויים שלך בקוד נשמרים; אם הם מתנגשים עם העדכון, התהליך מציין באילו קבצים.",
  "Merge the pull request. Vercel deploys it, and the build applies any database changes the new version needs.":
    "יש למזג את בקשת המיזוג. Vercel מפרסמת אותה, והבנייה מחילה כל שינוי במסד הנתונים שהגרסה החדשה דורשת.",
  "Open the update workflow": "פתיחת תהליך העדכון",
  "No such workflow? Copies made before version 0.2.0 do not have it.":
    "אין תהליך כזה? העותקים שנוצרו לפני גרסה 0.2.0 לא כוללים אותו.",
  "Create the file": "יש ליצור את הקובץ",
  "in your repository once and paste in": "במאגר פעם אחת ולהדביק בו",
  "its contents": "את תוכנו",
  ". The": ". ב",
  "update guide": "מדריך העדכון",
  "has the details.": "יש פרטים.",
  "Bring the new release into the repository this site is built from, then deploy it. The":
    "יש להכניס את הגרסה החדשה למאגר שממנו האתר נבנה, ואז לפרסם. ה",
  "shows how, including a GitHub workflow that does it for you.":
    "מראה איך, כולל תהליך GitHub שעושה זאת בשבילך.",
  "Signer signed": "החותם חתם",
  "Signer opened it": "החותם פתח את המסמך",
  "This endpoint is off, so nothing is sent to it. Deliveries that are waiting go out once it is turned on.":
    "נקודת הקצה הזו כבויה ולכן לא נשלח אליה דבר. משלוחים ממתינים יישלחו כשתופעל.",
  "Loading...": "טוען...",
  "Nothing sent yet.": "עדיין לא נשלח דבר.",
  "Recent deliveries": "משלוחים אחרונים",
  Retrying: "בניסיון חוזר",
  Delivered: "נמסר",
  Failed: "נכשל",
  "Send again": "שליחה מחדש",
  "The test event was delivered (answered {lastStatusCode}).":
    "אירוע הבדיקה נמסר (התשובה: {lastStatusCode}).",
  "The test event was not delivered: {value}.":
    "אירוע הבדיקה לא נמסר: {value}.",
  Webhooks: "Webhooks",
  "Tell another app when an envelope is sent, opened, signed, completed, declined, voided or expires. Each event is POSTed to the URL as JSON and signed with the endpoint's secret, the":
    "עדכון אפליקציה אחרת כשמעטפה נשלחת, נפתחת, נחתמת, מושלמת, נדחית, מבוטלת או פגה. כל אירוע נשלח ב-POST לכתובת כ-JSON וחתום בסוד של נקודת הקצה, בדרך של",
  "Standard Webhooks": "Standard Webhooks",
  "way. Endpoints get events for every envelope on this install. If the app does not answer, the event is tried again for about two days.":
    ". נקודות הקצה מקבלות אירועים על כל מעטפה באתר הזה. אם האפליקציה לא עונה, האירוע נשלח שוב במשך כיומיים.",
  URL: "כתובת",
  "Description (optional)": "תיאור (לא חובה)",
  "What this endpoint is for": "למה נקודת הקצה הזו משמשת",
  Events: "אירועים",
  "Add endpoint": "הוספת נקודת קצה",
  "Copy the signing secret for": "יש להעתיק עכשיו את סוד החתימה של",
  "now. It is not shown again. Press Done once it is copied, before adding another endpoint or making another secret.":
    '. הוא לא יוצג שוב. יש ללחוץ על "סיום" אחרי ההעתקה, לפני הוספת נקודת קצה נוספת או יצירת סוד נוסף.',
  "No endpoints yet.": "אין נקודות קצה עדיין.",
  "Webhook endpoints": "נקודות קצה של webhook",
  "All events.": "כל האירועים.",
  "Remove this endpoint and its delivery log?":
    "להסיר את נקודת הקצה הזו ואת יומן המשלוחים שלה?",
  "Working...": "עובד...",
  "Send test": "שליחת בדיקה",
  "Turn on": "הפעלה",
  "New secret": "סוד חדש",
  "Hide log": "הסתרת היומן",
  "Delivery log": "יומן משלוחים",
  "Remove {url}": "הסרת {url}",
  Setup: "הגדרה",
  "Connect a database": "חיבור מסד נתונים",
  "This site does not have a database yet, so there is nowhere to keep accounts or documents.":
    "לאתר הזה עדיין אין מסד נתונים, ולכן אין איפה לשמור חשבונות או מסמכים.",
  "In Vercel, open this project's Storage tab, add a Neon Postgres database and connect it to the project. Then deploy again and reload this page.":
    "ב-Vercel יש לפתוח את לשונית Storage של הפרויקט, להוסיף מסד Neon Postgres ולחבר אותו לפרויקט. אחר כך יש לפרסם שוב ולטעון את הדף מחדש.",
  "Set the DATABASE_URL environment variable to a Postgres database, run":
    "יש להגדיר את משתנה הסביבה DATABASE_URL למסד Postgres, להריץ את",
  ", restart the app and reload this page.":
    ", להפעיל מחדש את האפליקציה ולטעון את הדף מחדש.",
  "The database is not ready": "מסד הנתונים לא מוכן",
  "The database is connected, but its tables have not been created or are from an older version.":
    "מסד הנתונים מחובר, אבל הטבלאות שלו לא נוצרו או שהן מגרסה ישנה יותר.",
  "Deploy this project again. Tables are created during a production deployment. Then reload this page.":
    "יש לפרסם את הפרויקט שוב. הטבלאות נוצרות בזמן פרסום לייצור. אחר כך יש לטעון את הדף מחדש.",
  Run: "יש להריץ",
  "Choose an administrator": "בחירת מנהל מערכת",
  "This site already has accounts but no administrator. To choose one, set the SETUP_TOKEN environment variable to a secret of your own, deploy again, and come back to this page.":
    "באתר הזה כבר יש חשבונות אבל אין מנהל מערכת. כדי לבחור אחד, יש להגדיר את משתנה הסביבה SETUP_TOKEN לסוד משלך, לפרסם שוב ולחזור לדף הזה.",
  "The token is asked for here, so that only someone who controls the deployment can become the administrator.":
    "האסימון נדרש כאן כדי שרק מי ששולט בפרסום יוכל להפוך למנהל המערכת.",
  "This site already has accounts but no administrator. Sign in with the account that should become the administrator, then open this page again.":
    "באתר הזה כבר יש חשבונות אבל אין מנהל מערכת. יש להתחבר עם החשבון שאמור להפוך למנהל המערכת, ואז לפתוח שוב את הדף הזה.",
  "Other people with an @{value} address will be able to create accounts. You can change this in Settings.":
    "אנשים נוספים עם כתובת @{value} יוכלו ליצור חשבונות. אפשר לשנות זאת בהגדרות.",
  "Only you will have an account to begin with. You can let other people in from Settings.":
    "בהתחלה רק לך יהיה חשבון. אפשר להכניס אחרים מההגדרות.",
  "Check the address this site sends email from.":
    'יש לבדוק את הכתובת שממנה האתר שולח דוא"ל.',
  "Set up your site": "הגדרת האתר",
  "You are the first person here. The account you create now is the administrator: it can change these settings later and decide who else may sign up.":
    "אתה האדם הראשון כאן. החשבון שייווצר עכשיו הוא מנהל המערכת: הוא יוכל לשנות את ההגדרות האלה בהמשך ולהחליט מי עוד רשאי להירשם.",
  "You are signed in as {value}. This account will become the administrator, who decides who may sign up and how email is sent.":
    'התחברת בתור {value}. החשבון הזה יהפוך למנהל המערכת, שמחליט מי רשאי להירשם ואיך נשלח דוא"ל.',
  "Acme Corp": 'אקמי בע"מ',
  "Support email": 'דוא"ל לתמיכה',
  "Your email": 'הדוא"ל שלך',
  "Setup token": "אסימון הגדרה",
  "Setting up...": "מגדיר...",
  "Finish setup": "סיום ההגדרה",
  "Become the administrator": "הפיכה למנהל המערכת",
  "Not the right account?": "זה לא החשבון הנכון?",
  "Log in as someone else": "התחברות כמישהו אחר",
  "Optional. Email is sent through Resend from a domain your organization owns. Leave the domain empty to decide later in Settings.":
    'לא חובה. דוא"ל נשלח דרך Resend מדומיין שהארגון שלך הבעלים שלו. אפשר להשאיר את הדומיין ריק ולהחליט בהמשך בהגדרות.',
  "Your domain": "הדומיין שלך",
  "The domain the Resend integration was set up with on Vercel.":
    "הדומיין שאיתו הוגדרה אינטגרציית Resend ב-Vercel.",
  "Filled in from this site's address and the emails above. Change it if your organization uses another domain.":
    'מולא לפי כתובת האתר והדוא"ל שלמעלה. יש לשנות אם הארגון משתמש בדומיין אחר.',
  "The domain your organization's email uses, such as acmecorp.com.":
    'הדומיין שבו הארגון משתמש לדוא"ל, למשל acmecorp.com.',
  Subdomain: "תת-דומיין",
  "Recommended. Mail comes from {value}, so its DNS records and sending reputation stay apart from your everyday email. Clear it to send from {value2} itself.":
    'מומלץ. הדוא"ל יישלח מ-{value}, כך שרשומות ה-DNS והמוניטין שלו נפרדים מהדוא"ל היומיומי. אם משאירים ריק, הדוא"ל יישלח מ-{value2} עצמו.',
  "Mail will come from {value} itself. A subdomain such as {DEFAULT_SENDING_SUBDOMAIN} keeps it apart from your everyday email.":
    'הדוא"ל יישלח מ-{value} עצמו. תת-דומיין כמו {DEFAULT_SENDING_SUBDOMAIN} שומר אותו נפרד מהדוא"ל היומיומי.',
  Address: "כתובת",
  "Nobody needs to read this mailbox: replies go to the support email.":
    'אף אחד לא צריך לקרוא את תיבת הדואר הזו: תשובות מגיעות לדוא"ל התמיכה.',
  "Emails will come from": 'הדוא"ל יישלח מ',
  ". If Resend is connected, setup adds": ". אם Resend מחוברת, ההגדרה מוסיפה",
  "to it, and the next screen lists the DNS records to add where your domain is managed.":
    "אליה, והמסך הבא מציג את רשומות ה-DNS להוספה במקום שבו הדומיין מנוהל.",
  "First page of {title}": "העמוד הראשון של {title}",
  "Zoom out": "הקטנה",
  "Zoom in": "הגדלה",
  Fit: "התאמה",
  Error: "שגיאה",
  Loading: "טוען",
  Ready: "מוכן",
  Progress: "התקדמות",
  From: "מאת",
  "Download PDF": "הורדת PDF",
  "asks you to review “": 'מבקש ממך לעבור על "',
  "” and approve or reject it. You have nothing to fill in, and nothing of yours is added to the document.":
    '" ולאשר או לדחות אותו. אין מה למלא, ושום דבר שלך לא נוסף למסמך.',
  "A number field marked in red does not hold a number.":
    "שדה מספר שמסומן באדום אינו מכיל מספר.",
  "A text box on page": "תיבת טקסט בעמוד",
  "is full: shorten your answer to": "מלאה: יש לקצר את התשובה ל-",
  "characters or fewer so all of it fits on the document.":
    "תווים או פחות כדי שכולה תיכנס במסמך.",
  "Assigned fields": "שדות שהוקצו",
  "Type initials": "הקלדת ראשי תיבות",
  "Type signature": "הקלדת חתימה",
  "Drawn initials": "ראשי תיבות מצוירים",
  "Drawn signature": "חתימה מצוירת",
  "For this template the header is name,email. You can add a title column. Each row becomes its own envelope.":
    "בתבנית הזו הכותרת היא name,email. אפשר להוסיף עמודת תפקיד. כל שורה הופכת למעטפה נפרדת.",
  "For this template name the columns after each signer: {value}. A title column is optional.":
    "בתבנית הזו יש לתת שמות לעמודות אחרי כל חותם: {value}. עמודת תפקיד אופציונלית.",
  "Send to many": "שליחה לרבים",
  "Back to templates": "חזרה לתבניות",
  "We couldn't load this template. Try again in a moment.":
    "לא הצלחנו לטעון את התבנית. יש לנסות שוב בעוד רגע.",
  "This template can't be used": "אי אפשר להשתמש בתבנית הזו",
  Results: "תוצאות",
  sent: "נשלחו",
  ". Each sent envelope is independent.": ". כל מעטפה שנשלחה עצמאית.",
  "Go to documents": "מעבר למסמכים",
  "Download results CSV": "הורדת תוצאות כ-CSV",
  "Send another batch": "שליחת קבוצה נוספת",
  "Who should sign?": "מי צריך לחתום?",
  "Upload a CSV or paste it below.": "יש להעלות קובץ CSV או להדביק אותו למטה.",
  "A batch can send at most": "קבוצה יכולה לכלול לכל היותר",
  "envelopes. Nothing is created until you confirm.":
    "מעטפות. שום דבר לא נוצר עד שמאשרים.",
  "Upload a CSV": "העלאת CSV",
  "Use the example": "שימוש בדוגמה",
  CSV: "CSV",
  "People who should sign": "מי צריך לחתום",
  "Every envelope in the batch gets the same deadline, reminders, copy recipient and extra check. Consent and the audit trail are the same as a hand-sent envelope.":
    "כל מעטפה בקבוצה מקבלת את אותו מועד אחרון, אותן תזכורות, אותו נמען להעתק ואותה בדיקה נוספת. ההסכמה ויומן הביקורת זהים למעטפה שנשלחה ידנית.",
  "Copy recipient name": "שם נמען ההעתק",
  "Copy recipient email": 'דוא"ל נמען ההעתק',
  "Email a one-time code when each signer opens the link":
    'שליחת קוד חד-פעמי בדוא"ל כשכל חותם פותח את הקישור',
  "What each signature means": "מה כל חתימה אומרת",
  "Part 11 mode only lets people sign with a verified account whose identity an administrator has confirmed. Rows that do not meet that are skipped, with the reason.":
    "מצב Part 11 מאפשר לחתום רק לאנשים עם חשבון מאומת שזהותו אושרה על ידי מנהל מערכת. שורות שלא עומדות בכך מדולגות, עם הסיבה.",
  "can be sent": "ניתן לשלוח",
  ". Check the table before confirming.": ". יש לבדוק את הטבלה לפני האישור.",
  "Check this list": "בדיקת הרשימה",
  "Send {readyCount} {value}": "שליחת {readyCount} {value}",
  "Send envelopes": "שליחת מעטפות",
  "Bulk send results": "תוצאות שליחה מרוכזת",
  "Bulk send preview": "תצוגה מקדימה של שליחה מרוכזת",
  Row: "שורה",
  Title: "כותרת",
  Notes: "הערות",
  "Open envelope": "פתיחת המעטפה",
  "Send these envelopes?": "לשלוח את המעטפות האלה?",
  '" will be sent as': '" תישלח בתור',
  ". Each envelope is sent on its own, so one failure does not take the others with it.":
    ". כל מעטפה נשלחת בנפרד, כך שכשל אחד לא מפיל את האחרות.",
  "By sending, you confirm these documents are ordinary business agreements and not a will, court order, legally required consumer disclosure, or other":
    "בשליחה את מאשר שהמסמכים האלה הם הסכמים עסקיים רגילים ולא צוואה, צו בית משפט, גילוי נאות לצרכן שהחוק מחייב, או אחר",
  "Save as a template": "שמירה כתבנית",
  "A template keeps this document, where its fields are and the order people sign in. It does not keep anyone's name or email address, or anything that was filled in.":
    'תבנית שומרת את המסמך, את מקומות השדות ואת סדר החתימה. היא לא שומרת שם או כתובת דוא"ל של אף אחד, ולא מה שמולא.',
  "Template name": "שם התבנית",
  "Who signs": "מי חותם",
  "Name each place in the signing order, such as Client or Landlord. You say who that is each time you use the template.":
    "יש לתת שם לכל מקום בסדר החתימה, כמו לקוח או משכיר. בכל שימוש בתבנית קובעים מי זה.",
  ", here": ", כאן",
  "Approves or rejects, with no fields.": "מאשר או דוחה, בלי שדות.",
  "Give each signer a different name.": "יש לתת לכל חותם שם שונה.",
  "Save template": "שמירת התבנית",
  "Documents you send often, with their fields and signing order already in place.":
    "מסמכים שנשלחים לעיתים קרובות, עם השדות וסדר החתימה כבר במקומם.",
  "We couldn't load your templates. Try again in a moment.":
    "לא הצלחנו לטעון את התבניות. יש לנסות שוב בעוד רגע.",
  "Couldn't load templates": "לא ניתן לטעון תבניות",
  "No templates yet": "אין תבניות עדיין",
  "Open any document you have prepared or sent and choose Save as template. Next time, you only name the people who sign.":
    'יש לפתוח מסמך שהכנת או שלחת ולבחור "שמירה כתבנית". בפעם הבאה רק תציין מי חותם.',
  "· Saved": "· נשמר",
  "Signers in {name}": "חותמים ב-{name}",
  "Delete the template {name}": "מחיקת התבנית {name}",
  "Use template": "שימוש בתבנית",
  "Delete this template?": "למחוק את התבנית הזו?",
  "” will be removed for good.": '" תוסר לצמיתות.',
  "Documents you already made from it are not affected.":
    "מסמכים שכבר נוצרו ממנה לא ייפגעו.",
  "Deleting...": "מוחק...",
  "Delete template": "מחיקת התבנית",
  "Use a template": "שימוש בתבנית",
  "Give the envelope a title": "יש לתת למעטפה כותרת",
  "Who is signing this time?": "מי חותם הפעם?",
  "They receive the document in this order. The fields are already placed for each of them.":
    "הם מקבלים את המסמך בסדר הזה. השדות כבר ממוקמים עבור כל אחד מהם.",
  "Signs at the same time as": "חותם במקביל עם",
  "Approves or rejects the document, with no fields.":
    "מאשר או דוחה את המסמך, בלי שדות.",
  "Nothing is sent yet. You will see the review step next, where you can still change the fields, add people who get a copy, or add an extra check before signing.":
    "עדיין לא נשלח דבר. השלב הבא הוא הסקירה, ושם אפשר עדיין לשנות שדות, להוסיף מקבלי העתק או להוסיף בדיקה נוספת לפני החתימה.",
  "Create draft": "יצירת טיוטה",
  Close: "סגירה",
  "SHA-256:": "SHA-256:",
  "Invalid profile input.": "נתוני הפרופיל אינם תקינים.",
  "Account not found.": "החשבון לא נמצא.",
  "Use the verified email change flow to update your sender email.":
    'יש להשתמש בתהליך שינוי הדוא"ל המאומת כדי לעדכן את כתובת הדוא"ל של השולח.',
  "Use the secure email change flow.": 'יש להשתמש בתהליך המאובטח לשינוי דוא"ל.',
  "Type the confirmation phrase to continue.":
    "יש להקליד את ביטוי האישור כדי להמשיך.",
  'Type "{accountClosureConfirmationPhrase}" to confirm.':
    'יש להקליד "{accountClosureConfirmationPhrase}" לאישור.',
  "You are the only administrator. Make someone else an administrator first, then close your account.":
    "אתה מנהל המערכת היחיד. יש למנות קודם מנהל מערכת אחר ורק אז לסגור את החשבון.",
  "Account closure request — {name}": "בקשת סגירת חשבון — {name}",
  "Sender: {name} <{email}>": "שולח: {name} <{email}>",
  "User ID: {userId}": "מזהה משתמש: {userId}",
  "Submitted at: {submittedAt}": "הוגשה ב: {submittedAt}",
  "Export window: {ACCOUNT_CLOSURE_EXPORT_WINDOW_DAYS} days":
    "חלון ייצוא: {ACCOUNT_CLOSURE_EXPORT_WINDOW_DAYS} ימים",
  "Export window ends: {exportExpiresAt}":
    "חלון הייצוא מסתיים ב: {exportExpiresAt}",
  "Automatic purge eligible at: {purgeAfterAt}":
    "זכאי למחיקה אוטומטית ב: {purgeAfterAt}",
  "Envelope counts:": "מספר מעטפות:",
  "This request came through the guarded in-app danger-zone flow.":
    "הבקשה הגיעה דרך תהליך אזור מסוכן מוגן בתוך האפליקציה.",
  "Only an administrator can do this.": "רק מנהל מערכת יכול לעשות זאת.",
  "You can have up to {MAX_API_KEYS_PER_USER} keys. Revoke one you no longer use first.":
    "אפשר להחזיק עד {MAX_API_KEYS_PER_USER} מפתחות. יש לבטל קודם מפתח שאינו בשימוש.",
  "That key no longer exists.": "המפתח הזה כבר לא קיים.",
  "Set up two-step sign-in before continuing.":
    "יש להגדיר כניסה דו-שלבית לפני שממשיכים.",
  "Verify your email address before continuing.":
    'יש לאמת את כתובת הדוא"ל לפני שממשיכים.',
  "Verify your email address to finish setting up your {productName} sender account:":
    'יש לאמת את כתובת הדוא"ל כדי לסיים את הגדרת חשבון השולח שלך ב-{productName}:',
  "If you didn't request this, you can ignore this email.":
    "אם לא ביקשת זאת, אפשר להתעלם מההודעה הזו.",
  "Verify your {productName} email": 'אימות הדוא"ל שלך ב-{productName}',
  "Confirm that you want to change your {productName} sender email to {newEmail}:":
    'יש לאשר שברצונך לשנות את כתובת הדוא"ל של השולח ב-{productName} ל-{newEmail}:',
  "Confirm your {productName} email change":
    'אישור שינוי הדוא"ל שלך ב-{productName}',
  "Use the link below to reset your {productName} password:":
    "יש להשתמש בקישור למטה כדי לאפס את הסיסמה שלך ב-{productName}:",
  "If you didn't request this reset, you can ignore this email.":
    "אם לא ביקשת את האיפוס הזה, אפשר להתעלם מההודעה הזו.",
  "Reset your {productName} password": "איפוס הסיסמה שלך ב-{productName}",
  "This password has appeared in a breach. Choose a different password.":
    "הסיסמה הזו הופיעה בדליפת מידע. יש לבחור סיסמה אחרת.",
  "Password sign-in is turned off here. Continue with {name} instead.":
    "כניסה עם סיסמה כבויה כאן. יש להמשיך עם {name} במקום.",
  "Your session has ended. Sign in again.": "ההתחברות הסתיימה. יש להתחבר שוב.",
  "Sign in through your organization's sign-in page.":
    "יש להתחבר דרך דף ההתחברות של הארגון שלך.",
  "This install asks for the second step at every sign-in.":
    "האתר הזה מבקש את השלב השני בכל התחברות.",
  "This account signs in with single sign-on and has no password here. Two-step sign-in is managed by your identity provider.":
    "החשבון הזה מתחבר בכניסה חד-פעמית (SSO) ואין לו כאן סיסמה. הכניסה הדו-שלבית מנוהלת אצל ספק הזהות.",
  "Your organization requires two-step sign-in, so it cannot be turned off.":
    "הארגון שלך דורש כניסה דו-שלבית, ולכן אי אפשר לכבות אותה.",
  "That address does not have an account here, and this site's sign-up rule does not let it make one. Ask an administrator.":
    "לכתובת הזו אין חשבון כאן, וכלל ההרשמה של האתר לא מאפשר ליצור חשבון. יש לפנות למנהל מערכת.",
  "Sign-in was cancelled.": "ההתחברות בוטלה.",
  "Your identity provider did not share an email address, so you could not be signed in. Ask your IT team to include the email claim.":
    'ספק הזהות שלך לא שיתף כתובת דוא"ל, ולכן אי אפשר היה להתחבר. יש לבקש מצוות ה-IT לכלול את שדה הדוא"ל (email claim).',
  "An account with this address already exists here, and its email address must be confirmed before you can use single sign-on. Open your verification email to confirm your address, or log in with your password to send a fresh link, then try single sign-on again. If your address is already confirmed, ask an administrator.":
    'כבר קיים כאן חשבון עם הכתובת הזו, וכתובת הדוא"ל שלו חייבת להיות מאומתת לפני שאפשר להשתמש בכניסה חד-פעמית. יש לפתוח את דוא"ל האימות כדי לאשר את הכתובת, או להתחבר עם הסיסמה כדי לשלוח קישור חדש, ואז לנסות שוב כניסה חד-פעמית. אם הכתובת כבר מאומתת, יש לפנות למנהל מערכת.',
  "An account with this address already exists here, and its email address must be confirmed before you can use single sign-on. Open your verification email to confirm your address, then try single sign-on again. If your address is already confirmed, ask an administrator.":
    'כבר קיים כאן חשבון עם הכתובת הזו, וכתובת הדוא"ל שלו חייבת להיות מאומתת לפני שאפשר להשתמש בכניסה חד-פעמית. יש לפתוח את דוא"ל האימות כדי לאשר את הכתובת, ואז לנסות שוב כניסה חד-פעמית. אם הכתובת כבר מאומתת, יש לפנות למנהל מערכת.',
  "This sign-in is already tied to a different account here. Ask an administrator.":
    "ההתחברות הזו כבר קשורה כאן לחשבון אחר. יש לפנות למנהל מערכת.",
  "Single sign-on did not finish. Please try again.":
    "הכניסה החד-פעמית לא הושלמה. יש לנסות שוב.",
  "This image has too many pixels for a logo. Choose a smaller one.":
    "בתמונה הזו יש יותר מדי פיקסלים ללוגו. יש לבחור תמונה קטנה יותר.",
  "Choose an image to upload.": "יש לבחור תמונה להעלאה.",
  "This image is damaged or incomplete. Choose another file.":
    "התמונה הזו פגומה או לא שלמה. יש לבחור קובץ אחר.",
  "This CSV needs a name and email column for each signer. For one signer, use name,email. For more than one, name the columns after each role, such as Tenant name,Tenant email.":
    'קובץ ה-CSV צריך עמודת שם ועמודת דוא"ל לכל חותם. לחותם אחד יש להשתמש ב-name,email. ליותר מאחד יש לתת שמות לעמודות לפי התפקיד, למשל Tenant name,Tenant email.',
  "Two signers in this template have names that only differ in spacing, so their columns read the same. Write each signer's columns with the role name exactly as the template spells it, as in the example CSV.":
    "בתבנית הזו יש שני חותמים ששמותיהם נבדלים רק ברווחים, ולכן העמודות שלהם נראות זהות. יש לכתוב את העמודות של כל חותם עם שם התפקיד בדיוק כפי שהוא כתוב בתבנית, כמו ב-CSV לדוגמה.",
  "Enter the copy recipient's email, or clear the name.":
    'יש להזין את כתובת הדוא"ל של נמען ההעתק, או לנקות את השם.',
  "Enter the copy recipient's name, or clear the email.":
    'יש להזין את שם נמען ההעתק, או לנקות את כתובת הדוא"ל.',
  "Add at least one person.": "יש להוסיף לפחות אדם אחד.",
  "This row is the same as row {rowNumber}.":
    "השורה הזו זהה לשורה {rowNumber}.",
  "Name is required.": "חובה להזין שם.",
  "Email is required.": 'חובה להזין דוא"ל.',
  "Enter a valid email address.": 'יש להזין כתובת דוא"ל תקינה.',
  "This address is already a signer or a copy recipient.":
    "הכתובת הזו כבר מופיעה כחותם או כנמען העתק.",
  "Give the envelope a title.": "יש לתת למעטפה כותרת.",
  "This send is missing its batch key.": "לשליחה הזו חסר מפתח קבוצה.",
  "This batch key was used with a different list.":
    "מפתח הקבוצה הזה שימש עם רשימה אחרת.",
  "This batch is still sending. Wait a moment, then confirm again to see its results.":
    "הקבוצה הזו עדיין נשלחת. יש להמתין רגע ואז לאשר שוב כדי לראות את התוצאות.",
  "This envelope was marked sent but the invitation was not recorded. Check your documents before sending this row again.":
    "המעטפה הזו סומנה כנשלחה אבל ההזמנה לא נרשמה. יש לבדוק את המסמכים לפני ששולחים שוב את השורה הזו.",
  "This row was skipped when this batch was first confirmed. Preview the list again and send it as a new batch to include it.":
    "השורה הזו דולגה כשהקבוצה אושרה לראשונה. יש להציג שוב תצוגה מקדימה של הרשימה ולשלוח אותה כקבוצה חדשה כדי לכלול אותה.",
  "Invalid signer details.": "פרטי החותם אינם תקינים.",
  "Envelope not found.": "המעטפה לא נמצאה.",
  "Only draft envelopes can be sent.": "אפשר לשלוח רק מעטפות בטיוטה.",
  "This envelope has already been sent.": "המעטפה הזו כבר נשלחה.",
  "Template not found.": "התבנית לא נמצאה.",
  "Confirm that these envelopes are ordinary business agreements before sending.":
    "יש לאשר שהמעטפות האלה הן הסכמים עסקיים רגילים לפני השליחה.",
  "Before you change what signers agree to":
    "לפני ששינית על מה החותמים מסכימים",
  "The standard text tells signers what the U.S. E-SIGN Act requires before a consumer agrees to sign electronically: that they can choose paper instead, how to get a paper copy, how to withdraw and what that means, and what device and software they need. If you remove or change any of this, your signers' electronic signatures and records may not be valid under E-SIGN or other laws where you or your signers are.":
    "הטקסט הסטנדרטי מסביר לחותמים מה חוק E-SIGN האמריקאי מחייב לפני שצרכן מסכים לחתום באופן אלקטרוני: שהוא יכול לבחור בנייר, איך מקבלים עותק על נייר, איך מבטלים את ההסכמה ומה המשמעות, ואיזה מכשיר ותוכנה נדרשים. אם תסיר או תשנה משהו מזה, ייתכן שהחתימות והרשומות האלקטרוניות של החותמים שלך לא יהיו תקפות לפי E-SIGN או חוקים אחרים במקום שבו אתה או החותמים נמצאים.",
  "One more thing, from us to you:": "עוד דבר, מאיתנו אליך:",
  "we're software folks, not lawyers. Nothing in SignuDoc, including the standard text we include for your signers, is legal advice, and we can't promise any wording will hold up between you and the people who sign. Before you rely on this as part of a legal agreement, please run it past your own legal counsel. They know your business and where your signers are.":
    "אנחנו אנשי תוכנה, לא עורכי דין. שום דבר ב-SignuDoc, כולל הטקסט הסטנדרטי שאנחנו כוללים עבור החותמים שלך, אינו ייעוץ משפטי, ואיננו יכולים להבטיח שניסוח כלשהו יחזיק מעמד בינך לבין החותמים. לפני שאתה נשען על זה כחלק מהסכם משפטי, יש להציג אותו ליועץ המשפטי שלך. הוא מכיר את העסק שלך ואת המקום שבו החותמים נמצאים.",
  "I agree": "אני מסכים",
  "We're not lawyers, and nothing here is legal advice, including the standard text we include for your signers. Please check any wording with your own legal counsel before you rely on it.":
    "אנחנו לא עורכי דין, ושום דבר כאן אינו ייעוץ משפטי, כולל הטקסט הסטנדרטי שאנחנו כוללים עבור החותמים שלך. יש לבדוק כל ניסוח עם היועץ המשפטי שלך לפני שנשענים עליו.",
  "Please review the highlighted fields.": "יש לעבור על השדות המסומנים.",
  "Name: {name}": "שם: {name}",
  "Email: {email}": 'דוא"ל: {email}',
  "Contact form is temporarily unavailable.":
    "טופס יצירת הקשר אינו זמין זמנית.",
  'New download links for "{title}"': 'קישורי הורדה חדשים ל-"{title}"',
  'Here are new download links for "{title}" in {productName}. They work for {TTL_DAYS} days.':
    'הנה קישורי הורדה חדשים ל-"{title}" ב-{productName}. הם תקפים ל-{TTL_DAYS} ימים.',
  "Signed PDF: {signedUrl}": "PDF חתום: {signedUrl}",
  "Certificate: {evidenceUrl}": "תעודה: {evidenceUrl}",
  "Download and keep the files: they are your copy of the record.":
    "יש להוריד ולשמור את הקבצים: הם העותק שלך של הרשומה.",
  "This file is no longer available.": "הקובץ הזה כבר לא זמין.",
  "This download link has expired.": "קישור ההורדה הזה פג.",
  "Signed PDF downloads are available only for completed envelopes.":
    "הורדת PDF חתום זמינה רק למעטפות שהושלמו.",
  "Signed PDF is unavailable.": "ה-PDF החתום אינו זמין.",
  "Certificate downloads are available only after completion, decline, or void.":
    "הורדת תעודה זמינה רק אחרי השלמה, דחייה או ביטול.",
  "This download link is invalid or has expired.":
    "קישור ההורדה הזה אינו תקין או שפג.",
  "Keep this to {max} characters or fewer.": "יש להגביל ל-{max} תווים או פחות.",
  'Put some words under each heading. A heading is a line that starts with "## ".':
    'יש לכתוב כמה מילים מתחת לכל כותרת. כותרת היא שורה שמתחילה ב-"## ".',
  "This Resend account has too many domains to search. Send a test email to check instead.":
    "בחשבון Resend הזה יש יותר מדי דומיינים לחיפוש. במקום זאת, יש לשלוח הודעת בדיקה.",
  "This is a test message from {productName}. If you are reading it, email is working.":
    'זו הודעת בדיקה מ-{productName}. אם אתה קורא אותה, הדוא"ל עובד.',
  "Test email from {productName}": "הודעת בדיקה מ-{productName}",
  "The test email could not be sent.": "לא ניתן היה לשלוח את הודעת הבדיקה.",
  "Enter one site as https:// and its address, such as https://app.example.com, with no path.":
    "יש להזין אתר אחד בפורמט https:// ואחריו הכתובת, למשל https://app.example.com, בלי נתיב.",
  "Up to {MAX_EMBED_ORIGINS} sites can be allowed. Remove one first.":
    "אפשר לאשר עד {MAX_EMBED_ORIGINS} אתרים. יש להסיר קודם אחד.",
  "That site is not on the list.": "האתר הזה לא ברשימה.",
  'This envelope\'s signers get their links by email. Send it with delivery "embedded" to sign it in your app.':
    'החותמים במעטפה הזו מקבלים את הקישורים בדוא"ל. יש לשלוח אותה עם משלוח "embedded" כדי לחתום עליה באפליקציה שלך.',
  "This envelope is not out for signature any more.":
    "המעטפה הזו כבר לא ממתינה לחתימה.",
  "Signer not found.": "החותם לא נמצא.",
  "It is not this signer's turn yet.": "עדיין לא תורו של החותם הזה.",
  "This signer has already finished.": "החותם הזה כבר סיים.",
  "This request expired on {value}. Set a new deadline first.":
    "הבקשה הזו פגה ב-{value}. יש להגדיר קודם מועד אחרון חדש.",
  "The reason must be text.": "הסיבה חייבת להיות טקסט.",
  "Keep the reason under {ENVELOPE_DELETION_REASON_MAX_LENGTH} characters.":
    "יש להגביל את הסיבה ל-{ENVELOPE_DELETION_REASON_MAX_LENGTH} תווים.",
  "Give a reason for deleting this Part 11 record.":
    "יש לציין סיבה למחיקת רשומת Part 11 הזו.",
  "This envelope just moved to another account. Reload the page and try again.":
    "המעטפה הזו הועברה כרגע לחשבון אחר. יש לטעון את הדף מחדש ולנסות שוב.",
  "This envelope is still out for signature. Void it first.":
    "המעטפה הזו עדיין ממתינה לחתימה. יש לבטל אותה קודם.",
  "Only finished envelopes can be deleted this way.":
    "אפשר למחוק בדרך הזו רק מעטפות שהסתיימו.",
  "Only an administrator can delete a finished envelope.":
    "רק מנהל מערכת יכול למחוק מעטפה שהסתיימה.",
  "Hello {value},": "שלום {value},",
  'An administrator of your organization ({requestedByEmail}) has scheduled "{title}" and its audit trail to be deleted on or after {value}.':
    'מנהל מערכת בארגון שלך ({requestedByEmail}) תזמן את מחיקת "{title}" ויומן הביקורת שלו ל-{value} או אחרי כן.',
  "Download the signed PDF and the certificate before then if you need to keep them. If this is a mistake, ask an administrator: they can cancel it until that day.":
    "אם צריך לשמור אותם, יש להוריד לפני כן את ה-PDF החתום ואת התעודה. אם זו טעות, יש לפנות למנהל מערכת: הוא יכול לבטל את המחיקה עד אותו יום.",
  'An administrator of your organization ({cancelledByEmail}) has cancelled the deletion of "{title}". It stays as it is.':
    'מנהל מערכת בארגון שלך ({cancelledByEmail}) ביטל את מחיקת "{title}". המסמך נשאר כפי שהוא.',
  "This envelope is already scheduled to be deleted.":
    "המעטפה הזו כבר מתוזמנת למחיקה.",
  "This envelope is not scheduled to be deleted.":
    "המעטפה הזו לא מתוזמנת למחיקה.",
  "Sent the finished document and its certificate.":
    "נשלחו המסמך המוגמר והתעודה שלו.",
  "No copy was sent because this envelope was voided.":
    "לא נשלח עותק כי המעטפה בוטלה.",
  "No copy was sent because this envelope was declined.":
    "לא נשלח עותק כי המעטפה נדחתה.",
  "Gets the finished document once everyone has signed.":
    "מקבל את המסמך המוגמר אחרי שכולם חתמו.",
  "SignuDoc does not send automatic reminders for embedded envelopes.":
    "SignuDoc לא שולחת תזכורות אוטומטיות למעטפות מוטמעות.",
  "Automatic reminders are off.": "התזכורות האוטומטיות כבויות.",
  "Automatic reminders: {value}.": "תזכורות אוטומטיות: {value}.",
  "Expired {expiresAtLabel}. Nobody can sign until you set a new deadline and your app requests a fresh signing link.":
    "פג {expiresAtLabel}. אף אחד לא יכול לחתום עד שתגדיר מועד אחרון חדש והאפליקציה שלך תבקש קישור חתימה חדש.",
  "Expired {expiresAtLabel}. Nobody can sign until you set a new deadline.":
    "פג {expiresAtLabel}. אף אחד לא יכול לחתום עד שתגדיר מועד אחרון חדש.",
  "Expires {expiresAtLabel}.": "פג תוקף {expiresAtLabel}.",
  "No deadline. Each signing link lasts seven days.":
    "אין מועד אחרון. כל קישור חתימה תקף לשבעה ימים.",
  "The new deadline counts from now. Previous embedded signing links stay expired, so your app will need to request a fresh signing link.":
    "המועד האחרון החדש נספר מעכשיו. קישורי החתימה המוטמעים הקודמים נשארים פגי תוקף, ולכן האפליקציה שלך תצטרך לבקש קישור חתימה חדש.",
  "The new deadline counts from now. Existing embedded signing links keep their own expiry; your app can request a fresh signing link until the new deadline.":
    "המועד האחרון החדש נספר מעכשיו. קישורי חתימה מוטמעים קיימים שומרים על תוקפם, והאפליקציה שלך יכולה לבקש קישור חתימה חדש עד המועד האחרון החדש.",
  "The new deadline counts from now. The signing link that was already sent will work again.":
    "המועד האחרון החדש נספר מעכשיו. קישור החתימה שכבר נשלח יעבוד שוב.",
  "The new deadline counts from now. The signing link that was already sent keeps working until then.":
    "המועד האחרון החדש נספר מעכשיו. קישור החתימה שכבר נשלח ימשיך לעבוד עד אז.",
  "This draft's recipients were changed after the list was confirmed, so it was not sent. Check the draft and send it from there.":
    "הנמענים של הטיוטה הזו שונו אחרי שהרשימה אושרה, ולכן היא לא נשלחה. יש לבדוק את הטיוטה ולשלוח אותה משם.",
  "Draft envelopes cannot be copied.": "אי אפשר להעתיק מעטפות בטיוטה.",
  "This envelope's document is no longer available, so it cannot be copied.":
    "המסמך של המעטפה הזו כבר לא זמין, ולכן אי אפשר להעתיק אותה.",
  "This envelope cannot be copied.": "אי אפשר להעתיק את המעטפה הזו.",
  "Sent to: {sentTo}": "נשלח אל: {sentTo}",
  "Sent to: —": "נשלח אל: —",
  "Expired {value} · was waiting on: {waitingOn}":
    "פג {value} · ממתין ל: {waitingOn}",
  "Waiting on: {waitingOn}": "ממתין ל: {waitingOn}",
  "Voided on {value}": "בוטל ב-{value}",
  "Part 11 mode has no approvers. Make each approver a signer with the meaning Approval, so they sign with their account and password.":
    'במצב Part 11 אין מאשרים. יש להפוך כל מאשר לחותם עם המשמעות "אישור", כדי שיחתום עם החשבון והסיסמה שלו.',
  "Add at least one signer. Approvers approve or reject, so someone else has to sign.":
    "יש להוסיף לפחות חותם אחד. מאשרים מאשרים או דוחים, ולכן מישהו אחר חייב לחתום.",
  "Every signer must have at least one Signature field before sending. {name} is missing one.":
    "לכל חותם חייב להיות לפחות שדה חתימה אחד לפני השליחה. ל-{name} חסר שדה כזה.",
  "Copied from an earlier envelope": "הועתק ממעטפה קודמת",
  "Envelope created": "המעטפה נוצרה",
  "Sent to {value} to sign at the same time": "נשלח אל {value} לחתימה במקביל",
  "Sent to {targetLabel}": "נשלח אל {targetLabel}",
  "Viewed by {targetLabel}": "נצפה על ידי {targetLabel}",
  "Signed by {targetLabel} ({value}, password given again)":
    "נחתם על ידי {targetLabel} ({value}, הסיסמה הוזנה שוב)",
  "Signed by {targetLabel} {value}": "נחתם על ידי {targetLabel} {value}",
  "Signed by {targetLabel}": "נחתם על ידי {targetLabel}",
  "Declined by {targetLabel} — {declineReason}":
    "נדחה על ידי {targetLabel} — {declineReason}",
  "Declined by {targetLabel}": "נדחה על ידי {targetLabel}",
  "Approved by {targetLabel}": "אושר על ידי {targetLabel}",
  "Rejected by {targetLabel} — {declineReason}":
    "נדחה על ידי {targetLabel} — {declineReason}",
  "Rejected by {targetLabel}": "נדחה על ידי {targetLabel}",
  "Manual reminder sent to {targetLabel}":
    "נשלחה תזכורת ידנית אל {targetLabel}",
  "Automatic reminder sent to {targetLabel}":
    "נשלחה תזכורת אוטומטית אל {targetLabel}",
  "Wrong identity code entered for {targetLabel}":
    "הוזן קוד זהות שגוי עבור {targetLabel}",
  "Email accepted for delivery to {recipient}":
    'הדוא"ל התקבל למשלוח אל {recipient}',
  "Email accepted for delivery": 'הדוא"ל התקבל למשלוח',
  "Final signed PDF and certificate generated":
    "נוצרו ה-PDF החתום הסופי והתעודה",
  "Envelope voided by sender — {declineReason}":
    "המעטפה בוטלה על ידי השולח — {declineReason}",
  "Envelope voided by sender": "המעטפה בוטלה על ידי השולח",
  "Wrong password given while signing for {targetLabel}":
    "הוזנה סיסמה שגויה בזמן חתימה עבור {targetLabel}",
  "Deadline set to {value}": "המועד האחרון נקבע ל-{value}",
  "Deadline changed": "המועד האחרון שונה",
  "Deadline passed before everyone signed": "המועד האחרון חלף לפני שכולם חתמו",
  "Notified {value}": "נשלחה הודעה ל-{value}",
  "Notified before void": "נשלחה הודעה לפני הביטול",
  "Sent {value}": "נשלח {value}",
  "Ready to notify after {previousSignerName}":
    "מוכן להודעה אחרי {previousSignerName}",
  "Ready to notify after send": "מוכן להודעה אחרי השליחה",
  "No notification sent": "לא נשלחה הודעה",
  "Last notified approver before void": "המאשר האחרון שקיבל הודעה לפני הביטול",
  "Last notified signer before void": "החותם האחרון שקיבל הודעה לפני הביטול",
  "Skipped after decline": "דולג אחרי דחייה",
  "Not reached before void": "לא הגיע תורו לפני הביטול",
  "Current approver": "המאשר הנוכחי",
  "Unknown sender": "שולח לא ידוע",
  "Source PDF is unavailable.": "ה-PDF המקורי אינו זמין.",
  "This document has no thumbnail yet.": "למסמך הזה אין עדיין תמונה ממוזערת.",
  "These fields were changed somewhere else, so this change was not saved. Reload the page to see the latest fields.":
    "השדות האלה שונו במקום אחר, ולכן השינוי הזה לא נשמר. יש לטעון את הדף מחדש כדי לראות את השדות העדכניים.",
  "Only draft envelopes can be updated.": "אפשר לעדכן רק מעטפות בטיוטה.",
  "Add signers and place fields before sending this envelope.":
    "יש להוסיף חותמים ולמקם שדות לפני שליחת המעטפה הזו.",
  "Each field must be assigned to an existing signer on this envelope.":
    "כל שדה חייב להיות מוקצה לחותם קיים במעטפה הזו.",
  "Approvers work with SignuDoc signatures only. Send with simple signatures, or make the approvers signers.":
    "מאשרים עובדים רק עם חתימות SignuDoc. יש לשלוח עם חתימות פשוטות, או להפוך את המאשרים לחותמים.",
  "Part 11 mode signs one signer after another. Give each signer their own step in the signing order.":
    "מצב Part 11 חותם חותם אחרי חותם. יש לתת לכל חותם שלב משלו בסדר החתימה.",
  "Advanced and qualified signatures are added one after another. Give each signer their own step, or send with simple signatures.":
    "חתימות מתקדמות ומוסמכות מתווספות בזו אחר זו. יש לתת לכל חותם שלב משלו, או לשלוח עם חתימות פשוטות.",
  "This install has no signing provider for advanced or qualified signatures.":
    "באתר הזה אין ספק חתימה לחתימות מתקדמות או מוסמכות.",
  "Part 11 mode signs with the signers' accounts. Send with simple signatures.":
    "מצב Part 11 חותם עם החשבונות של החותמים. יש לשלוח עם חתימות פשוטות.",
  "Part 11 envelopes are signed with the signers' own accounts on this install, so they cannot be embedded in another app.":
    "מעטפות Part 11 נחתמות עם החשבונות של החותמים עצמם באתר הזה, ולכן אי אפשר להטמיע אותן באפליקציה אחרת.",
  "Advanced and qualified signatures send the signer to the signing provider, so they cannot be embedded in another app.":
    "חתימות מתקדמות ומוסמכות שולחות את החותם לספק החתימה, ולכן אי אפשר להטמיע אותן באפליקציה אחרת.",
  "Embedded envelopes do not send automatic reminders, so leave out reminderIntervalDays or set it to null.":
    "מעטפות מוטמעות לא שולחות תזכורות אוטומטיות, ולכן יש להשמיט את reminderIntervalDays או להגדיר אותו ל-null.",
  "Embedded signing is off: no site is allowed to show signing pages. An administrator can add one under Settings, Organization, Embedded signing.":
    "החתימה המוטמעת כבויה: אף אתר לא מורשה להציג דפי חתימה. מנהל מערכת יכול להוסיף אחד בהגדרות, ארגון, חתימה מוטמעת.",
  "Embedded signers are identified by your app, so leave out access codes and emailed codes.":
    'חותמים מוטמעים מזוהים על ידי האפליקציה שלך, ולכן יש להשמיט קודי גישה וקודים שנשלחים בדוא"ל.',
  "Add signers before sending this envelope.":
    "יש להוסיף חותמים לפני שליחת המעטפה הזו.",
  "The source document for this envelope could not be found.":
    "מסמך המקור של המעטפה הזו לא נמצא.",
  "This envelope was changed while it was being sent. Check it and send it again.":
    "המעטפה הזו שונתה בזמן שליחתה. יש לבדוק אותה ולשלוח שוב.",
  "Unable to activate the first signer for this envelope.":
    "לא ניתן להפעיל את החותם הראשון במעטפה הזו.",
  "Only an envelope that is out for signature has a deadline to change.":
    "רק למעטפה שממתינה לחתימה יש מועד אחרון שאפשר לשנות.",
  "Only an envelope that is out for signature can have a signer corrected.":
    "אפשר לתקן חותם רק במעטפה שממתינה לחתימה.",
  "This envelope is signed in another app, which says who signs. Void it and send a new one to change a signer.":
    "המעטפה הזו נחתמת באפליקציה אחרת, והיא שקובעת מי חותם. יש לבטל אותה ולשלוח חדשה כדי לשנות חותם.",
  "This envelope was sent in Part 11 mode. The signer's identity is bound to their account and cannot be corrected.":
    "המעטפה הזו נשלחה במצב Part 11. זהות החותם קשורה לחשבון שלו ואי אפשר לתקן אותה.",
  "This person has already signed and cannot be corrected.":
    "האדם הזה כבר חתם ואי אפשר לתקן אותו.",
  "This person has already declined and cannot be corrected.":
    "האדם הזה כבר דחה ואי אפשר לתקן אותו.",
  "This person has already signed or declined and cannot be corrected.":
    "האדם הזה כבר חתם או דחה ואי אפשר לתקן אותו.",
  "This envelope is signed in another app, so SignuDoc does not send automatic reminders for it.":
    "המעטפה הזו נחתמת באפליקציה אחרת, ולכן SignuDoc לא שולחת לה תזכורות אוטומטיות.",
  "Reminders can only be changed while an envelope is out for signature.":
    "אפשר לשנות תזכורות רק בזמן שהמעטפה ממתינה לחתימה.",
  "Signers were signing while you voided this envelope. Try again.":
    "חותמים חתמו בזמן שביטלת את המעטפה הזו. יש לנסות שוב.",
  "Only sent envelopes can be voided.": "אפשר לבטל רק מעטפות שנשלחו.",
  "Give a reason for voiding. Part 11 records keep it in the audit trail.":
    "יש לציין סיבה לביטול. רשומות Part 11 שומרות אותה ביומן הביקורת.",
  "This envelope can no longer be voided.": "אי אפשר לבטל את המעטפה הזו יותר.",
  "Each field must be placed on an existing page in this document.":
    "כל שדה חייב להיות ממוקם בעמוד קיים במסמך הזה.",
  "Each field must be unique.": "כל שדה חייב להיות ייחודי.",
  "Approvers approve or reject the document and have no fields. Give the field to a signer.":
    "מאשרים מאשרים או דוחים את המסמך ואין להם שדות. יש להקצות את השדה לחותם.",
  "Each copy recipient must be unique.": "כל נמען העתק חייב להיות ייחודי.",
  "Each signer must be unique.": "כל חותם חייב להיות ייחודי.",
  "These signers were changed somewhere else, so this change was not saved. Reload the page to see the latest signers.":
    "החותמים האלה שונו במקום אחר, ולכן השינוי הזה לא נשמר. יש לטעון את הדף מחדש כדי לראות את החותמים העדכניים.",
  "Only draft envelopes can be deleted.": "אפשר למחוק רק מעטפות בטיוטה.",
  "This draft envelope can no longer be deleted.":
    "אי אפשר למחוק יותר את מעטפת הטיוטה הזו.",
  "Choose one of the listed options in each dropdown.":
    "יש לבחור אחת מהאפשרויות הרשומות בכל רשימה נפתחת.",
  "Send and sign documents with {productName}.":
    "שליחה וחתימה על מסמכים עם {productName}.",
  "Check the highlighted fields.": "יש לבדוק את השדות המסומנים.",
  "Not a color": "זה לא צבע",
  "Enter one or more domains, such as yourcompany.com":
    "יש להזין דומיין אחד או יותר, כמו yourcompany.com",
  "Enter a color as six letters and digits, such as #1a73e8":
    "יש להזין צבע כשש אותיות וספרות, כמו #1a73e8",
  "Enter the words signers should read, or leave this empty":
    "יש להזין את המילים שהחותמים צריכים לקרוא, או להשאיר ריק",
  "Enter the name of your organization": "יש להזין את שם הארגון שלך",
  "Enter a full web address starting with https://":
    "יש להזין כתובת אינטרנט מלאה שמתחילה ב-https://",
  "Enter a number of days, 30 or more, or leave this empty":
    "יש להזין מספר ימים, 30 או יותר, או להשאיר ריק",
  "Enter a valid email address, or leave this empty":
    'יש להזין כתובת דוא"ל תקינה, או להשאיר ריק',
  "Choose who can create an account": "יש לבחור מי יכול ליצור חשבון",
  "Enter an email address people can write to for help":
    'יש להזין כתובת דוא"ל שאפשר לכתוב אליה לעזרה',
  'Read the notice about changing what signers agree to, and press "I agree", before saving your own words.':
    'יש לקרוא את ההודעה על שינוי מה שהחותמים מסכימים לו וללחוץ על "אני מסכים" לפני שמירת הניסוח שלך.',
  "Not a domain: {value}": "זה לא דומיין: {value}",
  "Part 11 mode is on, so finished envelopes are kept until you delete them. Leave this empty.":
    "מצב Part 11 פעיל, ולכן מעטפות שהסתיימו נשמרות עד שתמחק אותן. יש להשאיר ריק.",
  "An administrator has to confirm {name}'s identity under Settings, People before they can sign.":
    "מנהל מערכת צריך לאשר את זהותו של {name} בהגדרות, אנשים, לפני שהוא יוכל לחתום.",
  "The account for {email} is confirmed as {name}. Part 11 signatures are made in the confirmed name, so use that name for this signer.":
    "החשבון של {email} מאושר בשם {name}. חתימות Part 11 נעשות בשם המאושר, ולכן יש להשתמש בשם הזה עבור החותם.",
  "Choose what {name}'s signature means (approval, review, responsibility or authorship).":
    "יש לבחור מה החתימה של {name} אומרת (אישור, סקירה, אחריות או חיבור).",
  "That account no longer exists.": "החשבון הזה כבר לא קיים.",
  "Say how you checked this person's identity, for example the document you saw.":
    "יש לציין איך בדקת את זהות האדם הזה, למשל המסמך שראית.",
  "This person has not confirmed their email address yet.":
    'האדם הזה עדיין לא אישר את כתובת הדוא"ל שלו.',
  "Your account cannot sign this document right now: an administrator has to confirm your identity, and your email address must be confirmed. Ask the sender or an administrator.":
    'החשבון שלך לא יכול לחתום על המסמך הזה כרגע: מנהל מערכת צריך לאשר את זהותך, וכתובת הדוא"ל שלך צריכה להיות מאושרת. יש לפנות לשולח או למנהל מערכת.',
  "This signing link was sent under a different name than your account's confirmed name. Part 11 signatures are made in the confirmed name, so this invitation cannot be signed. Ask the sender to void this envelope with a reason and send a new one in your confirmed name.":
    "קישור החתימה הזה נשלח בשם שונה מהשם המאושר של החשבון שלך. חתימות Part 11 נעשות בשם המאושר, ולכן אי אפשר לחתום על ההזמנה הזו. יש לבקש מהשולח לבטל את המעטפה עם סיבה ולשלוח חדשה בשם המאושר שלך.",
  "This account is locked for signing after {MAX_SIGNING_PASSWORD_ATTEMPTS} wrong passwords. Ask an administrator to unlock it.":
    "החשבון הזה ננעל לחתימה אחרי {MAX_SIGNING_PASSWORD_ATTEMPTS} סיסמאות שגויות. יש לבקש ממנהל מערכת לבטל את הנעילה.",
  "That email address or password is not right. {attemptsLeft} {value} left before the account is locked for signing.":
    'כתובת הדוא"ל או הסיסמה שגויות. נותרו {attemptsLeft} {value} לפני שהחשבון ינעל לחתימה.',
  "Their account can no longer sign until an administrator unlocks it under Settings, People.":
    "החשבון שלו לא יוכל לחתום עד שמנהל מערכת יבטל את הנעילה בהגדרות, אנשים.",
  "If this was not them, someone may be trying to sign in their name. Check with them before unlocking.":
    "אם זה לא היה הוא, ייתכן שמישהו מנסה לחתום בשמו. יש לבדוק איתו לפני שמבטלים את הנעילה.",
  "Signing locked for {name}": "החתימה ננעלה עבור {name}",
  "Turn off the retention period under Organization first. Part 11 records are kept for as long as the rules that apply to them require.":
    "יש לכבות קודם את תקופת השמירה בהגדרות הארגון. רשומות Part 11 נשמרות כל עוד הכללים שחלים עליהן דורשים.",
  "Password must be at least {PASSWORD_MIN_LENGTH} characters":
    "הסיסמה חייבת להכיל לפחות {PASSWORD_MIN_LENGTH} תווים",
  "Password must be at most {PASSWORD_MAX_LENGTH} characters":
    "הסיסמה חייבת להכיל לכל היותר {PASSWORD_MAX_LENGTH} תווים",
  "Choose a password that hasn't appeared in a breach":
    "יש לבחור סיסמה שלא הופיעה בדליפת מידע",
  "This person has not confirmed their email address yet. They can be made an administrator once they have.":
    'האדם הזה עדיין לא אישר את כתובת הדוא"ל שלו. אפשר למנות אותו למנהל מערכת אחרי שיאשר.',
  "This account is being closed, so it cannot become an administrator.":
    "החשבון הזה נסגר, ולכן אי אפשר למנות אותו למנהל מערכת.",
  "There has to be at least one administrator. Make someone else an administrator first.":
    "חייב להיות לפחות מנהל מערכת אחד. יש למנות קודם מנהל מערכת אחר.",
  "Wills, codicils and testamentary trusts.":
    "צוואות, קודיצילים ונאמנויות צוואתיות.",
  "Adoption, divorce and other family-law matters.":
    "אימוץ, גירושין וענייני משפחה אחרים.",
  "Court orders, notices and official court documents such as briefs and pleadings.":
    "צווי בית משפט, הודעות ומסמכי בית משפט רשמיים כמו כתבי טענות.",
  "Notices of default, foreclosure, eviction or repossession under a credit agreement or lease of a primary residence.":
    "הודעות על הפרה, עיקול משכנתא, פינוי או עיקול רכוש לפי הסכם אשראי או חוזה שכירות של דירת מגורים עיקרית.",
  "Notices that utility services (water, heat, power) will be cancelled or terminated.":
    "הודעות על ביטול או הפסקה של שירותי תשתית (מים, חימום, חשמל).",
  "Notices that health or life insurance benefits will be cancelled or terminated (not including annuities).":
    "הודעות על ביטול או הפסקה של הטבות ביטוח בריאות או ביטוח חיים (לא כולל קצבאות).",
  "Product recall notices and notices of material failure that risk health or safety.":
    "הודעות על ריקול מוצרים והודעות על כשל מהותי שמסכן בריאות או בטיחות.",
  "Documents required to accompany the transport or handling of hazardous materials, pesticides or other toxic or dangerous materials.":
    "מסמכים שחובה לצרף להובלה או לטיפול בחומרים מסוכנים, חומרי הדברה או חומרים רעילים או מסוכנים אחרים.",
  "Most of the Uniform Commercial Code other than sales and leases (for example negotiable instruments such as promissory notes meant to be transferred).":
    "רוב הקוד המסחרי האחיד (UCC) מלבד מכירות והשכרות (למשל מסמכים סחירים כמו שטרות חוב שנועדו להעברה).",
  "Anything else your state or country requires on paper, notarized or witnessed in person, such as many real property deeds.":
    "כל דבר אחר שהמדינה או המחוז שלך דורשים על נייר, מאושר בנוטריון או בעדים באופן אישי, כמו שטרות רבים של מקרקעין.",
  "Contracts creating or transferring rights in real estate (other than rental), which most member states require in notarial form.":
    "חוזים שיוצרים או מעבירים זכויות במקרקעין (מלבד שכירות), שרוב המדינות החברות דורשות להם צורה נוטריונית.",
  "Contracts that by law need a court, public authority or notary.":
    "חוזים שלפי החוק דורשים בית משפט, רשות ציבורית או נוטריון.",
  "Suretyship and guarantee contracts given by consumers, and family or succession law matters, in many member states.":
    "חוזי ערבות שניתנו על ידי צרכנים, וענייני משפחה וירושה, במדינות חברות רבות.",
  "Anything your law requires to carry a qualified electronic signature (QES), unless this install has a signing provider and the envelope is sent with qualified signatures, each signer holding a qualified certificate.":
    "כל דבר שהחוק שלך דורש לחתום עליו בחתימה אלקטרונית מוסמכת (QES), אלא אם באתר הזה יש ספק חתימה והמעטפה נשלחת עם חתימות מוסמכות, וכל חותם מחזיק בתעודה מוסמכת.",
  "What Signudoc is": "מה זה Signudoc",
  "A tool for ordinary business agreements: sales and service contracts, NDAs, offer letters, purchase orders, consent and approval forms, and similar documents.":
    "כלי להסכמים עסקיים רגילים: חוזי מכירה ושירות, הסכמי סודיות (NDA), מכתבי הצעה, הזמנות רכש, טפסי הסכמה ואישור, ומסמכים דומים.",
  "In the US, signatures made here are electronic signatures under ESIGN and UETA (and New York's ESRA).":
    'בארה"ב, חתימות שנעשות כאן הן חתימות אלקטרוניות לפי ESIGN ו-UETA (וגם ESRA של ניו יורק).',
  "In the EU and UK, they are simple electronic signatures (SES) under eIDAS. A court cannot refuse them only because they are electronic, but you may need to show who signed. The audit certificate, the sealed PDF and the optional access code or email code help with that.":
    'באיחוד האירופי ובבריטניה הן חתימות אלקטרוניות פשוטות (SES) לפי eIDAS. בית משפט לא יכול לפסול אותן רק משום שהן אלקטרוניות, אבל ייתכן שתצטרכו להוכיח מי חתם. תעודת הביקורת, ה-PDF החתום וקוד הגישה או הקוד בדוא"ל (אופציונליים) עוזרים בכך.',
  "What Signudoc is not": "מה Signudoc אינה",
  "Not an advanced (AdES) or qualified (QES) electronic signature under eIDAS as it comes. An install can add a signing provider, and then a sender can ask each signer to sign with an advanced or qualified signature in their own name through it; without one, the seal on finished PDFs is the install's own or, with a seal certificate the organization buys, an advanced electronic seal for the organization, not for the signers.":
    "אינה חתימה אלקטרונית מתקדמת (AdES) או מוסמכת (QES) לפי eIDAS כמות שהיא. אפשר להוסיף לאתר ספק חתימה, ואז השולח יכול לבקש מכל חותם לחתום בחתימה מתקדמת או מוסמכת בשמו דרכו; בלעדיו, החותמת על קובצי PDF שהסתיימו היא של האתר עצמו או, עם תעודת חותמת שהארגון רוכש, חותמת אלקטרונית מתקדמת של הארגון, ולא של החותמים.",
  "Not a validated FDA 21 CFR Part 11 system as it comes. An administrator can turn on Part 11 mode (signers sign with their own confirmed accounts and password, and each signature shows its meaning), but your organization still has to validate the install, write and follow its own procedures, and certify its electronic signatures to the FDA.":
    "אינה מערכת מאומתת לפי FDA 21 CFR Part 11 כמות שהיא. מנהל מערכת יכול להפעיל מצב Part 11 (החותמים חותמים עם החשבונות המאושרים והסיסמה שלהם, וכל חתימה מציגה את משמעותה), אבל הארגון עדיין צריך לאמת את האתר, לכתוב נהלים משלו ולפעול לפיהם, ולהצהיר ל-FDA על החתימות האלקטרוניות שלו.",
  "Not a HIPAA-covered service. Do not send protected health information unless your organization has its own agreements and controls for every service the install uses.":
    "אינה שירות שחל עליו HIPAA. אין לשלוח מידע בריאותי מוגן אלא אם לארגון יש הסכמים ובקרות משלו לכל שירות שהאתר משתמש בו.",
  "Not a consumer-disclosure system beyond the electronic-records agreement each signer gives. If a law requires you to deliver specific consumer notices electronically, check that its own rules are met.":
    "אינה מערכת גילוי לצרכן מעבר להסכמה לרשומות אלקטרוניות שכל חותם נותן. אם החוק מחייב למסור הודעות מסוימות לצרכנים באופן אלקטרוני, יש לוודא שכללי החוק מתקיימים.",
  "Not legal advice. Whoever runs this install decides which documents it may be used for.":
    "אינה ייעוץ משפטי. מי שמפעיל את האתר הזה מחליט לאילו מסמכים מותר להשתמש בו.",
  "Signing with a provider needs the install's public address (APP_URL).":
    "חתימה עם ספק דורשת את הכתובת הציבורית של האתר (APP_URL).",
  "Signature {value} - {value2}": "חתימה {value} - {value2}",
  "The signing provider this document was sent with is not set up any more. Ask the sender to send it again.":
    "ספק החתימה ששימש לשליחת המסמך הזה אינו מוגדר יותר. יש לבקש מהשולח לשלוח אותו שוב.",
  "The signed document stored for this envelope has changed. Ask the sender for help.":
    "המסמך החתום ששמור למעטפה הזו השתנה. יש לפנות לשולח לעזרה.",
  "The stored document no longer matches the one that was sent for signing.":
    "המסמך השמור אינו תואם עוד למסמך שנשלח לחתימה.",
  "Qualified electronic signature": "חתימה אלקטרונית מוסמכת",
  "Advanced electronic signature": "חתימה אלקטרונית מתקדמת",
  "This signing session is already being completed.":
    "מפגש החתימה הזה כבר בתהליך השלמה.",
  "This signing session is not known here.": "מפגש החתימה הזה אינו מוכר כאן.",
  "This signing session has ended.": "מפגש החתימה הזה הסתיים.",
  "The signing provider is not set up any more.": "ספק החתימה אינו מוגדר יותר.",
  "Signing failed.": "החתימה נכשלה.",
  "The certificate is in the name of {subject}, not {signerName}, who this document was sent to.":
    "התעודה הונפקה על שם {subject} ולא על שם {signerName}, שאליו נשלח המסמך הזה.",
  "The prepared document changed while the signer was away.":
    "המסמך המוכן השתנה בזמן שהחותם לא היה.",
  "Automatic reminders are off for this envelope.":
    "התזכורות האוטומטיות כבויות למעטפה הזו.",
  "This envelope's next reminder is not due yet.":
    "עדיין לא הגיע מועד התזכורת הבאה של המעטפה הזו.",
  "This envelope is unavailable.": "המעטפה הזו אינה זמינה.",
  "Only sent envelopes can receive reminders.":
    "רק מעטפות שנשלחו יכולות לקבל תזכורות.",
  "This envelope is no longer waiting on a signer.":
    "המעטפה הזו כבר לא ממתינה לחותם.",
  "This request expired on {value}. Set a new deadline before sending a reminder.":
    "הבקשה הזו פגה ב-{value}. יש להגדיר מועד אחרון חדש לפני שליחת תזכורת.",
  "This envelope is signed in another app, so SignuDoc does not email its signers.":
    'המעטפה הזו נחתמת באפליקציה אחרת, ולכן SignuDoc לא שולחת דוא"ל לחותמים שלה.',
  "This envelope's deadline just changed. Try again.":
    "המועד האחרון של המעטפה הזו הרגע השתנה. יש לנסות שוב.",
  "Account {userId} holds finished envelopes and no other user can keep them. Its purge is deferred until another administrator exists or the records are exported and deleted by hand.":
    "בחשבון {userId} יש מעטפות שהסתיימו ואף משתמש אחר לא יכול לשמור אותן. המחיקה שלו נדחית עד שיהיה מנהל מערכת נוסף או עד שהרשומות ייוצאו וימחקו ידנית.",
  "Hello {ownerName},": "שלום {ownerName},",
  'Your organization keeps finished documents for a set time. "{title}" and its audit trail will be deleted on or after {value}.':
    'הארגון שלך שומר מסמכים שהסתיימו לזמן קבוע. "{title}" ויומן הביקורת שלו יימחקו ב-{value} או אחרי כן.',
  "Download the signed PDF and the certificate now if you need to keep them.":
    "אם צריך לשמור אותם, יש להוריד עכשיו את ה-PDF החתום ואת התעודה.",
  "Each choice must contain valid Unicode text":
    "כל בחירה חייבת להכיל טקסט Unicode תקין",
  "Field label must contain valid Unicode text":
    "תווית השדה חייבת להכיל טקסט Unicode תקין",
  "Only dropdown fields have choices": "רק לשדות רשימה נפתחת יש בחירות",
  "Each choice in a dropdown must be different":
    "כל בחירה ברשימה נפתחת חייבת להיות שונה",
  "Only radio buttons belong to a group": "רק לחצני רדיו שייכים לקבוצה",
  "Field width extends beyond the page bounds": "רוחב השדה חורג מגבולות העמוד",
  "Field height extends beyond the page bounds": "גובה השדה חורג מגבולות העמוד",
  "The buttons in a radio group must have the same signer and be required or optional together":
    "הלחצנים בקבוצת רדיו חייבים להיות של אותו חותם, ולהיות כולם חובה או כולם רשות",
  "Drawn signature image data is too large.":
    "נתוני תמונת החתימה המצוירת גדולים מדי.",
  "Each signer must have a unique email address.":
    'לכל חותם חייבת להיות כתובת דוא"ל ייחודית.',
  "Each signer must have a unique routing order":
    "לכל חותם חייב להיות סדר חתימה ייחודי",
  "Provide a name, an email address, or both.":
    'יש לציין שם, כתובת דוא"ל, או את שניהם.',
  "Give each signer in the template a different name.":
    "יש לתת לכל חותם בתבנית שם שונה.",
  "Each signer in the template must be unique.":
    "כל חותם בתבנית חייב להיות ייחודי.",
  "We could not confirm this request came from your browser. Reload the page and try again.":
    "לא הצלחנו לאשר שהבקשה הגיעה מהדפדפן שלך. יש לטעון את הדף מחדש ולנסות שוב.",
  "Enter a domain, such as acmecorp.com": "יש להזין דומיין, כמו acmecorp.com",
  "Mail cannot be sent from {rootDomain}. Use a domain your organization owns.":
    'אי אפשר לשלוח דוא"ל מ-{rootDomain}. יש להשתמש בדומיין שהארגון שלך הבעלים שלו.',
  "Use letters, numbers and hyphens, such as sign":
    "יש להשתמש באותיות, ספרות ומקפים, כמו sign",
  "Use letters, numbers, dots and hyphens, such as notifications":
    "יש להשתמש באותיות, ספרות, נקודות ומקפים, כמו notifications",
  "Invalid upload request.": "בקשת העלאה לא תקינה.",
  "Multipart uploads are not supported.": "העלאות Multipart אינן נתמכות.",
  "Invalid upload destination.": "יעד העלאה לא תקין.",
  "This PDF is password-protected or encrypted. Please upload an unlocked PDF.":
    "ה-PDF הזה מוגן בסיסמה או מוצפן. יש להעלות PDF לא נעול.",
  "This PDF has more than {MAX_PDF_PAGES} pages. Split it into smaller documents.":
    "ב-PDF הזה יש יותר מ-{MAX_PDF_PAGES} עמודים. יש לפצל אותו למסמכים קטנים יותר.",
  "We couldn't read this PDF. Please upload a valid file.":
    "לא הצלחנו לקרוא את ה-PDF הזה. יש להעלות קובץ תקין.",
  "This PDF uses an unsupported format. Please export it as a standard PDF.":
    "ה-PDF הזה משתמש בפורמט שאינו נתמך. יש לייצא אותו כ-PDF סטנדרטי.",
  "Upload failed. Please try again.": "ההעלאה נכשלה. יש לנסות שוב.",
  "Email delivery failed.": 'משלוח הדוא"ל נכשל.',
  "Email is not set up yet, so signers can't be emailed. An administrator can finish email setup in Settings, Organization.":
    'הדוא"ל עדיין לא מוגדר, ולכן אי אפשר לשלוח דוא"ל לחותמים. מנהל מערכת יכול להשלים את הגדרת הדוא"ל בהגדרות, ארגון.',
  "The uploaded file was not found. Please upload it again.":
    "הקובץ שהועלה לא נמצא. יש להעלות אותו שוב.",
  "Every day": "כל יום",
  "Every week": "כל שבוע",
  "Every {intervalDays} days": "כל {intervalDays} ימים",
  "Signed with {productName}; sealed so that later changes are detectable":
    "נחתם עם {productName}; חתום באופן שמאפשר לזהות שינויים מאוחרים",
  approval: "אישור",
  approve: "אישור",
  signature: "חתימה",
  sign: "חתימה",
  "Storage object not found: {key}": "אובייקט האחסון לא נמצא: {key}",
  "This site has not been set up yet.": "האתר הזה עדיין לא הוגדר.",
  "Password must be at least 15 characters":
    "הסיסמה חייבת להכיל לפחות 15 תווים",
  "Enter the setup token": "יש להזין את אסימון ההגדרה",
  "Password must be at most 128 characters":
    "הסיסמה חייבת להכיל לכל היותר 128 תווים",
  "This site already has accounts. Set the SETUP_TOKEN environment variable and redeploy to choose its administrator.":
    "באתר הזה כבר יש חשבונות. יש להגדיר את משתנה הסביבה SETUP_TOKEN ולפרסם מחדש כדי לבחור את מנהל המערכת שלו.",
  "The setup token is not correct.": "אסימון ההגדרה אינו נכון.",
  "This is not the setup token for this site":
    "זה לא אסימון ההגדרה של האתר הזה",
  "Setup is already running. Try again in a moment.":
    "ההגדרה כבר רצה. יש לנסות שוב בעוד רגע.",
  "This site has already been set up.": "האתר הזה כבר הוגדר.",
  "The database is not ready yet. Deploy again so the tables can be created.":
    "מסד הנתונים עדיין לא מוכן. יש לפרסם שוב כדי שהטבלאות ייווצרו.",
  "The administrator account was not created.": "חשבון מנהל המערכת לא נוצר.",
  "Sign in with the account that should become the administrator, then open this page again.":
    "יש להתחבר עם החשבון שאמור להפוך למנהל המערכת, ואז לפתוח שוב את הדף הזה.",
  "Verify your email address before becoming the administrator.":
    'יש לאמת את כתובת הדוא"ל לפני שהופכים למנהל מערכת.',
  "Your account was not found.": "החשבון שלך לא נמצא.",
  'Nobody is waiting for "{key}" any more.': 'אף אחד כבר לא ממתין ל-"{key}".',
  "Too many wrong passwords for this email address. Try again in 15 minutes, or reset your password.":
    'יותר מדי סיסמאות שגויות לכתובת הדוא"ל הזו. יש לנסות שוב בעוד 15 דקות, או לאפס את הסיסמה.',
  "Signed by {name} | {signedAt} | Meaning: {label}":
    "נחתם על ידי {name} | {signedAt} | משמעות: {label}",
  "Signed PDFs and audit certificates are not included here. Download them from each envelope, or ask the sender.":
    "קובצי PDF חתומים ותעודות ביקורת אינם כלולים כאן. יש להוריד אותם מכל מעטפה, או לבקש מהשולח.",
  "An envelope can have at most {limit} {value}.":
    "במעטפה אפשר לכלול לכל היותר {limit} {value}.",
  "You've already signed.": "כבר חתמת.",
  "This envelope has been completed.": "המעטפה הזו הושלמה.",
  "This envelope has been declined.": "המעטפה הזו נדחתה.",
  "This envelope has been voided.": "המעטפה הזו בוטלה.",
  "This link has expired.": "הקישור הזה פג.",
  "This signing link is no longer active.": "קישור החתימה הזה כבר לא פעיל.",
  "Drawn signatures must be submitted as PNG images.":
    "חתימות מצוירות חייבות להישלח כתמונות PNG.",
  "Drawn signature image data is empty.": "נתוני תמונת החתימה המצוירת ריקים.",
  "Choose only one option in each group of radio buttons.":
    "יש לבחור רק אפשרות אחת בכל קבוצת לחצני רדיו.",
  "Complete all required fields before finishing.":
    "יש למלא את כל שדות החובה לפני הסיום.",
  "Completed signer records must include an id.":
    "רשומות חותמים שהסתיימו חייבות לכלול מזהה.",
  "Confirm your identity to open this document.":
    "יש לאשר את זהותך כדי לפתוח את המסמך הזה.",
  "No code is needed for this link.": "הקישור הזה לא דורש קוד.",
  "The code could not be sent right now. Try again.":
    "לא ניתן היה לשלוח את הקוד כרגע. יש לנסות שוב.",
  "This check is not needed.": "הבדיקה הזו אינה נחוצה.",
  "Too many wrong access codes. Ask the sender for the code, or for a new one.":
    "יותר מדי קודי גישה שגויים. יש לבקש מהשולח את הקוד, או קוד חדש.",
  "That code has expired. Send a new one.": "הקוד הזה פג. יש לשלוח קוד חדש.",
  "That code is not right.": "הקוד הזה שגוי.",
  "That field is not yours to fill in.": "השדה הזה אינו שלך למילוי.",
  "The disclosure has changed. Reload the page to read the current one.":
    "הגילוי הנאות השתנה. יש לטעון את הדף מחדש כדי לקרוא את הנוכחי.",
  "You've already approved this document.": "כבר אישרת את המסמך הזה.",
  "Signed field": "שדה חתום",
  "This document was sent for Part 11 signatures but has no account or meaning for you. Ask the sender to send it again.":
    "המסמך הזה נשלח לחתימות Part 11 אבל אין בו חשבון או משמעות עבורך. יש לבקש מהשולח לשלוח אותו שוב.",
  "Enter your email address and password to sign.":
    'יש להזין את כתובת הדוא"ל והסיסמה כדי לחתום.',
  "The document changed while you were signing. Open your signing link again.":
    "המסמך השתנה בזמן שחתמת. יש לפתוח שוב את קישור החתימה שלך.",
  "An answer on page {page} is too long to fit in its box on the document. Shorten it to {maxCharacters} characters or fewer, or ask the sender for a bigger box.":
    "תשובה בעמוד {page} ארוכה מדי ולא נכנסת בתיבה שלה במסמך. יש לקצר אותה ל-{maxCharacters} תווים או פחות, או לבקש מהשולח תיבה גדולה יותר.",
  "This document has fields for an approver. Ask the sender to send it again.":
    "במסמך הזה יש שדות למאשר. יש לבקש מהשולח לשלוח אותו שוב.",
  "No signable fields are assigned to this signer.":
    "לא הוקצו לחותם הזה שדות לחתימה.",
  "Each field can only be submitted once.": "אפשר לשלוח כל שדה רק פעם אחת.",
  "Another signer of this step signed at the same moment.":
    "חותם אחר בשלב הזה חתם באותו רגע.",
  "Other signers were signing at the same moment. Try again.":
    "חותמים אחרים חתמו באותו רגע. יש לנסות שוב.",
  "This link is for signing, not approving.":
    "הקישור הזה מיועד לחתימה, לא לאישור.",
  "This link is for approving. Approve or reject the document from the page.":
    "הקישור הזה מיועד לאישור. יש לאשר או לדחות את המסמך מהעמוד.",
  "This document cannot be approved here. Ask the sender to send it again.":
    "אי אפשר לאשר את המסמך הזה כאן. יש לבקש מהשולח לשלוח אותו שוב.",
  "This document is not signed through a signing provider.":
    "המסמך הזה לא נחתם דרך ספק חתימה.",
  "This document is signed with a certificate in your own name. Continue from the signing page.":
    "המסמך הזה נחתם עם תעודה על שמך. יש להמשיך מעמוד החתימה.",
  "Agree to use electronic records and signatures before signing.":
    "יש להסכים לשימוש ברשומות וחתימות אלקטרוניות לפני החתימה.",
  "Unable to save one or more field values.":
    "לא ניתן לשמור ערך שדה אחד או יותר.",
  "Unable to activate the next signer for this envelope.":
    "לא ניתן להפעיל את החותם הבא במעטפה הזו.",
  "Unable to finalize this completed envelope.":
    "לא ניתן לסיים את המעטפה שהושלמה.",
  "This envelope changed while you were declining. Open your signing link again.":
    "המעטפה הזו השתנתה בזמן שדחית. יש לפתוח שוב את קישור החתימה שלך.",
  "Anyone can create an account.": "כל אחד יכול ליצור חשבון.",
  "Accounts can be created with an email address at {value}.":
    'אפשר ליצור חשבונות עם כתובת דוא"ל ב-{value}.',
  "Give the team a name.": "יש לתת לצוות שם.",
  "Keep the team's name to 80 characters.": "שם הצוות יכול להכיל עד 80 תווים.",
  "Check what you entered.": "יש לבדוק את מה שהוזן.",
  "Only an administrator can change teams.": "רק מנהל מערכת יכול לשנות צוותים.",
  "That team no longer exists.": "הצוות הזה כבר לא קיים.",
  "There is already a team with that name.": "כבר יש צוות בשם הזה.",
  "Nobody has an account with that email address. They need one before they can join a team.":
    'לאף אחד אין חשבון עם כתובת הדוא"ל הזו. הוא צריך חשבון לפני שיוכל להצטרף לצוות.',
  "That person is not on this team.": "האדם הזה אינו בצוות הזה.",
  "This template can no longer be used. Delete it, then save the document as a template again.":
    "אי אפשר להשתמש יותר בתבנית הזו. יש למחוק אותה ואז לשמור את המסמך כתבנית שוב.",
  "You have {MAX_TEMPLATES_PER_USER} templates, which is the most an account can keep. Delete one to save another.":
    "יש לך {MAX_TEMPLATES_PER_USER} תבניות, והמקסימום לחשבון הוא זה. יש למחוק אחת כדי לשמור נוספת.",
  "Add at least one signer before saving this as a template.":
    "יש להוסיף לפחות חותם אחד לפני שמירה כתבנית.",
  "The signers of this envelope have changed. Reload the page and try again.":
    "החותמים של המעטפה הזו השתנו. יש לטעון את הדף מחדש ולנסות שוב.",
  "This envelope's document is no longer available, so it cannot be saved as a template.":
    "המסמך של המעטפה הזו כבר לא זמין, ולכן אי אפשר לשמור אותה כתבנית.",
  "Name one person for each signer in this template.":
    "יש לציין אדם אחד לכל חותם בתבנית הזו.",
  "The template's document could not be deleted, so the template was kept. Try again in a moment.":
    "לא ניתן היה למחוק את מסמך התבנית, ולכן התבנית נשמרה. יש לנסות שוב בעוד רגע.",
  "This account signs in with single sign-on{providerQualifier} and has no {productName} password. Two-step sign-in is managed by your identity provider instead of here.{requirementNote}":
    "החשבון הזה מתחבר בכניסה חד-פעמית{providerQualifier} ואין לו סיסמה ב-{productName}. הכניסה הדו-שלבית מנוהלת אצל ספק הזהות ולא כאן.{requirementNote}",
  "After your password, {productName} asks for a 6-digit code from an authenticator app on your phone, such as 1Password, Google Authenticator or Microsoft Authenticator. Someone who learns your password still cannot sign in.{value}":
    "אחרי הסיסמה, {productName} מבקשת קוד בן 6 ספרות מאפליקציית אימות בטלפון שלך, כמו 1Password, Google Authenticator או Microsoft Authenticator. מי שלומד את הסיסמה שלך עדיין לא יכול להתחבר.{value}",
  "Envelope title must be {ENVELOPE_TITLE_MAX_LENGTH} characters or fewer.":
    "כותרת המעטפה יכולה להכיל עד {ENVELOPE_TITLE_MAX_LENGTH} תווים.",
  "Maximum {ENVELOPE_TITLE_MAX_LENGTH} characters reached.":
    "הגעת למקסימום של {ENVELOPE_TITLE_MAX_LENGTH} תווים.",
  "Vendor agreement - two signer flow": "הסכם ספק - זרימה עם שני חותמים",
  "Missing required environment variable: {variableName}":
    "חסר משתנה סביבה נדרש: {variableName}",
  "Expected a SHA-256 value.": "ציפינו לערך SHA-256.",
  "Webhooks are for self-hosted installs.":
    "Webhooks מיועדים לאתרים באירוח עצמי.",
  "Something went wrong. Try again.": "משהו השתבש. יש לנסות שוב.",
  "Send the request as a JSON object.": "יש לשלוח את הבקשה כאובייקט JSON.",
  "An install can have up to {MAX_WEBHOOK_ENDPOINTS} webhook endpoints. Remove one first.":
    "באתר אפשר להגדיר עד {MAX_WEBHOOK_ENDPOINTS} נקודות קצה של webhook. יש להסיר אחת קודם.",
  "This endpoint's old secret still signs until {value}, so receivers can switch. Make another new secret after that, or remove the endpoint and add it again to replace its secret now.":
    "סוד הנקודה הישן עדיין חותם עד {value}, כדי שהמקבלים יספיקו לעבור. אפשר ליצור סוד חדש נוסף אחרי כן, או להסיר את נקודת הקצה ולהוסיף אותה מחדש כדי להחליף את הסוד שלה מיד.",
  "Step 3 of 4": "שלב 3 מתוך 4",
  "Must be at least 15 characters": "לפחות 15 תווים",
  "Shown in the header and in every email this site sends.": "מוצג בכותרת ובכל מייל שהאתר שולח.",
  "Separate several domains with commas.": "כמה דומיינים מפרידים בפסיקים.",
  "15 to 128 characters. Let your password manager make one.": "15 עד 128 תווים. מומלץ לתת למנהל הסיסמאות ליצור אחת.",
  "The value of the SETUP_TOKEN environment variable on this deployment.": "הערך של משתנה הסביבה SETUP_TOKEN בפריסה הזו.",
  "Type the email again to confirm erasure. This cannot be undone.": "יש להקליד שוב את המייל לאישור המחיקה. אי אפשר לבטל את הפעולה.",
  "e.g., NDA - Client Bravo": "לדוגמה: הסכם סודיות - לקוח ברבו",
  "6-digit code": "קוד בן 6 ספרות",
  "Signers and people with an account are told to write here for help, and replies to this site's emails come here. You can change it in Settings.": "חותמים ובעלי חשבון מופנים לכתובת הזו לקבלת עזרה, ותשובות למיילים של האתר מגיעות אליה. אפשר לשנות אותה בהגדרות.",
};
