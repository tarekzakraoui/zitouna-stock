// Zitouna Stock – shelf labels.
// Copyright © 2026 Tarek Zakraoui. All rights reserved.
// Loaded only when the page is opened. It never changes a product (it can add one, after asking):
// the only thing it saves is the "labels" collection (one document per label).
// Every label is drawn from one list of shapes measured in millimetres (see layout),
// so what is on the screen and what will be printed are the same.

import {POSTERS, THEMES, HEADS, EDGE, contrast, layoutPoster, cutout, outline} from "./poster.js";

const TX = {
fr: {deal: "Type d'offre", d_price: "Prix baissé", d_pct: "Remise en %", d_nfor: "Plusieurs pour un prix (2 pour…)", d_bogo: "1 acheté = 1 offert", d_xfory: "Achetés + offerts (2 + 1…)", d_second: "Remise sur le 2e, 3e…", d_custom: "Votre propre offre", normal: "Prix normal (DT)", dpct: "Remise (%)", nItems: "Nombre d'articles", nKilo: "Nombre de kilos", dealP: "Prix pour le tout (DT)", nPay: "Achetés", nFree: "Offerts", nth: "Sur le combien ?", dF: "Texte de l'offre en français", dA: "Texte de l'offre en arabe", eDeal: "Vérifiez les chiffres de l'offre.", eDealT: "Écrivez le texte de l'offre.", eCheaper: "L'offre doit coûter moins cher que le prix normal.",
  pfT: "Votre bénéfice (vous seul le voyez)", pfNoLink: "Choisissez d'abord un produit pour voir le bénéfice.", pfNoCost: "Ajoutez le prix d'achat du produit pour voir le bénéfice.", pfNorm: "Sans offre", pfDeal: "Avec l'offre", pfEach: "{x} DT par article ({p} %)", pfKilo: "{x} DT par kilo ({p} %)", pfTot: "Le client paie {t} DT pour {n}, qui vous coûte {c} DT : il vous reste {x} DT.", pfMore: "Il faut vendre environ {k} fois plus d'articles pour gagner autant qu'avant.", pfLoss: "Attention : vous perdez {x} DT à chaque vente de cette offre.", pfZero: "Attention : vous ne gagnez rien sur cette offre.", till: "L'étiquette affiche l'offre. Vérifiez que la caisse applique le même prix.",
  prT: "Imprimer des étiquettes", pr: "Imprimer des étiquettes", prHelp: "Choisissez combien d'étiquettes imprimer de chaque modèle.", all: "Une de chaque", none0: "Tout enlever", less: "Moins", more: "Plus", sum: "Étiquettes : {n} · Feuilles A4 : {p}", make: "Créer le PDF", making: "Création du PDF…", open: "Ouvrir le PDF", share: "Imprimer ou partager", dl: "Télécharger", how: "Dans la fenêtre d'impression, choisissez A4 et « 100 % » ou « Taille réelle ». Mesurez ensuite le trait en bas de la feuille : il doit faire 50 mm.", rule: "Ce trait doit mesurer 50 mm. Sinon, réimprimez à « 100 % » ou « Taille réelle ».", page: "Feuille {a} / {b}", chgS: "Le prix du produit a changé ({b} DT). Demandez au responsable avant d'imprimer.", pdfErr: "Le PDF n'a pas pu être créé. Réessayez.", morePg: "Autres feuilles dans le PDF : {n}", noneS: "Pas encore d'étiquette. Le responsable doit d'abord en créer.", noRulesS: "Les étiquettes ne sont pas encore disponibles. Prévenez le responsable.",
  title: "Étiquettes de rayon", add: "+ Nouvelle étiquette", newT: "Nouvelle étiquette", editT: "Modifier l'étiquette", search: "Chercher une étiquette", empty: "Pas encore d'étiquette.", emptyQ: "Aucune étiquette trouvée.", load: "Chargement…", back: "Retour",
  noRules: "Les étiquettes ne sont pas encore autorisées dans Firebase. Publiez les nouvelles règles (firestore.rules), puis revenez ici.", noFont: "Les polices n'ont pas pu se charger. Ouvrez cette page une fois avec Internet.", edit: "Modifier", dup: "Dupliquer", del: "Supprimer", delQ: "Supprimer l'étiquette « {x} » ? Le produit n'est pas touché.", deleted: "Étiquette supprimée",
  save: "Enregistrer l'étiquette", saved: "Étiquette enregistrée", copyMsg: "Copie prête. Changez-la puis enregistrez.", leave: "Quitter sans enregistrer les changements ?", unsaved: "Une étiquette n'est pas enregistrée", go: "Continuer",
  imp: "Remplir depuis un produit", impPh: "Nom ou code-barres du produit", impNo: "Aucun produit trouvé.", linked: "Produit lié : {x}", unlink: "Détacher", gone: "Le produit n'est plus dans le stock.", chg: "Le prix du produit a changé : {a} → {b}", upd: "Mettre à jour", updDone: "Prix de l'étiquette mis à jour",
  style: "Style", simple: "Simple", promo: "Promo", weight: "Au poids", new: "Nouveau", fr: "Nom en français", ar: "Nom en arabe", qty: "Contenu (facultatif)", none: "Aucun", price: "Prix (DT)", priceK: "Prix du kilo (DT)", old: "Ancien prix (DT)", w: "Vendu au kilo", tagF: "Mention en français", tagA: "Mention en arabe", code: "Code-barres",
  colors: "Couleurs", cBand: "Bandeau", cBg: "Fond", cPrice: "Prix", reset: "Couleurs du style", size: "Taille et mise en page", custom: "Autre taille", wmm: "Largeur (mm)", hmm: "Hauteur (mm)", sBar: "Afficher le code-barres", sUnit: "Afficher le prix au kilo ou au litre", left: "Code-barres à gauche",
  eName: "Écrivez un nom.", ePrice: "Vérifiez le prix.", eOld: "L'ancien prix doit être plus haut que le prix promo.", eSize: "Largeur : 60 à 190 mm. Hauteur : 26 à 120 mm.", eQty: "Vérifiez le contenu.", wBar: "Le code-barres est trop large pour cette étiquette. Agrandissez-la ou masquez le code-barres.", wName: "Le nom est trop long pour cette étiquette.", wDeal: "Le texte de l'offre est trop long pour cette étiquette.", real: "Taille réelle : {a} × {b} mm", preview: "Aperçu de l'étiquette"},
ar: {deal: "نوع العرض", d_price: "سعر مخفّض", d_pct: "تخفيض بالنسبة المئوية", d_nfor: "عدة قطع بسعر واحد (2 بـ…)", d_bogo: "اشترِ 1 وخذ 1 مجانًا", d_xfory: "مشتراة + مجانية (2 + 1…)", d_second: "تخفيض على القطعة 2 أو 3…", d_custom: "عرض خاص بك", normal: "السعر العادي (د.ت)", dpct: "التخفيض (%)", nItems: "عدد القطع", nKilo: "عدد الكيلوغرامات", dealP: "السعر الإجمالي (د.ت)", nPay: "مدفوعة", nFree: "مجانية", nth: "على القطعة رقم", dF: "نص العرض بالفرنسية", dA: "نص العرض بالعربية", eDeal: "تحقق من أرقام العرض.", eDealT: "اكتب نص العرض.", eCheaper: "يجب أن يكون العرض أرخص من السعر العادي.",
  pfT: "ربحك (أنت وحدك تراه)", pfNoLink: "اختر منتجًا أولاً لترى الربح.", pfNoCost: "أضف سعر شراء المنتج لترى الربح.", pfNorm: "بدون عرض", pfDeal: "مع العرض", pfEach: "{x} د.ت لكل قطعة ({p}%)", pfKilo: "{x} د.ت لكل كيلو ({p}%)", pfTot: "يدفع الزبون {t} د.ت مقابل {n}، وتكلفك {c} د.ت: يبقى لك {x} د.ت.", pfMore: "يجب أن تبيع حوالي {k} أضعاف الكمية لتربح مثل السابق.", pfLoss: "انتبه: تخسر {x} د.ت في كل مرة يباع فيها هذا العرض.", pfZero: "انتبه: لا تربح شيئًا من هذا العرض.", till: "الملصق يعرض العرض فقط. تأكد من أن الكاسة تطبق السعر نفسه.",
  prT: "طباعة الملصقات", pr: "طباعة الملصقات", prHelp: "اختر عدد النسخ من كل ملصق.", all: "واحد من كل ملصق", none0: "إزالة الكل", less: "أقل", more: "أكثر", sum: "الملصقات: {n} · أوراق A4: {p}", make: "إنشاء ملف PDF", making: "جارٍ إنشاء الملف…", open: "فتح الملف", share: "طباعة أو مشاركة", dl: "تنزيل", how: "في نافذة الطباعة اختر A4 و«100%» أو «الحجم الحقيقي». ثم قِس الخط أسفل الورقة: يجب أن يكون طوله 50 مم.", rule: "يجب أن يكون طول هذا الخط 50 مم. وإلا أعد الطباعة بنسبة 100% أو بالحجم الحقيقي.", page: "ورقة {a} / {b}", chgS: "تغيّر سعر المنتج ({b} د.ت). اسأل المسؤول قبل الطباعة.", pdfErr: "تعذر إنشاء الملف. حاول مرة أخرى.", morePg: "أوراق أخرى في الملف: {n}", noneS: "لا توجد ملصقات بعد. يجب أن ينشئها المسؤول أولاً.", noRulesS: "الملصقات غير متاحة بعد. أخبر المسؤول.",
  title: "ملصقات الرفوف", add: "+ ملصق جديد", newT: "ملصق جديد", editT: "تعديل الملصق", search: "ابحث عن ملصق", empty: "لا توجد ملصقات بعد.", emptyQ: "لم يتم العثور على أي ملصق.", load: "جارٍ التحميل…", back: "رجوع",
  noRules: "الملصقات غير مسموح بها بعد في Firebase. انشر القواعد الجديدة (firestore.rules) ثم عد إلى هنا.", noFont: "تعذر تحميل الخطوط. افتح هذه الصفحة مرة واحدة مع الإنترنت.", edit: "تعديل", dup: "نسخ", del: "حذف", delQ: "حذف الملصق «{x}»؟ لن يتغير المنتج.", deleted: "تم حذف الملصق",
  save: "حفظ الملصق", saved: "تم حفظ الملصق", copyMsg: "النسخة جاهزة. عدّلها ثم احفظها.", leave: "الخروج دون حفظ التغييرات؟", unsaved: "يوجد ملصق غير محفوظ", go: "متابعة",
  imp: "تعبئة من منتج", impPh: "اسم المنتج أو الباركود", impNo: "لم يتم العثور على أي منتج.", linked: "المنتج المرتبط: {x}", unlink: "فك الارتباط", gone: "المنتج لم يعد في المخزون.", chg: "تغيّر سعر المنتج: {a} ← {b}", upd: "تحديث", updDone: "تم تحديث سعر الملصق",
  style: "النمط", simple: "عادي", promo: "تخفيض", weight: "بالوزن", new: "جديد", fr: "الاسم بالفرنسية", ar: "الاسم بالعربية", qty: "المحتوى (اختياري)", none: "بدون", price: "السعر (د.ت)", priceK: "سعر الكيلو (د.ت)", old: "السعر القديم (د.ت)", w: "يباع بالكيلو", tagF: "العبارة بالفرنسية", tagA: "العبارة بالعربية", code: "الباركود",
  colors: "الألوان", cBand: "الشريط", cBg: "الخلفية", cPrice: "السعر", reset: "ألوان النمط", size: "الحجم والتخطيط", custom: "حجم آخر", wmm: "العرض (مم)", hmm: "الارتفاع (مم)", sBar: "إظهار الباركود", sUnit: "إظهار سعر الكيلو أو اللتر", left: "الباركود على اليسار",
  eName: "اكتب الاسم.", ePrice: "تحقق من السعر.", eOld: "يجب أن يكون السعر القديم أعلى من سعر التخفيض.", eSize: "العرض: من 60 إلى 190 مم. الارتفاع: من 26 إلى 120 مم.", eQty: "تحقق من المحتوى.", wBar: "الباركود أعرض من هذا الملصق. كبّر الملصق أو أخفِ الباركود.", wName: "الاسم طويل جدًا لهذا الملصق.", wDeal: "نص العرض طويل جدًا لهذا الملصق.", real: "الحجم الحقيقي: {a} × {b} مم", preview: "معاينة الملصق"},
en: {deal: "Type of deal", d_price: "Lower price", d_pct: "% off", d_nfor: "Several for one price (2 for…)", d_bogo: "Buy one, get one free", d_xfory: "Buy some, get some free (2 + 1…)", d_second: "% off the 2nd, 3rd…", d_custom: "Your own deal", normal: "Normal price (DT)", dpct: "Discount (%)", nItems: "Number of items", nKilo: "Number of kilos", dealP: "Price for all of them (DT)", nPay: "Paid for", nFree: "Free", nth: "Which one is reduced?", dF: "Deal text in French", dA: "Deal text in Arabic", eDeal: "Check the numbers of the deal.", eDealT: "Write the text of the deal.", eCheaper: "The deal must cost less than the normal price.",
  pfT: "Your profit (only you see this)", pfNoLink: "Choose a product first to see the profit.", pfNoCost: "Add the product's cost price to see the profit.", pfNorm: "Without the deal", pfDeal: "With the deal", pfEach: "{x} DT per item ({p}%)", pfKilo: "{x} DT per kilo ({p}%)", pfTot: "The customer pays {t} DT for {n}, which cost you {c} DT: you keep {x} DT.", pfMore: "You need to sell about {k} times as many to earn the same as before.", pfLoss: "Careful: you lose {x} DT each time this deal is sold.", pfZero: "Careful: you earn nothing on this deal.", till: "The label only shows the deal. Check that the till charges the same price.",
  prT: "Print labels", pr: "Print labels", prHelp: "Choose how many of each label to print.", all: "One of each", none0: "Clear all", less: "Fewer", more: "More", sum: "Labels: {n} · A4 sheets: {p}", make: "Create the PDF", making: "Creating the PDF…", open: "Open the PDF", share: "Print or share", dl: "Download", how: "In the print window, choose A4 and “100%” or “Actual size”. Then measure the line at the bottom of the sheet: it must be 50 mm.", rule: "This line must measure 50 mm. If not, print again at “100%” or “Actual size”.", page: "Sheet {a} / {b}", chgS: "The product's price has changed ({b} DT). Ask the manager before printing.", pdfErr: "The PDF could not be created. Try again.", morePg: "More sheets in the PDF: {n}", noneS: "No labels yet. The manager needs to create them first.", noRulesS: "Labels aren't available yet. Tell the manager.",
  title: "Shelf labels", add: "+ New label", newT: "New label", editT: "Edit label", search: "Find a label", empty: "No labels yet.", emptyQ: "No label found.", load: "Loading…", back: "Back",
  noRules: "Labels aren't allowed in Firebase yet. Publish the new rules (firestore.rules), then come back here.", noFont: "The fonts could not load. Open this page once with the internet on.", edit: "Edit", dup: "Duplicate", del: "Delete", delQ: "Delete the label “{x}”? The product is not touched.", deleted: "Label deleted",
  save: "Save label", saved: "Label saved", copyMsg: "Copy ready. Change it, then save.", leave: "Leave without saving your changes?", unsaved: "A label is not saved", go: "Continue",
  imp: "Fill from a product", impPh: "Product name or barcode", impNo: "No product found.", linked: "Linked product: {x}", unlink: "Unlink", gone: "The product is no longer in the stock.", chg: "The product's price has changed: {a} → {b}", upd: "Update", updDone: "Label price updated",
  style: "Style", simple: "Simple", promo: "Promo", weight: "By weight", new: "New", fr: "Name in French", ar: "Name in Arabic", qty: "Contents (optional)", none: "None", price: "Price (DT)", priceK: "Price per kilo (DT)", old: "Old price (DT)", w: "Sold by the kilo", tagF: "Tag in French", tagA: "Tag in Arabic", code: "Barcode",
  colors: "Colours", cBand: "Band", cBg: "Background", cPrice: "Price", reset: "Style colours", size: "Size and layout", custom: "Other size", wmm: "Width (mm)", hmm: "Height (mm)", sBar: "Show the barcode", sUnit: "Show the price per kilo or litre", left: "Barcode on the left",
  eName: "Write a name.", ePrice: "Check the price.", eOld: "The old price must be higher than the promo price.", eSize: "Width: 60 to 190 mm. Height: 26 to 120 mm.", eQty: "Check the contents.", wBar: "The barcode is too wide for this label. Make the label bigger or hide the barcode.", wName: "The name is too long for this label.", wDeal: "The deal text is too long for this label.", real: "Real size: {a} × {b} mm", preview: "Label preview"}
};

Object.assign(TX.fr, {addC: "+ Nouvelle carte promo (demi-A4)", newC: "Nouvelle carte promo", editC: "Modifier la carte", cardS: "Carte demi-A4 (148 × 210 mm)", cardH: "Deux cartes par feuille A4 : une seule coupe au milieu."});
Object.assign(TX.ar, {addC: "+ بطاقة عرض جديدة (نصف A4)", newC: "بطاقة عرض جديدة", editC: "تعديل البطاقة", cardS: "بطاقة نصف A4 (148 × 210 مم)", cardH: "بطاقتان في كل ورقة A4: قصّة واحدة في الوسط."});
Object.assign(TX.en, {addC: "+ New promo card (half A4)", newC: "New promo card", editC: "Edit the card", cardS: "Half-A4 card (148 × 210 mm)", cardH: "Two cards per A4 sheet: a single cut down the middle."});

Object.assign(TX.fr, {addP: "+ Nouvelle affiche ou banderole", newP: "Nouvelle affiche", editP: "Modifier l'affiche", d_forpay: "3 pour le prix de 2", nGet: "Articles pris", nPaid: "Articles payés", mix: "Au choix dans la gamme (mix & match)",
  look: "Modèle", tHalf: "Deux parties", tFull: "Toute la couleur", shape: "Forme derrière le prix", s_none: "Aucune", s_burst: "Éclat", s_round: "Rond", themes: "Couleurs prêtes", cShape: "Forme", heads: "Accroche", headPick: "Choisir une accroche…", hF: "Accroche en français", hA: "Accroche en arabe", mF: "Message en français", mA: "Message en arabe", mPh: "ex. Jusqu'au 15 janvier", shop: "Nom en bas",
  photo: "Photo", phAdd: "Choisir une photo", phChg: "Changer la photo", phDel: "Enlever la photo", phMove: "Déplacez la photo avec le doigt sur l'aperçu.", phZoom: "Taille de la photo", cut: "Enlever le fond uni", cutT: "Force du détourage", phBad: "Cette photo n'a pas pu s'ouvrir.", phRules: "Affiche enregistrée sans la photo : publiez d'abord les nouvelles règles Firebase.", phWait: "Chargement de la photo…",
  wPic: "La photo est trop petite pour cette taille : elle sera floue. Prenez une photo plus grande ou réduisez-la.", turn: "À l'horizontale", wcm: "Largeur (cm)", hcm: "Hauteur (cm)", eSizeP: "Taille : de 10 à 500 cm.", realP: "Taille réelle : {a} × {b} cm", eNameP: "Écrivez un nom, une accroche ou un message.", sumP: "Modèles : {n} · Pages : {p}", howP: "Le PDF est déjà à la taille réelle. Envoyez-le à l'imprimeur, par exemple par e-mail ou WhatsApp (en document). Les A4 s'impriment chez vous à « 100 % »."});
Object.assign(TX.ar, {addP: "+ ملصق كبير أو لافتة جديدة", newP: "ملصق كبير جديد", editP: "تعديل الملصق الكبير", d_forpay: "3 بسعر 2", nGet: "عدد القطع", nPaid: "القطع المدفوعة", mix: "على اختيار الزبون (تشكيلة)",
  look: "التصميم", tHalf: "جزآن", tFull: "لون كامل", shape: "الشكل خلف السعر", s_none: "بدون", s_burst: "نجمة", s_round: "دائرة", themes: "ألوان جاهزة", cShape: "الشكل", heads: "العنوان", headPick: "اختر عنوانًا…", hF: "العنوان بالفرنسية", hA: "العنوان بالعربية", mF: "الرسالة بالفرنسية", mA: "الرسالة بالعربية", mPh: "مثلاً: Jusqu'au 15 janvier", shop: "الاسم في الأسفل",
  photo: "الصورة", phAdd: "اختيار صورة", phChg: "تغيير الصورة", phDel: "إزالة الصورة", phMove: "حرّك الصورة بإصبعك على المعاينة.", phZoom: "حجم الصورة", cut: "إزالة الخلفية الموحدة", cutT: "قوة القص", phBad: "تعذر فتح هذه الصورة.", phRules: "حُفظ الملصق بدون الصورة: انشر قواعد Firebase الجديدة أولاً.", phWait: "تحميل الصورة…",
  wPic: "الصورة صغيرة على هذا الحجم وستكون غير واضحة. استعمل صورة أكبر أو صغّرها.", turn: "أفقي", wcm: "العرض (سم)", hcm: "الارتفاع (سم)", eSizeP: "الحجم: من 10 إلى 500 سم.", realP: "الحجم الحقيقي: {a} × {b} سم", eNameP: "اكتب اسمًا أو عنوانًا أو رسالة.", sumP: "النماذج: {n} · الصفحات: {p}", howP: "ملف PDF بالحجم الحقيقي. أرسله إلى المطبعة بالبريد أو واتساب (كمستند). صفحات A4 تُطبع عندك بحجم 100%."});
Object.assign(TX.en, {addP: "+ New poster or banner", newP: "New poster", editP: "Edit the poster", d_forpay: "3 for the price of 2", nGet: "Items taken", nPaid: "Items paid for", mix: "Any mix from the range (mix & match)",
  look: "Layout", tHalf: "Two halves", tFull: "Full colour", shape: "Shape behind the price", s_none: "None", s_burst: "Burst", s_round: "Round", themes: "Ready-made colours", cShape: "Shape", heads: "Headline", headPick: "Choose a headline…", hF: "Headline in French", hA: "Headline in Arabic", mF: "Message in French", mA: "Message in Arabic", mPh: "e.g. Jusqu'au 15 janvier", shop: "Name at the bottom",
  photo: "Photo", phAdd: "Choose a photo", phChg: "Change the photo", phDel: "Remove the photo", phMove: "Move the photo with your finger on the preview.", phZoom: "Photo size", cut: "Remove the plain background", cutT: "Cut-out strength", phBad: "This photo couldn't be opened.", phRules: "Saved without the photo: publish the new Firebase rules first.", phWait: "Loading the photo…",
  wPic: "The photo is too small for this size and will look blurry. Use a bigger photo or make it smaller.", turn: "Landscape", wcm: "Width (cm)", hcm: "Height (cm)", eSizeP: "Size: 10 to 500 cm.", realP: "Real size: {a} × {b} cm", eNameP: "Write a name, a headline or a message.", sumP: "Designs: {n} · Pages: {p}", howP: "The PDF is already at real size. Send it to the print shop, for example by email or WhatsApp (as a document). A4 pages print at home at \"100%\"."});

Object.assign(TX.fr, {tlT: "À la caisse", tlOff: "Cette offre n'est pas appliquée à la caisse.", tlOn: "✓ Active à la caisse : {x}", tlWait: "Prévue à la caisse : {x}", tlOver: "Terminée à la caisse : {x}", tlDiff: "⚠ La caisse a une autre offre : {x}", tlGo: "Appliquer à la caisse", tlUp: "Mettre la caisse à jour", tlStop: "Arrêter à la caisse", tlFrom: "Du (facultatif)", tlTo: "Au (facultatif)",
  tlAsk: "Appliquer à la caisse ?\n{n} : {x}{d}", tlAskS: "Arrêter cette offre à la caisse ?\n{n} : {x}", tlDone: "Offre envoyée à la caisse", tlStopped: "Offre arrêtée à la caisse", tlNeed: "Choisissez d'abord un produit en haut de la page (« Remplir depuis un produit »).", tlCust: "Une offre écrite à la main ne peut pas être envoyée à la caisse. Choisissez un autre type d'offre.", tlLow: "Le prix de l'offre doit être plus bas que le prix du produit en caisse : {x}.", tlAppr: "Ce produit attend encore votre approbation.", tlKg: "Cette offre ne marche à la caisse qu'avec des produits à la pièce.", tlNet: "Pas envoyé. Vérifiez Internet et réessayez.", tlNo: "Firebase a refusé. Connectez-vous comme gérant.", tlDate: "La date de fin est avant la date de début.", tlOld: "Le prix normal écrit ici ({a}) n'est pas celui du produit ({b}). La caisse utilise celui du produit.", tlDel: "Cette offre est encore active à la caisse. L'arrêter aussi ?", tlMix: "Produits que le client peut mélanger", tlMixA: "Ajouter un produit…", tlNote: "La caisse reçoit l'offre dès qu'elle est connectée à Firebase.",
  dl_to: "du {a} au {b}", dl_f: "à partir du {a}", dl_t: "jusqu'au {b}", chgU: "Le produit est maintenant vendu {u}.", uK: "au kilo", uP: "à la pièce"});
Object.assign(TX.ar, {tlT: "في الصندوق", tlOff: "هذا العرض غير مطبق في الصندوق.", tlOn: "✓ مفعّل في الصندوق: {x}", tlWait: "مبرمج في الصندوق: {x}", tlOver: "انتهى في الصندوق: {x}", tlDiff: "⚠ في الصندوق عرض آخر: {x}", tlGo: "تطبيق في الصندوق", tlUp: "تحديث الصندوق", tlStop: "إيقاف في الصندوق", tlFrom: "من (اختياري)", tlTo: "إلى (اختياري)",
  tlAsk: "تطبيق في الصندوق؟\n{n}: {x}{d}", tlAskS: "إيقاف هذا العرض في الصندوق؟\n{n}: {x}", tlDone: "أُرسل العرض إلى الصندوق", tlStopped: "أوقف العرض في الصندوق", tlNeed: "اختر منتجًا أولاً في أعلى الصفحة.", tlCust: "لا يمكن إرسال عرض مكتوب يدويًا إلى الصندوق. اختر نوعًا آخر.", tlLow: "يجب أن يكون سعر العرض أقل من سعر المنتج في الصندوق: {x}.", tlAppr: "هذا المنتج ينتظر موافقتك.", tlKg: "هذا العرض للمنتجات المباعة بالقطعة فقط.", tlNet: "لم يُرسل. تحقق من الإنترنت وأعد المحاولة.", tlNo: "رفض Firebase. سجّل الدخول كمدير.", tlDate: "تاريخ النهاية قبل تاريخ البداية.", tlOld: "السعر العادي هنا ({a}) يختلف عن سعر المنتج ({b}). الصندوق يستعمل سعر المنتج.", tlDel: "هذا العرض ما زال مفعّلًا في الصندوق. هل توقفه أيضًا؟", tlMix: "المنتجات التي يمكن خلطها", tlMixA: "إضافة منتج…", tlNote: "يصل العرض إلى الصندوق عند اتصاله بـ Firebase.",
  dl_to: "من {a} إلى {b}", dl_f: "ابتداءً من {a}", dl_t: "حتى {b}", chgU: "المنتج يُباع الآن {u}.", uK: "بالكيلو", uP: "بالقطعة"});
Object.assign(TX.en, {tlT: "At the till", tlOff: "This deal is not applied at the till.", tlOn: "✓ On at the till: {x}", tlWait: "Planned at the till: {x}", tlOver: "Finished at the till: {x}", tlDiff: "⚠ The till has a different deal: {x}", tlGo: "Apply at the till", tlUp: "Update the till", tlStop: "Stop at the till", tlFrom: "From (optional)", tlTo: "To (optional)",
  tlAsk: "Apply at the till?\n{n}: {x}{d}", tlAskS: "Stop this deal at the till?\n{n}: {x}", tlDone: "Deal sent to the till", tlStopped: "Deal stopped at the till", tlNeed: "First choose a product at the top of the page (\"Fill from a product\").", tlCust: "A deal in your own words can't be sent to the till. Choose another type of deal.", tlLow: "The deal must be cheaper than the product's price at the till: {x}.", tlAppr: "This product is still waiting for your approval.", tlKg: "At the till this deal only works with products sold by the piece.", tlNet: "Not sent. Check the internet and try again.", tlNo: "Firebase refused. Sign in as manager.", tlDate: "The end date is before the start date.", tlOld: "The normal price written here ({a}) is not the product's ({b}). The till uses the product's.", tlDel: "This deal is still on at the till. Stop it too?", tlMix: "Products the customer can mix", tlMixA: "Add a product…", tlNote: "The till gets the deal as soon as it is connected to Firebase.",
  dl_to: "from {a} to {b}", dl_f: "from {a}", dl_t: "until {b}", chgU: "The product is now sold {u}.", uK: "by the kilo", uP: "by the piece"});

Object.assign(TX.fr, {code: "Numéro ou code-barres", codePh: "Vide : l'application en choisit un", lkAdd: "Ce produit n'est pas encore dans l'application. L'ajouter ?\n{n}\nPrix : {p} DT{k}\nNuméro : {c}", lkMis: "Cette étiquette est liée à {n}, numéro {a}, mais vous avez écrit {b}.\nRemettre le numéro du produit ({a}) ?", lkNo: "Pas encore lié à un produit.", lkGo: "Lier", lkDone: "Lié à {n}", lkNew: "Produit ajouté et lié : {n}", lkWait: "Produit ajouté. Le gérant doit l'approuver.", lkPrice: "Écrivez d'abord le nom et le prix normal.", perK: " / kg"});
Object.assign(TX.ar, {code: "الرقم أو الباركود", codePh: "فارغ: يختار التطبيق رقمًا", lkAdd: "هذا المنتج غير موجود في التطبيق بعد. هل تضيفه؟\n{n}\nالسعر: {p} د.ت{k}\nالرقم: {c}", lkMis: "هذا الملصق مرتبط بـ {n} رقم {a}، لكنك كتبت {b}.\nهل ترجع رقم المنتج ({a})؟", lkNo: "غير مرتبط بمنتج بعد.", lkGo: "ربط", lkDone: "مرتبط بـ {n}", lkNew: "أُضيف المنتج ورُبط: {n}", lkWait: "أُضيف المنتج. يجب أن يوافق عليه المدير.", lkPrice: "اكتب أولاً الاسم والسعر العادي.", perK: " / كغ"});
Object.assign(TX.en, {code: "Number or barcode", codePh: "Empty: the app chooses one", lkAdd: "This product isn't in the app yet. Add it?\n{n}\nPrice: {p} DT{k}\nNumber: {c}", lkMis: "This label is linked to {n}, number {a}, but you typed {b}.\nPut the product's number ({a}) back?", lkNo: "Not linked to a product yet.", lkGo: "Link", lkDone: "Linked to {n}", lkNew: "Product added and linked: {n}", lkWait: "Product added. The manager has to approve it.", lkPrice: "First write the name and the normal price.", perK: " / kg"});

// ---------- What a label is ----------
export const STYLES = {
  simple: {band: "#ffffff", bg: "#ffffff", pc: "#111111"},
  promo: {band: "#ffd91a", bg: "#ffd91a", pc: "#c21d12"},
  weight: {band: "#2c6b1d", bg: "#ffffff", pc: "#111111"},
  new: {band: "#e8862b", bg: "#ffffff", pc: "#111111"}
};
const SIZES = [[80, 39], [60, 39]];
// A card is half an A4 sheet, for a stand or a pallet: the deal in the coloured half, the product's name in the other
const CARD = {w: 148.5, h: 210, m: 8};
const CARDS = {
  simple: {band: "#2c6b1d", bg: "#ffffff", pc: "#ffffff"},
  promo: {band: "#c21d12", bg: "#ffffff", pc: "#ffffff"},
  weight: {band: "#2c6b1d", bg: "#ffffff", pc: "#ffffff"},
  new: {band: "#e8862b", bg: "#ffffff", pc: "#111111"}
};
const colsOf = L => (L.card || L.poster ? CARDS : STYLES)[L.style];
const isBig = L => L.card || L.poster;
// A card with any of the poster's extras is drawn by the poster's layout
const isRich = L => L.poster || L.card && !!(L.hF || L.hA || L.mF || L.mA || L.shop || L.pv || L.mix || L.shape !== "none" || L.tpl === "full" || L.deal === "forpay" && L.style === "promo");
const UNITS = {g: ["g", "غ", 1000, "kg"], kg: ["kg", "كغ", 1, "kg"], ml: ["ml", "مل", 1000, "L"], L: ["L", "ل", 1, "L"]};
const HEX = /^#[0-9a-f]{6}$/i;
export const blank = () => ({fr: "", ar: "", q: 0, qu: "", price: 0, w: false, old: 0, tagF: "", tagA: "", code: "", style: "simple", ...STYLES.simple,
  mmW: 80, mmH: 39, bar: true, unit: true, left: false, card: false, poster: false, mix: false, mixc: "", tf: "", tt: "", hF: "", hA: "", mF: "", mA: "", shop: "", tpl: "half", shape: "none", sc: "#ffd91a", pn: 0, pv: "", cut: false, ct: 24, pz: 1, px: 0, py: 0, pcode: "", base: 0,
  deal: "price", dn: 2, dm: 1, dp: 20, dF: "", dA: ""});
// Anything read from the database is put back into a known shape
function clean(v){
  const b = blank(), o = {};
  for(const k in b){ const t = typeof b[k]; o[k] = typeof v[k] === t && (t !== "number" || isFinite(v[k])) ? v[k] : b[k]; }
  if(!STYLES[o.style]) o.style = "simple";
  if(!DEALS.includes(o.deal)) o.deal = "price";
  o.dn = Math.min(20, Math.max(1, Math.round(o.dn))); o.dm = Math.min(20, Math.max(1, Math.round(o.dm))); o.dp = Math.min(100, Math.max(0, Math.round(o.dp)));
  for(const k of ["band", "bg", "pc"]) if(!HEX.test(o[k])) o[k] = colsOf(o)[k];
  if(!UNITS[o.qu]){ o.qu = ""; o.q = 0; }
  if(!HEX.test(o.sc)) o.sc = "#ffd91a";
  if(!["half", "full"].includes(o.tpl)) o.tpl = "half";
  if(!["none", "burst", "round"].includes(o.shape)) o.shape = "none";
  o.pn = Math.min(6, Math.max(0, Math.round(o.pn))); o.ct = Math.min(80, Math.max(5, o.ct)); o.pz = Math.min(4, Math.max(.3, o.pz)); for(const k of ["px", "py"]) o[k] = Math.min(1.5, Math.max(-1.5, o[k]));
  if(o.poster){ o.card = false; o.mmW = Math.min(5000, Math.max(100, o.mmW)); o.mmH = Math.min(5000, Math.max(100, o.mmH)); return o; }
  if(o.card){ o.mmW = CARD.w; o.mmH = CARD.h; return o; }
  o.mmW = Math.min(190, Math.max(60, o.mmW)); o.mmH = Math.min(120, Math.max(26, o.mmH));
  return o;
}
export const dt = m => ((m || 0) / 1000).toFixed(3).replace(".", ",");
const num = q => String(+(+q).toFixed(3)).replace(".", ",");

// ---------- Deals ----------
// A deal belongs to the promo style. "old" is always the normal price of one item (or one kilo) and "price" is the big price:
// what the customer pays for one, or for the whole deal when it covers several.
const DEALS = ["price", "pct", "nfor", "xfory", "forpay", "second", "custom"];
const WORDS = ["xfory", "forpay", "second"], SEVERAL = ["nfor", ...WORDS];
const kindOf = L => L.style === "promo" ? L.deal : "";
// Prices worked out from the deal (rounded to 10 millimes); typed ones are left alone
export function derive(L){
  const k = kindOf(L), ten = x => Math.round(x / 10) * 10;
  if(k === "pct") L.price = L.old - ten(L.old * L.dp / 100);   // the till rounds the discount, so the label does too
  if(k === "xfory") L.price = L.old * L.dn;
  if(k === "forpay") L.price = L.old * L.dm;
  if(k === "second") L.price = L.old * L.dn - ten(L.old * L.dp / 100);
  return L;
}
// The same deal in the till's own words (settings/promos), or why it can't be done there. There is one per product, whatever the
// number of labels, cards and posters made for it. The till works out the discount from the product's own price.
export const dealId = code => "lab-" + code;
export function tillDeal(L, P, was){
  const k = kindOf(L), p = P[L.pcode];
  if(!k) return {no: ""};
  if(!p) return {no: "tlNeed"};
  if(k === "custom") return {no: "tlCust"};
  if(p.wait) return {no: "tlAppr"};
  const mix = L.mix && SEVERAL.includes(k), codes = [...new Set([String(L.pcode), ...(mix ? L.mixc.split("\n") : [])])].filter(c => P[c] && !P[c].wait), all = codes.map(c => P[c]), low = Math.min(...all.map(x => x.price || 0));
  if((WORDS.includes(k) || mix) && all.some(x => x.w)) return {no: "tlKg"};
  const type = {price: "low", forpay: "xfory"}[k] || k, d = {id: dealId(L.pcode), type, name: L.fr.trim() || L.ar.trim() || p.fr, ar: L.ar.trim(), pct: ["pct", "second"].includes(type) ? L.dp : 0, price: ["low", "nfor"].includes(type) ? L.price : 0, scope: "list", codes};
  if(k === "xfory"){ d.n = L.dn; d.m = L.dm; } else if(k === "forpay"){ d.n = L.dm; d.m = L.dn - L.dm; } else if(SEVERAL.includes(k)) d.n = L.dn;
  if(mix && codes.length > 1) d.mix = true;
  if(type === "low" && !(L.price > 0 && L.price < low)) return {no: "tlLow", x: low};
  if(type === "nfor" && !(L.price > 0 && L.price < low * L.dn)) return {no: "tlLow", x: low * L.dn};
  if(type === "pct" && !(L.dp >= 1 && L.dp <= 90)) return {no: "eDeal"};
  if(type === "second" && !(L.dp >= 1 && L.dp <= 100 && L.dn >= 2)) return {no: "eDeal"};
  if(L.tf && L.tt && L.tt < L.tf) return {no: "tlDate"};
  // Limits and hours chosen on the till are kept
  for(const x of ["maxS", "maxD"]) if(was && was[x]) d[x] = was[x];
  return {deal: {...d, from: L.tf, to: L.tt, h1: was && was.h1 || "", h2: was && was.h2 || "", on: true}, low: p.price || 0};
}
const sameDeal = (a, b) => ["type", "pct", "price", "n", "m", "mix", "from", "to"].every(k => (a[k] || 0) === (b[k] || 0)) && a.codes.join() === b.codes.join();
export const dealSign = p => p.type === "pct" ? "−" + p.pct + " %" : p.type === "nfor" ? p.n + " = " + dt(p.price) + " DT" : p.type === "xfory" ? p.n + " + " + p.m + " 🎁" : p.type === "second" ? "−" + p.pct + " % / " + p.n : dt(p.price) + " DT";
// How many items (or kilos) the customer takes home with one deal
export const taken = L => ({nfor: L.dn, xfory: L.dn + L.dm, forpay: L.dn, second: L.dn})[kindOf(L)] || 1;
// What is earned, in millimes. cost: what one item (or one kilo) costs the shop. Never saved in the label, since the shop's phones read it
export function profit(L, cost){
  const n = taken(L), keep = L.price - n * cost, normal = L.old - cost;
  return {n, pay: L.price, cost: n * cost, keep, each: keep / n, pct: L.price ? keep / L.price * 100 : 0, normal, npct: L.old ? normal / L.old * 100 : 0, times: keep > 0 && normal > 0 ? normal / (keep / n) : 0};
}

// ---------- Barcode ----------
// Returns the bars as 0/1 text and the empty margins the scanner needs on each side
export function encode(J, raw){
  const code = String(raw || "").trim();
  if(!code) return null;
  const d = /^\d+$/.test(code) ? code.length : 0;
  for(const f of (d === 13 ? ["EAN13"] : d === 8 ? ["EAN8"] : d === 12 ? ["UPC"] : []).concat("CODE128")){
    let ok = false; const o = {};
    try { J(o, code, {format: f, flat: true, valid: v => { ok = v; }}); } catch(e) { ok = false; }
    if(ok && o.encodings) return {bits: o.encodings.map(e => e.data).join(""), l: f === "EAN13" ? 11 : f === "EAN8" ? 7 : f === "UPC" ? 9 : 10, r: f === "EAN13" || f === "EAN8" ? 7 : f === "UPC" ? 9 : 10};
  }
  return null;
}

// ---------- Layout: shapes in millimetres ----------
const FONT = '"ZLabel",Rubik,sans-serif';
let mctx = null;
// Width of a text in mm
function tw(s, size, wt){
  if(!mctx) mctx = document.createElement("canvas").getContext("2d");
  mctx.font = `${wt} 100px ${FONT}`;
  return mctx.measureText(s).width * size / 100;
}
const inkOn = hex => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] > .3 ? "#111111" : "#ffffff"; };
// The words of a label's deal, the same on a small label and on a card
function words4(L){
  const kind = kindOf(L), kg = L.w ? " kg" : "", [din, mil] = dt(L.price).split(",");
  const head = kind === "nfor" ? [L.dn + kg + " pour", L.dn + (L.w ? " كغ" : "") + " بـ"] : kind === "custom" ? [L.dF.trim(), L.dA.trim()] : ["", ""];
  const big = kind === "xfory" ? {a: L.dn + "+" + L.dm, b: ["gratuit", .27, false], c: ["مجانًا", .3, true]}
    : kind === "forpay" ? {a: String(L.dn), b: ["pour " + L.dm, .4, false], c: [L.dn + " بسعر " + L.dm, .28, true]}
    : kind === "second" ? {a: "−" + L.dp + "%", b: ["sur le " + L.dn + "e", .25, false], c: ["على الـ" + L.dn, .28, true]}
    : {a: din, b: ["," + mil, .435, false], c: ["DT", .25, false]};
  const tags = kind ? [kind === "pct" ? "−" + L.dp + " %" : "Promo", (["price", "pct"].includes(kind) || kind === "custom" && L.old > L.price) ? dt(L.old) : "", ["price", "pct"].includes(kind) ? "تخفيض" : "عرض"] : [L.tagF, "", L.tagA], hasT = L.style === "promo" || !!(L.tagF || L.tagA);
  if(kind && (L.hF.trim() || L.hA.trim())){ tags[0] = L.hF.trim(); tags[2] = L.hA.trim(); }
  return {head, big, tags, hasT};
}
// The half-A4 card. Everything stays 8 mm from the edges, because printers can't print right up to them
function layoutCard(L, enc){
  const W = CARD.w, H = CARD.h, m = CARD.m, ops = [], warn = [], pw = W - 2 * m, mid = 114, cx = W / 2, room = pw - 14;
  const rect = (x, y, w, h, c) => ops.push({t: "r", x, y, w, h, c});
  const text = (s, x, y, size, wt, c, al = "left", rtl = false) => ops.push({t: "t", s, x, y, size, wt, c, al, rtl});
  const fit = (s, size, wt, w) => Math.min(size, size * w / (tw(s, size, wt) || 1));
  const ink = inkOn(L.bg), bink = inkOn(L.band), kind = kindOf(L), kg = L.w ? " kg" : "", {head, big, tags, hasT} = words4(L);
  rect(0, 0, W, H, "#ffffff");
  rect(m, m, pw, mid - m, L.band);
  if(L.bg.toLowerCase() !== "#ffffff") rect(m, mid, pw, H - m - mid, L.bg);
  if(L.band.toLowerCase() === L.bg.toLowerCase()) rect(m, mid - .4, pw, .8, ink);

  // Coloured half: tag, deal, price, small lines
  let top = m + 6; const xl = m + 7, xr = W - m - 7;
  const tF = kind && kind !== "pct" ? "PROMO" : tags[0], tA = tags[2];
  if(hasT && (tF || tA)){
    const w = (tF ? tw(tF, 13, 800) : 0) + (tA ? tw(tA, 13, 800) : 0) + (tF && tA ? 6 : 0), ts = Math.min(13, 13 * room / w);
    if(tF) text(tF, xl, top + ts * .74, ts, 800, bink);
    if(tA) text(tA, xr, top + ts * .74, ts, 800, bink, "right", true);
    top += 14;
  }
  const sub = [], qty = UNITS[L.qu] && L.q > 0 && !L.w;
  if(["nfor", "xfory", "second"].includes(kind)) sub.push("1" + kg + " = " + dt(L.old) + " DT" + (kind === "nfor" ? "" : "     " + taken(L) + " = " + dt(L.price) + " DT"));
  if(L.w && !["nfor", "xfory", "second"].includes(kind)) sub.push(L.unit ? "le kg     100 g = " + dt(Math.round(L.price / 10)) + " DT" : "le kg");
  const heads = head.filter(Boolean), hl = heads.length === 2 && tw(head[0], 10, 800) + tw(head[1], 10, 800) + 8 > room ? 2 : heads.length ? 1 : 0;
  const hs = !hl ? 0 : hl === 2 ? Math.min(...heads.map(x => fit(x, 15, 800, room))) : Math.min(15, 15 * room / (heads.reduce((a, x) => a + tw(x, 15, 800), 0) + (heads.length - 1) * 8));
  if(hl && hs < 7) warn.push("wDeal");
  const words = WORDS.includes(kind), off = words ? .07 : 0;
  const priceW = s => tw(big.a, s, 800) + s * .035 + Math.max(s * off + tw(big.b[0], s * big.b[1], 800), s * .07 + tw(big.c[0], s * big.c[1], 800));
  const area = mid - 6 - top, hh = hl ? hs * (hl === 2 ? 1.9 : .8) + 10 : 0, sh = sub.length ? 7 + 5 : 0;
  const ps = Math.min(100 * room / priceW(100), (area - hh - sh) / .7, 96), cap = ps * .7;
  let y = top + (area - hh - cap - sh) / 2, hh2 = hh;
  if(hl){
    y += 3; hh2 -= 3;
    const w = heads.reduce((a, x) => a + tw(x, hs, 800), 0) + (heads.length - 1) * 8; let x = cx - w / 2;
    if(hl === 2){ text(head[0], cx, y + hs * .74, hs, 800, L.pc, "center"); text(head[1], cx, y + hs * 1.8, hs, 800, L.pc, "center", true); }
    else { if(head[0]){ text(head[0], x, y + hs * .74, hs, 800, L.pc); x += tw(head[0], hs, 800) + 8; } if(head[1]) text(head[1], x + tw(head[1], hs, 800), y + hs * .74, hs, 800, L.pc, "right", true); }
    y += hh2;
  }
  const x0 = cx - priceW(ps) / 2, mx = x0 + tw(big.a, ps, 800) + ps * .035;
  const side = ([w, k, rtl], x, yy) => text(w, rtl ? x + tw(w, ps * k, 800) : x, yy, ps * k, 800, L.pc, rtl ? "right" : "left", rtl);
  text(big.a, x0, y + cap, ps, 800, L.pc);
  side(big.b, mx + ps * off, y + ps * big.b[1] * .7); side(big.c, mx + ps * .07, y + cap);
  if(sub.length){ const z = fit(sub[0], 7, 700, room); text(sub[0], cx, y + cap + 7 + z * .74, z, 700, bink, "center"); }

  // White half: names, contents, old price, barcode
  const mods = L.bar && enc ? enc.bits.length + enc.l + enc.r : 0, was = tags[1], foot = mods || was ? H - m - 32 : H - m - 6;
  // A long name goes on two lines, cut where the lines are the most even
  const lines = (s, size, wt) => {
    if(!s || tw(s, size, wt) <= room) return s ? [s] : [];
    const w = s.split(/\s+/); let best = [s], bw = tw(s, size, wt);
    for(let i = 1; i < w.length; i++){ const a = [w.slice(0, i).join(" "), w.slice(i).join(" ")], x = Math.max(...a.map(v => tw(v, size, wt))); if(x < bw){ bw = x; best = a; } }
    return best;
  };
  const NM = [[L.fr, 19, false], [L.ar, 19, true]].flatMap(([s, z, rtl]) => { const l = lines(s, z, 800), k = Math.min(z, ...l.map(v => fit(v, z, 800, room))); if(l.length && k < 6) warn.push("wName"); return l.map(v => ({s: v, z: k, rtl})); });
  if(qty) NM.push({s: num(L.q) + " " + UNITS[L.qu][0] + (L.unit && L.price && !words && kind !== "nfor" ? "  ·  " + dt(Math.round(L.price * UNITS[L.qu][2] / L.q)) + " DT / " + UNITS[L.qu][3] : ""), z: 8, rtl: false, wt: 500});
  const nh = () => NM.reduce((a, n) => a + n.z * 1.2, 0), space = foot - mid - 6;
  if(nh() > space){ const k = space / nh(); NM.forEach(n => { n.z *= k; }); }
  let ny = mid + 3 + (foot - mid - 3 - nh()) / 2;
  NM.forEach(n => { n.z = fit(n.s, n.z, n.wt || 800, room); text(n.s, cx, ny + n.z * .92, n.z, n.wt || 800, ink, "center", n.rtl); ny += n.z * 1.2; });
  if(was){
    const l = mods ? xl : cx, z = mods ? 13 : 15, s = was + " DT", w = tw(s, z, 700), x = mods ? xl : cx - w / 2;
    text("Au lieu de", l, foot + 8, 6, 500, ink, mods ? "left" : "center");
    text(s, x, foot + 22, z, 700, ink); rect(x - 1, foot + 22 - z * .38, w + 2, .9, L.band === L.bg ? ink : L.band);
  }
  if(mods){
    const mod = Math.max(.264, Math.min(.5, (was ? 58 : 90) / mods)), w = mods * mod, x = was ? xr - w : cx - w / 2, by = foot + 1, b = enc.bits, code = String(L.code).trim();
    if(mod * mods > (was ? 66 : room)) warn.push("wBar");
    if(L.bg.toLowerCase() !== "#ffffff") rect(x, by, w, 29, "#ffffff");
    let i = 0; while(i < b.length){ if(b[i] === "1"){ let j = i; while(b[j] === "1") j++; rect(x + (enc.l + i) * mod, by + 1, (j - i) * mod, 20, "#000000"); i = j; } else i++; }
    const dg = Math.min(5, 5 * enc.bits.length * mod / tw(code, 5, 500)); text(code, x + w / 2, by + 22 + dg * .74, dg, 500, "#111111", "center");
  }
  return {W, H, ops, card: true, warn: [...new Set(warn)]};
}
export function layout(L, enc, pic){
  if(isRich(L)) return layoutPoster(L, enc, pic, {tw, words4, kindOf, dt, num, UNITS, taken, boxOf});
  if(L.card) return layoutCard(L, enc);
  const W = L.mmW, H = L.mmH, ops = [], warn = [];
  const rect = (x, y, w, h, c) => ops.push({t: "r", x, y, w, h, c});
  const text = (s, x, y, size, wt, c, al = "left", rtl = false) => ops.push({t: "t", s, x, y, size, wt, c, al, rtl});
  const wide = W / (H / 39) >= 72, u = Math.min(H / 39, wide ? W / 80 : W / 60);
  const ink = inkOn(L.bg), bink = inkOn(L.band);
  rect(0, 0, W, H, L.bg);

  // Names
  const hh = (wide || !L.ar ? 11 : 12) * u, px = 3 * u;
  if(L.band !== L.bg) rect(0, 0, W, hh, L.band); else rect(0, hh - .3, W, .3, ink);
  const U = UNITS[L.qu], hasQ = U && L.q > 0 && !L.w, qF = hasQ ? num(L.q) + " " + U[0] : "", qA = hasQ ? num(L.q) + " " + U[1] : "";
  const nm = wide ? [4.3 * u, 4.7 * u, 3.2 * u] : [3.7 * u, 3.9 * u, 2.9 * u], sp = 1.1 * u;
  const wF = k => tw(L.fr, nm[0] * k, 700) + (qF ? sp + tw(qF, nm[2] * k, 500) : 0);
  const wA = k => L.ar ? tw(L.ar, nm[1] * k, 700) + (qA ? sp + tw(qA, nm[2] * k, 500) : 0) : 0;
  const room = W - 2 * px, need = k => wide && L.ar ? wF(k) + wA(k) + 2.5 * u : Math.max(wF(k), wA(k));
  let k = 1; while(need(k) > room && k > .6) k -= .02;
  if(need(k) > room) warn.push("wName");
  const yF = wide || !L.ar ? hh / 2 + nm[0] * k * .35 : hh * .42, yA = wide ? hh / 2 + nm[0] * k * .35 : hh * .84;
  text(L.fr, px, yF, nm[0] * k, 700, bink);
  if(qF) text(qF, px + tw(L.fr, nm[0] * k, 700) + sp, yF, nm[2] * k, 500, bink);
  if(L.ar){
    text(L.ar, W - px, yA, nm[1] * k, 700, bink, "right", true);
    if(qA) text(qA, W - px - tw(L.ar, nm[1] * k, 700) - sp, yA, nm[2] * k, 500, bink, "right", true);
  }

  // The deal: a line above the price ("2 pour"), or big words in place of the price ("2+1 gratuit")
  const kind = kindOf(L), hs = (wide ? 4 : 3.3) * u, kg = L.w ? " kg" : "";
  const {head, big, tags, hasT} = words4(L);
  let hk = 1;
  // On small labels a deal in your own words takes two lines
  const two = !wide && kind === "custom" && !!head[0] && !!head[1];
  const headW = () => { const a = head.map(x => x ? tw(x, hs * hk, 800) : 0); return two ? Math.max(...a) : a[0] + a[1] + (a[0] && a[1] ? 2 * u : 0); };

  // Small lines under the price
  const sub = [], sz = (wide ? 2.9 : 2.5) * u;
  const pick = L.mix && SEVERAL.includes(kind);
  if(pick) sub.push([["au choix · ", 700, false], ["على اختيارك", 700, true]]);
  if(SEVERAL.includes(kind) && pick && !(L.old > 0)){} else if(SEVERAL.includes(kind)){
    const one = "1" + kg + " = " + dt(L.old) + " DT", all = kind === "nfor" ? "" : taken(L) + " = " + dt(L.price) + " DT";
    if(wide) sub.push([[one + (all ? "   " + all : ""), 700, false]]); else { sub.push([[one, 700, false]]); if(all) sub.push([[all, 700, false]]); }
  } else if(L.w){
    const kilo = [["le kg · ", 700, false], ["الكيلو", 700, true]], c = L.unit ? "100 g = " + dt(Math.round(L.price / 10)) + " DT" : "";
    if(wide) sub.push(c ? [...kilo, ["   " + c, 500, false]] : kilo); else { sub.push(kilo); if(c) sub.push([[c, 500, false]]); }
  } else if(hasQ && L.unit) sub.push([[dt(Math.round(L.price * U[2] / L.q)) + " DT / " + U[3], 500, false]]);
  const lineW = l => l.reduce((a, [s, w]) => a + tw(s, sz, w), 0), subW = Math.max(0, ...sub.map(lineW));

  // Right side: tag and barcode. Bars are never thinner than a scanner can read (0.264 mm)
  const mods = L.bar && enc ? enc.bits.length + enc.l + enc.r : 0;
  let ts = (wide ? 3.5 : 2.9) * u * (mods ? 1 : 1.35);
  const chip = L.style === "promo", pad = chip ? 1.4 * u : 0, gap = 1.6 * u;
  const parts = () => [tags[0] ? tw(tags[0], ts, 700) + 2 * pad : 0, tags[1] ? tw(tags[1], ts * 1.05, 500) : 0, tags[2] ? tw(tags[2], ts, 700) : 0];
  const tagW = () => { const p = parts().filter(Boolean); return p.reduce((a, b) => a + b, 0) + gap * (p.length - 1); };
  const base = wide ? 17 : 11.5; let ps = base * u;
  const words = WORDS.includes(kind), off = words ? .07 : 0;
  const priceW = s => tw(big.a, s, 800) + s * .035 + Math.max(s * off + tw(big.b[0], s * big.b[1], 800), s * .07 + tw(big.c[0], s * big.c[1], 800));
  const leftW = () => Math.max(priceW(ps), subW, headW());
  const free = () => W - px - 2 * u - 1.5 * u - leftW();
  let mod = Math.max(.264, Math.min(.6, .3 * u));
  const rw = () => Math.max(mods * mod, hasT ? tagW() : 0);
  if(mods) mod = Math.max(.264, Math.min(mod, free() / mods));
  while(hasT && tagW() > Math.max(free(), mods * mod) && ts > 2.2) ts -= .1;
  const least = base * u * (words ? .42 : .6);
  while(rw() > free()){ if(headW() >= priceW(ps) && hk > .5) hk -= .03; else if(ps > least && priceW(ps) >= Math.max(subW, headW())) ps -= .2; else break; }
  if(rw() > free()) warn.push(headW() >= leftW() ? "wDeal" : mods * mod > free() ? "wBar" : "wName");
  const top = hh, bh = H - hh, R = rw();
  const pL = L.left && R ? W - px - leftW() : px, rR = L.left ? 2 * u + R : W - 2 * u;

  // Price: large dinars, small millimes
  const cap = ps * .7, sg = sub.length ? 3.1 * u : 0, hh2 = head[0] || head[1] ? hs * hk * (two ? 1.85 : .72) + (two ? 1.4 : 2) * u : 0, blockH = hh2 + cap + sg + sub.length * sz * .75 + (sub.length - 1 > 0 ? 1.1 * u : 0);
  const yh = top + (bh - blockH) / 2, y0 = yh + hh2, by = y0 + cap;
  if(hh2){
    let x = pL; const hy = yh + hs * hk * .72;
    if(head[0]){ text(head[0], x, hy, hs * hk, 800, L.pc); x += tw(head[0], hs * hk, 800) + 2 * u; }
    if(two) x = pL;
    if(head[1]) text(head[1], x + tw(head[1], hs * hk, 800), hy + (two ? hs * hk * 1.1 : 0), hs * hk, 800, L.pc, "right", true);
  }
  text(big.a, pL, by, ps, 800, L.pc);
  const mx = pL + tw(big.a, ps, 800) + ps * .035;
  const side = ([w, k, rtl], x, y) => text(w, rtl ? x + tw(w, ps * k, 800) : x, y, ps * k, 800, L.pc, rtl ? "right" : "left", rtl);
  side(big.b, mx + ps * off, y0 + ps * big.b[1] * .7); side(big.c, mx + ps * .07, by);
  sub.forEach((l, i) => { let x = pL; const y = by + sg + sz * .75 + i * (sz * .75 + 1.1 * u); l.forEach(([s, w, rtl]) => { const ww = tw(s, sz, w); text(s, rtl ? x + ww : x, y, sz, w, ink, rtl ? "right" : "left", rtl); x += ww; }); });

  // Tag, then barcode on a white patch
  let dg = Math.max(1.9, 2.5 * u);
  if(mods) dg = Math.min(dg, dg * enc.bits.length * mod / tw(String(L.code).trim(), dg, 500));   // never wider than the bars
  const barH = mods ? Math.max(6, (wide ? (hasT ? 9 : 12.5) : (hasT ? 7 : 8.5)) * u) : 0;
  const tH = hasT ? ts * .72 + 2 * (chip ? .9 * u : 0) : 0, pH = mods ? 1 + barH + .6 + dg * .72 + .7 : 0, tg = hasT && mods ? 1.4 * u : 0;
  let y = top + (bh - tH - tg - pH) / 2;
  if(hasT){
    const p = parts(), n = p.filter(Boolean).length, w = tagW(), full = n > 1 ? Math.max(w, mods * mod) : w, g = n > 1 ? gap + (full - w) / (n - 1) : 0;
    let x = rR - full; const ty = y + tH / 2 + ts * .35;
    if(p[0]){ if(chip) rect(x, y, p[0], tH, "#c21d12"); text(tags[0], x + pad, ty, ts, 700, chip ? "#ffffff" : ink); x += p[0] + g; }
    if(p[1]){ text(tags[1], x, ty, ts * 1.05, 500, ink); rect(x - .3, ty - ts * .4, p[1] + .6, .28 * u, ink); x += p[1] + g; }
    if(p[2]) text(tags[2], rR, ty, ts, 700, ink, "right", true);
    y += tH + tg;
  }
  if(mods){
    const w = mods * mod, x = rR - w;
    if(L.bg.toLowerCase() !== "#ffffff") rect(x, y, w, pH, "#ffffff");
    const b = enc.bits; let i = 0;
    while(i < b.length){ if(b[i] === "1"){ let j = i; while(b[j] === "1") j++; rect(x + (enc.l + i) * mod, y + 1, (j - i) * mod, barH, "#000000"); i = j; } else i++; }
    text(String(L.code).trim(), x + w / 2, y + 1 + barH + .6 + dg * .72, dg, 500, "#111111", "center");
  }
  return {W, H, ops, warn: [...new Set(warn)]};
}
// Draws the shapes on a canvas: s is the number of dots per mm
export function paint(cv, lay, s){
  cv.width = Math.round(lay.W * s); cv.height = Math.round(lay.H * s);
  drawOps(cv.getContext("2d"), lay.ops, s);
}
function setText(c, o, s){ c.textBaseline = "alphabetic"; c.font = `${o.wt} ${o.size * s}px ${FONT}`; c.textAlign = o.al; c.direction = o.rtl ? "rtl" : "ltr"; }
function drawOps(c, ops, s, ox = 0, oy = 0){
  ops.forEach(o => {
    c.fillStyle = o.c;
    if(o.t === "r"){ c.fillRect((ox + o.x) * s, (oy + o.y) * s, o.w * s, o.h * s); return; }
    if(o.t === "p"){ c.beginPath(); o.pts.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"]((ox + x) * s, (oy + y) * s)); c.fill(); return; }
    if(o.t === "i"){ const im = o.cut ? cutOf(o.pic, o.ct) : o.pic.cv, f = im.width / o.pic.w; c.drawImage(im, o.sx * f, o.sy * f, o.sw * f, o.sh * f, (ox + o.x) * s, (oy + o.y) * s, o.w * s, o.h * s); return; }
    setText(c, o, s);
    c.fillText(o.s, (ox + o.x) * s, (oy + o.y) * s);
  });
}

// ---------- Photos ----------
// A photo is kept as a JPEG in text, in pieces small enough for Firebase (labels/{id}/pics). On screen a smaller copy is used.
const PICS = new Map(), PART = 900000;   // pv (the photo's own name) -> {w, h, cv, b64}
const cutOf = (pic, ct) => { if(pic.ct !== ct){ pic.ct = ct; pic.cc = cutout(pic.cv, ct); } return pic.cc; };
const boxOf = (pic, ct) => { const [x, y, w, h] = cutOf(pic, ct).box; return {x: x * pic.w, y: y * pic.h, w: w * pic.w, h: h * pic.h}; };
const small = (src, w, h, max) => { const k = Math.min(1, max / Math.max(w, h)), cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k)); const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(src, 0, 0, cv.width, cv.height); return cv; };
const openImg = url => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
async function makePic(b64){ const i = await openImg("data:image/jpeg;base64," + b64); return {w: i.naturalWidth, h: i.naturalHeight, b64, cv: small(i, i.naturalWidth, i.naturalHeight, 1000)}; }
async function readFile(file){
  const url = URL.createObjectURL(file);
  try {
    const i = await openImg(url);
    for(const [max, q] of [[3000, .88], [3000, .75], [2400, .75], [1800, .7]]){ const b = small(i, i.naturalWidth, i.naturalHeight, max).toDataURL("image/jpeg", q).split(",")[1]; if(b.length <= PART * 4) return await makePic(b); }
    throw new Error("size");
  } finally { URL.revokeObjectURL(url); }
}

// ---------- A4 sheets ----------
// Labels are placed in rows of the same height, the biggest first, so every row is cut with one straight line.
const A4 = {w: 210, h: 297, x: 10, y: 14, uw: 190, uh: 246, rule: 266};
export function arrange(items){   // items: [{lay, key}], one entry per printed label
  const cards = items.filter(i => i.lay.card), small = arrangeSmall(items.filter(i => !i.lay.card && !i.lay.poster));
  // Cards: two side by side on a sheet turned sideways, cut once down the middle
  for(let i = 0; i < cards.length; i += 2) small.push({w: A4.h, h: A4.w, card: true, n: small.length + 1, x0: 0, marks: [], cuts: [[CARD.w, 0, CARD.w, CARD.h]], cells: cards.slice(i, i + 2).map((c, j) => ({...c, x: j * CARD.w, y: 0}))});
  // A poster has its own page, at its real size; the big ones get a few millimetres all round for the print shop's knife
  items.filter(i => i.lay.poster).forEach(i => small.push({w: i.lay.W, h: i.lay.H, poster: true, edge: Math.max(i.lay.W, i.lay.H) > 430 ? EDGE : 0, n: small.length + 1, x0: 0, marks: [], cuts: [], cells: [{...i, x: 0, y: 0}]}));
  return small;
}
function arrangeSmall(items){
  const by = [...items].sort((a, b) => b.lay.H - a.lay.H || b.lay.W - a.lay.W || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const rows = [];
  by.forEach(it => {
    let r = rows.find(r => r.h === it.lay.H && r.w + it.lay.W <= A4.uw + .001);
    if(!r) rows.push(r = {h: it.lay.H, w: 0, it: []});
    r.it.push({...it, x: r.w}); r.w += it.lay.W;
  });
  const pages = [];
  rows.forEach(r => {
    let p = pages.find(p => p.h + r.h <= A4.uh + .001);
    if(!p) pages.push(p = {h: 0, rows: []});
    p.rows.push({...r, y: p.h}); p.h += r.h;
  });
  return pages.map((p, i) => {
    const w = Math.max(...p.rows.map(r => r.w)), x0 = (A4.w - w) / 2, cells = [], cuts = new Map(), marks = [];
    const line = (m, x1, y1, x2, y2) => m.set([x1, y1, x2, y2].map(v => v.toFixed(2)).join(), [x1, y1, x2, y2]);
    const mk = new Map();
    p.rows.forEach((r, n) => {
      const y = A4.y + r.y;
      r.it.forEach(c => {
        const x = x0 + c.x, W = c.lay.W;
        cells.push({lay: c.lay, key: c.key, x, y});
        line(cuts, x, y, x + W, y); line(cuts, x, y + r.h, x + W, y + r.h); line(cuts, x, y, x, y + r.h); line(cuts, x + W, y, x + W, y + r.h);
        for(const vx of [x, x + W]){ if(!n) line(mk, vx, y - 6, vx, y - 1); if(n === p.rows.length - 1) line(mk, vx, y + r.h + 1, vx, y + r.h + 6); }
      });
      for(const hy of [y, y + r.h]){ line(mk, x0 - 6, hy, x0 - 1, hy); line(mk, x0 + w + 1, hy, x0 + w + 6, hy); }
    });
    marks.push(...mk.values());
    return {cells, cuts: [...cuts.values()], marks, x0, n: i + 1};
  });
}
// The line to check with a ruler, and the note under it
function footer(pg, total, txt, rtl){
  if(pg.card || pg.poster) return [];   // no room for it, and the size of a card doesn't have to be exact
  const x = A4.x + 5, y = A4.rule, k = "#000000", o = [{t: "r", x, y: y + 1.85, w: 50, h: .3, c: k}, {t: "r", x, y, w: .3, h: 4, c: k}, {t: "r", x: x + 49.7, y, w: .3, h: 4, c: k}];
  o.push({t: "t", s: txt.rule, x: rtl ? A4.w - x : x, y: y + 9, size: 3.2, wt: 700, c: k, al: rtl ? "right" : "left", rtl});
  o.push({t: "t", s: txt.page(pg.n, total), x: rtl ? A4.w - x : x, y: y + 14, size: 3, wt: 500, c: k, al: rtl ? "right" : "left", rtl});
  return o;
}
export function paintSheet(cv, pg, total, txt, rtl, s){
  cv.width = (pg.w || A4.w) * s; cv.height = (pg.h || A4.h) * s;
  const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
  pg.cells.forEach(l => drawOps(c, l.lay.ops, s, l.x, l.y));
  const lines = (a, col, dash, w) => { c.strokeStyle = col; c.lineWidth = w * s; c.setLineDash(dash.map(d => d * s)); c.beginPath(); a.forEach(([a, b, d, e]) => { c.moveTo(a * s, b * s); c.lineTo(d * s, e * s); }); c.stroke(); };
  lines(pg.cuts, "#8a8a8a", [1, 1], .2); lines(pg.marks, "#000", [], .25); c.setLineDash([]);
  drawOps(c, footer(pg, total, txt, rtl), s);
}

// ---------- PDF ----------
// Written here directly, in real millimetres, so no browser setting can resize the page. Bars, colours and cutting guides are
// exact shapes; each text is a very fine stencil (about 900 dots per inch), which keeps Arabic exactly as on the screen.
const MM = 72 / 25.4, DOTS = 36;
async function pack(bytes){
  if(typeof CompressionStream !== "function") return null;
  try { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()); } catch(e) { return null; }
}
export async function makePdf(pages, txt, rtl){
  const enc = new TextEncoder(), objs = [], f = n => String(+n.toFixed(4));
  const add = (dict, data) => { objs.push({dict, data}); return objs.length; };
  const stream = async (dict, data) => { const z = await pack(data); return add(`<< ${dict}${z ? " /Filter /FlateDecode" : ""} /Length ${(z || data).length} >>`, z || data); };
  const rgb = h => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255)).join(" ");
  const cv = document.createElement("canvas"), c = cv.getContext("2d", {willReadFrequently: true});
  // Shapes to PDF drawing commands; H is the height of the box, since PDF counts from the bottom
  async function draw(ops, H, res, sharp){
    let out = "";
    for(const o of ops){
      if(o.t === "p"){ out += `${rgb(o.c)} rg ` + o.pts.map(([x, y], i) => `${f(x * MM)} ${f((H - y) * MM)} ${i ? "l" : "m"}`).join(" ") + " h f\n"; continue; }
      if(o.t === "i"){ const id = await photo(o); res.push(id); out += `q ${f(o.w * MM)} 0 0 ${f(o.h * MM)} ${f(o.x * MM)} ${f((H - o.y - o.h) * MM)} cm /X${id} Do Q\n`; continue; }
      if(o.t === "r"){ out += `${rgb(o.c)} rg ${f(o.x * MM)} ${f((H - o.y - o.h) * MM)} ${f(o.w * MM)} ${f(o.h * MM)} re f\n`; continue; }
      if(!o.s.trim()) continue;
      const DT = sharp ? Math.min(DOTS, 600 / o.size, 3600 / (tw(o.s, o.size, o.wt) + 1)) : o.size > 20 ? DOTS / 2 : DOTS;   // very big letters need fewer dots to look sharp
      setText(c, o, DT);
      const m = c.measureText(o.s), l = Math.ceil(m.actualBoundingBoxLeft) + 3, a = Math.ceil(m.actualBoundingBoxAscent) + 3;
      const w = l + Math.ceil(m.actualBoundingBoxRight) + 3, h = a + Math.ceil(m.actualBoundingBoxDescent) + 3;
      if(!(w > 6 && h > 6)) continue;
      cv.width = w; cv.height = h; setText(c, o, DT); c.fillStyle = "#000"; c.fillText(o.s, l, a);
      if(sharp){   // posters: the letters are written as outlines, sharp at any size
        const rings = outline(c.getImageData(0, 0, w, h).data, w, h);
        if(rings.length) out += `${rgb(o.c)} rg ` + rings.map(r => r.map(([x, y], i) => `${f((o.x + (x + .5 - l) / DT) * MM)} ${f((H - o.y - (y + .5 - a) / DT) * MM)} ${i ? "l" : "m"}`).join(" ") + " h").join("\n") + " f*\n";
        continue;
      }
      const px = c.getImageData(0, 0, w, h).data, row = (w + 7) >> 3, bits = new Uint8Array(row * h);
      for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) if(px[(y * w + x) * 4 + 3] > 127) bits[y * row + (x >> 3)] |= 128 >> (x & 7);
      const id = await stream(`/Type /XObject /Subtype /Image /ImageMask true /Decode [1 0] /Width ${w} /Height ${h} /BitsPerComponent 1`, bits);
      res.push(id);
      out += `q ${rgb(o.c)} rg ${f(w / DT * MM)} 0 0 ${f(h / DT * MM)} ${f((o.x - l / DT) * MM)} ${f((H - o.y - (h - a) / DT) * MM)} cm /X${id} Do Q\n`;
    }
    return out;
  }
  // The part of the photo that shows, as a JPEG; a cut-out photo also has a mask that says where to see through
  async function photo(o){
    const im = await openImg("data:image/jpeg;base64," + o.pic.b64), w = Math.max(1, Math.round(o.sw)), h = Math.max(1, Math.round(o.sh));
    const crop = src => { const k = document.createElement("canvas"); k.width = w; k.height = h; k.getContext("2d").drawImage(src, o.sx, o.sy, o.sw, o.sh, 0, 0, w, h); return k; };
    const bytes = b => Uint8Array.from(atob(b), x => x.charCodeAt(0)), jpg = bytes(crop(im).toDataURL("image/jpeg", .92).split(",")[1]); let mask = "";
    if(o.cut){
      const full = document.createElement("canvas"); full.width = o.pic.w; full.height = o.pic.h; full.getContext("2d").drawImage(im, 0, 0);
      const d = crop(cutout(full, o.ct)).getContext("2d").getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
      for(let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3];
      mask = ` /SMask ${await stream(`/Type /XObject /Subtype /Image /ColorSpace /DeviceGray /Width ${w} /Height ${h} /BitsPerComponent 8`, a)} 0 R`;
    }
    return add(`<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /Width ${w} /Height ${h} /BitsPerComponent 8 /Filter /DCTDecode${mask} /Length ${jpg.length} >>`, jpg);
  }
  const xo = res => `/Resources << /XObject << ${[...new Set(res)].map(i => `/X${i} ${i} 0 R`).join(" ")} >> >>`;
  add(""); add("");   // 1: catalogue, 2: page list, written at the end
  const forms = new Map(), kids = [];
  for(const pg of pages){
    const res = [], pH = pg.h || A4.h, pW = pg.w || A4.w; let out = "";
    if(pg.poster){
      out = await draw(pg.cells[0].lay.ops, pH, res, true);
      const e = pg.edge * MM, body = await stream("", enc.encode(out)), box = `[0 0 ${f(pW * MM)} ${f(pH * MM)}]`, all = `[${f(-e)} ${f(-e)} ${f(pW * MM + e)} ${f(pH * MM + e)}]`;
      kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox ${all} /BleedBox ${all} /TrimBox ${box} ${xo(res)} /Contents ${body} 0 R >>`)); continue;
    }
    for(const l of pg.cells){
      // The same label printed several times is stored once
      if(!forms.has(l.key)){ const r = [], d = await draw(l.lay.ops, l.lay.H, r); forms.set(l.key, await stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${f(l.lay.W * MM)} ${f(l.lay.H * MM)}] ${xo(r)}`, enc.encode(d))); }
      const id = forms.get(l.key); res.push(id);
      out += `q 1 0 0 1 ${f(l.x * MM)} ${f((pH - l.y - l.lay.H) * MM)} cm /X${id} Do Q\n`;
    }
    const lines = a => a.map(([x1, y1, x2, y2]) => `${f(x1 * MM)} ${f((pH - y1) * MM)} m ${f(x2 * MM)} ${f((pH - y2) * MM)} l`).join(" ") + " S\n";
    out += `0.54 G ${f(.12 * MM)} w [${f(MM)} ${f(MM)}] 0 d ` + lines(pg.cuts) + `0 G ${f(.2 * MM)} w [] 0 d ` + (pg.marks.length ? lines(pg.marks) : "");
    out += await draw(footer(pg, pages.length, txt, rtl), pH, res);
    const body = await stream("", enc.encode(out));
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(pW * MM)} ${f(pH * MM)}] ${xo(res)} /Contents ${body} 0 R >>`));
  }
  objs[0].dict = "<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>";
  objs[1].dict = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(k => k + " 0 R").join(" ")}] >>`;
  const parts = [], off = []; let at = 0;
  const put = x => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); at += b.length; };
  put("%PDF-1.6\n"); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  objs.forEach((o, i) => { off.push(at); put(`${i + 1} 0 obj\n${o.dict}\n`); if(o.data){ put("stream\n"); put(o.data); put("\nendstream\n"); } put("endobj\n"); });
  const x = at;
  put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`);
  return new Blob(parts, {type: "application/pdf"});
}
let fonts = null;
function loadFonts(){
  if(!fonts) fonts = Promise.all(["latin", "arabic"].flatMap(s => [500, 700, 800].map(async w => {
    const f = new FontFace("ZLabel", `url(${new URL(`fonts/rubik-${s}-${w}-normal.woff2`, import.meta.url)})`, {weight: String(w),
      unicodeRange: s === "arabic" ? "U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC" : "U+0000-05FF,U+2000-200B,U+2010-206F,U+20AC,U+2122,U+2212"});
    document.fonts.add(await f.load());
  }))).catch(e => { fonts = null; throw e; });
  return fonts;
}

// ---------- The pages ----------
export function init(app){
  const {F, fs, esc, toM} = app;
  const t = (k, v) => { let s = (TX[app.lang()] || TX.fr)[k] ?? TX.fr[k] ?? k; for(const x in v || {}) s = s.split("{" + x + "}").join(v[x]); return s; };
  const $ = s => document.querySelector(s), elL = $("#v-labels"), elE = $("#v-labeledit"), elP = $("#v-labelprint");
  const col = () => F.collection(fs, "labels");
  let LAB = {}, unsub = null, got = false, denied = false, J = null, fontOk = null, q = "", view = "", lastLang = "", drawn = "", eye = null;
  let SEL = {}, pdf = null, busyPdf = false;   // SEL: how many of each label to print
  let D = null, id = null, orig = "";   // the label being edited, its id (null when new), and how it was when opened
  const dirty = () => !!D && JSON.stringify(D) !== orig;
  const lname = L => (app.lang() === "ar" ? L.ar || L.fr : L.fr || L.ar);

  // ---------- The deals of the till (settings/promos), for the manager ----------
  let TP = null, unsubT = null;
  const mine = L => TP && L.pcode ? TP.find(p => p && p.id === dealId(L.pcode)) : null;
  const today = () => { const d = new Date(), z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const day = v => v.split("-").reverse().join("/");
  const dates = p => p.from && p.to ? t("dl_to", {a: day(p.from), b: day(p.to)}) : p.from ? t("dl_f", {a: day(p.from)}) : p.to ? t("dl_t", {b: day(p.to)}) : "";
  const said = p => dealSign(p) + (dates(p) ? " (" + dates(p) + ")" : "");
  const stateOf = p => !p || !p.on ? "" : p.to && today() > p.to ? "tlOver" : p.from && today() < p.from ? "tlWait" : "tlOn";
  function watchTill(){
    if(unsubT || !app.isMgr()) return;
    unsubT = F.onSnapshot(F.doc(fs, "settings", "promos"), d => { const v = d.exists() ? d.data().list : []; TP = Array.isArray(v) ? v : []; if(view === "labels") drawList(); else if(view === "labeledit" && D) drawTill(); }, () => { unsubT = null; });
  }
  // Read, change and write in one go, so a deal made on the till at the same moment is never lost
  async function toTill(change, done){
    const ref = F.doc(fs, "settings", "promos");
    try {
      await F.runTransaction(fs, async x => { const d = await x.get(ref), v = d.exists() && Array.isArray(d.data().list) ? d.data().list : []; x.set(ref, {list: change(v), at: Date.now()}, {merge: true}); });
      app.toast(t(done)); return true;
    } catch(e) { app.toast(t(e && e.code === "permission-denied" ? "tlNo" : "tlNet")); return false; }
  }
  const stopTill = L => toTill(v => v.map(p => p && p.id === dealId(L.pcode) ? {...p, on: false} : p), "tlStopped");
  function drawTill(){
    const box = $("#lbTill"); if(!box) return;
    if(!app.isMgr() || !kindOf(D)){ box.innerHTML = `<p class="lbtill">${esc(t("till"))}</p>`; return; }
    const L = clean(D), was = mine(L), st = stateOf(was), r = tillDeal(L, app.P(), was), same = r.deal && st && sameDeal(r.deal, was), P = app.P();
    const line = st ? t(same || !r.deal ? st : "tlDiff", {x: said(was)}) : t("tlOff");
    const extra = L.mix && SEVERAL.includes(kindOf(L)) && L.pcode ? `<label class="f" for="lbMixQ">${esc(t("tlMix"))}</label><div class="lbmix"><span>${esc(P[L.pcode] ? app.pname(P[L.pcode]) : L.pcode)}</span>${L.mixc.split("\n").filter(c => P[c]).map(c => `<button type="button" data-mx="${esc(c)}">${esc(app.pname(P[c]))} ✕</button>`).join("")}</div><input id="lbMixQ" type="search" autocomplete="off" placeholder="${esc(t("tlMixA"))}"><div id="lbMixR"></div>` : "";
    box.innerHTML = `<div class="lbtl ${same && st === "tlOn" ? "on" : ""}"><b>${esc(t("tlT"))}</b><p>${esc(line)}</p>
      ${kindOf(L) === "custom" ? "" : `<div class="lb2"><div><label class="f" for="lb_tf">${esc(t("tlFrom"))}</label><input type="date" id="lb_tf" value="${esc(L.tf)}"></div><div><label class="f" for="lb_tt">${esc(t("tlTo"))}</label><input type="date" id="lb_tt" value="${esc(L.tt)}"></div></div>${extra}`}
      ${r.no ? `<p class="lbtn">${esc(t(r.no, {x: dt(r.x) + " DT"}))}</p>` : r.deal && L.old && L.old !== r.low && !L.mix ? `<p class="lbtn">${esc(t("tlOld", {a: dt(L.old), b: dt(r.low)}))}</p>` : ""}
      <div class="lbacts">${same ? "" : `<button type="button" id="lbTgo" class="pri" ${r.deal && TP ? "" : "disabled"}>${esc(t(st ? "tlUp" : "tlGo"))}</button>`}${st ? `<button type="button" id="lbTst" class="warn">${esc(t("tlStop"))}</button>` : ""}</div><small>${esc(t("tlNote"))}</small></div>`;
    for(const k of ["tf", "tt"]) if($("#lb_" + k)) $("#lb_" + k).onchange = e => { D[k] = e.target.value; drawTill(); };
    box.querySelectorAll("[data-mx]").forEach(b => b.onclick = () => { D.mixc = D.mixc.split("\n").filter(c => c && c !== b.dataset.mx).join("\n"); drawTill(); });
    if($("#lbMixQ")){
      const q = $("#lbMixQ"), add = p => { if(p && !p.w && String(p.code) !== D.pcode) D.mixc = [...new Set([...D.mixc.split("\n").filter(Boolean), String(p.code)])].slice(0, 40).join("\n"); drawTill(); $("#lbMixQ").focus(); };
      q.oninput = () => { const f = found(q.value).filter(p => !p.w && String(p.code) !== D.pcode && !D.mixc.split("\n").includes(String(p.code))); $("#lbMixR").innerHTML = f.map((p, i) => `<button type="button" class="lbhit" data-n="${i}"><b>${esc(app.pname(p))}</b><small>${esc(p.code)} · ${dt(p.price)} DT</small></button>`).join(""); $("#lbMixR").querySelectorAll("[data-n]").forEach(b => b.onclick = () => add(f[b.dataset.n])); };
      q.onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); add(app.P()[q.value.trim()] || found(q.value)[0]); } };
    }
    if($("#lbTgo")) $("#lbTgo").onclick = async e => {
      const c = check(clean(D)); if(c){ err(c); app.toast(t(c)); return; }
      const b = e.currentTarget, x = tillDeal(clean(D), app.P(), mine(D)); if(!x.deal) return;
      if(!(await app.ask(t("tlAsk", {n: x.deal.name, x: dealSign(x.deal), d: dates(x.deal) ? ", " + dates(x.deal) : ""})))) return;
      b.disabled = true;
      if(!(await toTill(v => v.some(p => p && p.id === x.deal.id) ? v.map(p => p && p.id === x.deal.id ? x.deal : p) : [...v, x.deal], "tlDone")) && D) drawTill();
    };
    if($("#lbTst")) $("#lbTst").onclick = async () => { const w = mine(D); if(w && await app.ask(t("tlAskS", {n: w.name, x: dealSign(w)}))) stopTill(D); };
  }

  function start(){
    watchTill();
    if(unsub) return;
    denied = false;
    unsub = F.onSnapshot(col(), s => {
      const n = {}; s.docs.forEach(d => { n[d.id] = {...clean(d.data()), at: d.data().changedAt || 0}; });
      LAB = n; got = got || !s.metadata.fromCache || s.size > 0;
      if(view === "labels") drawList(); else if(view === "labelprint") drawPick();
    }, () => { denied = true; unsub = null; if(view === "labels") drawList(); else if(view === "labelprint") drawPick(); });
  }
  const ready = Promise.all([loadFonts().then(() => { fontOk = true; }, () => { fontOk = false; }), app.loadJB().then(j => { J = j; }, () => {})]).then(() => { if(view === "labels") drawList(); else if(view === "labeledit" && D) preview(); else if(view === "labelprint") drawPick(); });
  const lay = L => layout(L, J && L.bar && !L.poster ? encode(J, L.code) : null, L.pv ? PICS.get(L.pv) : null);
  const loading = new Map();
  // Fetches the photo of a saved poster, once
  function needPic(i, L){
    if(!L.pv || !L.pn || PICS.has(L.pv)) return null;
    if(!loading.has(L.pv)) loading.set(L.pv, F.getDocs(F.collection(fs, "labels", i, "pics")).then(async s => {
      const p = s.docs.map(d => d.data()).filter(d => d.pv === L.pv).sort((a, b) => a.n - b.n);
      if(p.length === L.pn) PICS.set(L.pv, await makePic(p.map(d => d.v).join("")));
    }).catch(() => {}).finally(() => loading.delete(L.pv)));
    return loading.get(L.pv);
  }
  function writePic(i, L){
    const b = PICS.get(L.pv).b64;
    return Promise.all(Array.from({length: L.pn}, (_, n) => F.setDoc(F.doc(fs, "labels", i, "pics", String(n)), {pv: L.pv, n, v: b.slice(n * PART, (n + 1) * PART)})));
  }
  const dropPic = (i, L) => { for(let n = 0; n < L.pn; n++) F.deleteDoc(F.doc(fs, "labels", i, "pics", String(n))).catch(() => {}); };

  // The label keeps its own price. It only says that the product's price is no longer the one it was made with.
  function change(L){
    if(!L.pcode) return null;
    const p = app.P()[L.pcode];
    if(!p) return app.loaded() ? {gone: true} : null;
    return (p.price || 0) !== L.base || !!p.w !== L.w ? {a: L.base, b: p.price || 0, w: !!p.w} : null;
  }
  const told = c => c.a === c.b ? t("chgU", {u: t(c.w ? "uK" : "uP")}) : t("chg", {a: dt(c.a), b: dt(c.b)});
  // On a promotion the product's price is the crossed-out one, so the promo price is left alone
  // Free items and "% off the 2nd" make no sense by the kilo
  function fixW(L){ if(L.w && WORDS.includes(L.deal)){ L.deal = "price"; if(L.style === "promo") L.price = 0; } return L; }
  function applied(L, c){
    const n = {...L, base: c.b, w: c.w};
    if(L.style === "promo") n.old = c.b; else n.price = c.b;
    return fixW(derive(n));
  }
  function write(i, L, isNew){
    const o = {...L, changedAt: Date.now(), changedBy: app.who()}; delete o.at;
    if(isNew){ o.addedAt = o.changedAt; o.addedBy = o.changedBy; }
    // Offline this answers only when the internet is back, so nobody waits for it
    return F.setDoc(F.doc(fs, "labels", i), o, {merge: true});
  }
  const refused = e => { if(e && e.code === "permission-denied"){ denied = true; app.toast(t("noRules")); return true; } return false; };

  const bar = title => `<div class="bar"><button class="back" aria-label="${esc(t("back"))}"><svg width="28" height="28"><use href="#backI"/></svg></button><h2>${esc(title)}</h2>${app.homeB()}</div>`;

  function openList(){
    elL.innerHTML = bar(t("title")) + `<div class="pad"><button class="go" id="lbNew">${esc(t("add"))}</button><button class="lbprint" id="lbNewC">${esc(t("addC"))}</button><button class="lbprint" id="lbNewP">${esc(t("addP"))}</button><button class="lbprint" id="lbPrint">🖨️ ${esc(t("pr"))}</button><div id="lbDraft"></div>
      <input id="lbQ" class="lbq" type="search" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}" value="${esc(q)}"><div id="lbList" class="lblist"></div></div>`;
    elL.querySelector(".back").onclick = () => app.go(app.isMgr() ? "menu" : "home");
    $("#lbPrint").onclick = () => app.go("labelprint");
    $("#lbNew").onclick = async () => { if(await canDrop()) edit(null, blank()); };
    $("#lbNewP").onclick = async () => { if(await canDrop()) edit(null, {...blank(), style: "promo", poster: true, mmW: 297, mmH: 420, bar: false, shop: app.shopName(), shape: "burst", ...CARDS.promo, pc: "#c21d12"}); };
    $("#lbNewC").onclick = async () => { if(await canDrop()) edit(null, {...blank(), style: "promo", card: true, mmW: CARD.w, mmH: CARD.h, ...CARDS.promo}); };
    $("#lbQ").oninput = e => { q = e.target.value; drawList(); };
    drawList();
  }
  const lastId = L => (Object.entries(LAB).find(([, x]) => x.pv === L.pv) || [""])[0];
  const canDrop = async () => !dirty() || await app.ask(t("leave"));
  function drawList(){
    const box = $("#lbList"); if(!box) return;
    $("#lbNew").disabled = $("#lbNewC").disabled = $("#lbNewP").disabled = denied; $("#lbPrint").hidden = denied || !Object.keys(LAB).length;
    $("#lbDraft").innerHTML = dirty() ? `<div class="lbnote"><span>${esc(t("unsaved"))}: <b>${esc(lname(D) || "…")}</b></span><button id="lbGo">${esc(t("go"))}</button></div>` : "";
    if(dirty()) $("#lbGo").onclick = () => app.go("labeledit");
    if(denied){ box.innerHTML = `<p class="lbnote bad">${esc(t("noRules"))}</p>`; return; }
    const s = q.trim().toLowerCase(), all = Object.entries(LAB);
    $("#lbQ").hidden = !all.length;
    const rows = all.filter(([, L]) => !s || [L.fr, L.ar, L.code].some(x => x.toLowerCase().includes(s))).sort((a, b) => b[1].at - a[1].at);
    if(!rows.length){ box.innerHTML = `<p class="lbempty">${esc(t(!got ? "load" : all.length ? "emptyQ" : "empty"))}</p>`; return; }
    // Nothing is rebuilt when nothing changed (this runs each time any product is saved)
    const now = JSON.stringify([rows, rows.map(([, L]) => change(L)), fontOk, !!J, app.lang(), rows.map(([, L]) => [kindOf(L) && mine(L), loose(L)])]);
    if(now === drawn && box.firstElementChild) return;
    drawn = now;
    box.innerHTML = rows.map(([i, L]) => { const c = change(L), tl = kindOf(L) ? mine(L) : null, st = stateOf(tl);
      return `<article class="lbcard" data-i="${esc(i)}"><button class="lbprev${isBig(L) && L.mmW < L.mmH * 1.2 ? " lbbig" : ""}" data-a="edit" aria-label="${esc(t("edit") + " " + lname(L))}"><canvas width="1" height="1" style="aspect-ratio:${L.mmW}/${L.mmH}"></canvas></button>
        ${c ? `<div class="lbnote ${c.gone ? "" : "bad"}"><span>${c.gone ? "" : "⚠ "}${esc(c.gone ? t("gone") : told(c))}</span>${c.gone ? "" : `<button data-a="upd">${esc(t("upd"))}</button>`}</div>` : ""}
        ${loose(L) && !(L.pcode && !L.code) && !(c && c.gone) ? `<div class="lbnote"><span>${esc(t("lkNo"))}</span><button data-a="link">${esc(t("lkGo"))}</button></div>` : ""}
        ${st ? `<div class="lbnote"><span>${esc(t(st, {x: said(tl)}))}</span><button data-a="tstop">${esc(t("tlStop"))}</button></div>` : ""}
        <div class="lbacts"><button data-a="edit">${esc(t("edit"))}</button><button data-a="dup">${esc(t("dup"))}</button><button data-a="del" class="warn">${esc(t("del"))}</button></div></article>`; }).join("");
    watch(box);
    box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => act(b.dataset.a, b.closest(".lbcard").dataset.i));
  }
  async function act(a, i){
    const L = LAB[i]; if(!L) return;
    if(a === "link"){
      const n = {...L}; delete n.at;
      if(!(normal(L) > 0) && !app.P()[L.code]){ app.toast(t("lkPrice")); return; }
      if(await linkUp(n)) write(i, n).catch(refused);
      return;
    }
    if(a === "tstop"){ const w = mine(L); if(w && await app.ask(t("tlAskS", {n: w.name, x: dealSign(w)}))) stopTill(L); return; }
    if(a === "del"){
      if(!(await app.ask(t("delQ", {x: lname(L)})))) return;
      const w = kindOf(L) ? mine(L) : null, last = !Object.entries(LAB).some(([j, x]) => j !== i && x.pcode === L.pcode && kindOf(x));
      if(w && last && ["tlOn", "tlWait"].includes(stateOf(w)) && await app.ask(t("tlDel"))) stopTill(L);
      if(id === i){ D = null; id = null; }
      dropPic(i, L); F.deleteDoc(F.doc(fs, "labels", i)).catch(refused); app.toast(t("deleted")); return;
    }
    if(a === "upd"){
      const c = change(L); if(!c || c.gone) return;
      const n = applied(L, c);
      // An update that no longer makes sense (a promo above the normal price) is opened instead of saved
      if(!check(n)){ write(i, n).catch(refused); app.toast(t("updDone")); if(id === i){ D = null; id = null; } return; }
      if(await canDrop()){ edit(i, L); D = n; openEdit(); check(D) && err(check(D)); }
      return;
    }
    if(!(id === i && a === "edit" && dirty()) && !(await canDrop())) return;
    if(a === "edit" && id === i && dirty()){ app.go("labeledit"); return; }
    if(a === "dup"){ edit(null, L); orig = ""; app.toast(t("copyMsg")); } else edit(i, L);
  }
  function edit(i, L){ const p = needPic(i || lastId(L), L); if(p) p.then(() => { if(view === "labeledit" && D && D.pv === L.pv) redraw(); });
    id = i; D = {...L}; delete D.at; orig = JSON.stringify(D); app.go("labeledit"); }

  function check(L){
    if(L.poster ? ![L.fr, L.ar, L.hF, L.hA, L.mF, L.mA].some(x => x.trim()) : !L.fr.trim() && !L.ar.trim()) return L.poster ? "eNameP" : "eName";
    const k = kindOf(L), free = L.mix && SEVERAL.includes(k), whole = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
    if(k && k !== "custom"){
      if(!(L.old > 0) && !free) return "ePrice";
      if(["pct", "second"].includes(k) && !whole(L.dp, 1, k === "pct" ? 99 : 100)) return "eDeal";
      if(["nfor", "second"].includes(k) && !whole(L.dn, 2, 20)) return "eDeal";
      if(k === "forpay" && !(whole(L.dn, 2, 20) && whole(L.dm, 1, L.dn - 1))) return "eDeal";
      if(k === "xfory" && !(whole(L.dn, 1, 20) && whole(L.dm, 1, 20))) return "eDeal";
    }
    if(!(L.price > 0) && !(free && WORDS.includes(k)) && !(L.poster && !k)) return "ePrice";
    if(k === "custom" && !L.dF.trim() && !L.dA.trim()) return "eDealT";
    if(k === "price" && !(L.old > L.price)) return "eOld";
    if(k === "nfor" && L.old > 0 && !(L.price < L.old * L.dn)) return "eCheaper";
    if(!(L.q >= 0)) return "eQty";
    if(L.poster) return L.mmW >= 100 && L.mmW <= 5000 && L.mmH >= 100 && L.mmH <= 5000 ? "" : "eSizeP";
    if(!L.card && !(L.mmW >= 60 && L.mmW <= 190 && L.mmH >= 26 && L.mmH <= 120)) return "eSize";
    return "";
  }
  const err = k => { $("#lbErr").textContent = k ? t(k) : ""; };
  const dec = m => m > 0 ? (m / 1000).toFixed(3) : "";
  function openEdit(){
    if(!D){ app.go("labels"); return; }
    const inp = (k, type, extra = "") => `<label class="f" for="lb_${k}">${esc(t(k === "price" && D.w ? "priceK" : k))}</label><input id="lb_${k}" ${type} ${extra}>`;
    const chk = (k, l) => `<label class="lbchk"><input type="checkbox" id="lb_${k}" ${D[k] ? "checked" : ""}><span>${esc(t(l))}</span></label>`;
    // Each kind of deal asks only for what it needs
    const box = (k, l, dec) => `<div><label class="f" for="lb_${k}">${esc(t(l))}</label><input id="lb_${k}" inputmode="${dec ? "decimal" : "numeric"}" autocomplete="off"></div>`;
    const dealForm = () => {
      const k = D.deal, now = k === "xfory" && D.dn === 1 && D.dm === 1 ? "bogo" : k, opts = D.w ? ["price", "pct", "nfor", "custom"] : ["price", "pct", "nfor", "bogo", "xfory", "forpay", "second", "custom"];
      const f = {price: [["price", D.w ? "priceK" : "price", 1], ["old", "old", 1]], pct: [["old", "normal", 1], ["dp", "dpct"]], nfor: [["dn", D.w ? "nKilo" : "nItems"], ["price", "dealP", 1], ["old", "normal", 1]],
        forpay: [["dn", "nGet"], ["dm", "nPaid"], ["old", "normal", 1]], xfory: [["dn", "nPay"], ["dm", "nFree"], ["old", "normal", 1]], second: [["dn", "nth"], ["dp", "dpct"], ["old", "normal", 1]], custom: [["price", D.w ? "priceK" : "price", 1], ["old", "normal", 1]]}[k];
      return `<label class="f" for="lbDeal">${esc(t("deal"))}</label><select id="lbDeal">${opts.map(o => `<option value="${o}" ${o === now ? "selected" : ""}>${esc(t("d_" + o))}</option>`).join("")}</select>
        ${k === "custom" ? `<div class="lb2"><div>${inp("dF", 'autocomplete="off" dir="ltr" maxlength="40"')}</div><div>${inp("dA", 'autocomplete="off" dir="rtl" maxlength="40"')}</div></div>` : ""}
        <div class="lb2 lbdeal">${f.map(a => box(...a)).join("")}</div>${SEVERAL.includes(k) ? chk("mix", "mix") : ""}<div id="lbProfit"></div><div id="lbTill"></div>`;
    };
    const color = (k, l) => `<label class="lbcol"><input type="color" id="lb_${k}" value="${D[k]}"><span>${esc(t(l))}</span></label>`;
    const seg = (k, vals) => `<div class="lbseg" style="grid-template-columns:repeat(${vals.length},minmax(0,1fr))">${vals.map(([v, l]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${D[k] === v}" class="${D[k] === v ? "on" : ""}">${esc(t(l))}</button>`).join("")}</div>`;
    const big = isBig(D), sect = (k, body) => `<details${openD[k] ? " open" : ""} data-o="${k}"><summary>${esc(t(k))}</summary>${body}</details>`;
    const duo = (a, b, max) => `<div class="lb2"><div>${inp(a, `autocomplete="off" dir="ltr" maxlength="${max}" ${a === "mF" ? `placeholder="${esc(t("mPh"))}"` : ""}`)}</div><div>${inp(b, `autocomplete="off" dir="rtl" maxlength="${max}"`)}</div></div>`;
    const headBox = () => sect("heads", `<select id="lbHead" aria-label="${esc(t("heads"))}"><option value="">${esc(t("headPick"))}</option>${HEADS.map(([a, b], i) => `<option value="${i}">${esc(a)} · ${esc(b)}</option>`).join("")}</select>${duo("hF", "hA", 40)}${big ? duo("mF", "mA", 90) + inp("shop", 'autocomplete="off" maxlength="60"') : ""}`);
    const range = (k, l, a, b, st) => `<label class="f" for="lb_${k}">${esc(t(l))}</label><input type="range" id="lb_${k}" min="${a}" max="${b}" step="${st}" value="${D[k]}">`;
    const photoBox = () => sect("photo", `<label class="btn lbfile"><span>${esc(t(D.pv ? "phChg" : "phAdd"))}</span><input type="file" id="lbPic" accept="image/*" hidden></label>${!D.pv ? "" : !PICS.has(D.pv) ? `<p class="lbhelp">${esc(t("phWait"))}</p>` : `<p class="lbhelp" style="margin-top:10px">${esc(t("phMove"))}</p>${range("pz", "phZoom", .3, 3, .05)}${chk("cut", "cut")}${D.cut ? range("ct", "cutT", 5, 80, 1) : ""}<button type="button" class="link" id="lbPicX">${esc(t("phDel"))}</button>`}`);
    const lookBox = () => `<div class="f lbh">${esc(t("look"))}</div>${seg("tpl", [["half", "tHalf"], ["full", "tFull"]])}<div class="f lbh">${esc(t("shape"))}</div>${seg("shape", [["none", "s_none"], ["burst", "s_burst"], ["round", "s_round"]])}`;
    const pi = D.poster ? POSTERS.findIndex(s => s[1] === D.mmW && s[2] === D.mmH || s[1] === D.mmH && s[2] === D.mmW) : -1, cm = v => num(v / 10);
    const posterSize = () => `<label class="f" for="lbPSize">${esc(t("size"))}</label><select id="lbPSize">${POSTERS.map((s, i) => `<option value="${i}" ${i === pi ? "selected" : ""}>${s[0]}${s[0][0] === "A" ? ` (${cm(s[1])} × ${cm(s[2])} cm)` : ""}</option>`).join("")}<option value="-1" ${pi < 0 ? "selected" : ""}>${esc(t("custom"))}</option></select>
      <div class="lb2" ${pi < 0 ? "" : "hidden"}><div><label class="f" for="lbWcm">${esc(t("wcm"))}</label><input id="lbWcm" inputmode="decimal" value="${cm(D.mmW)}"></div><div><label class="f" for="lbHcm">${esc(t("hcm"))}</label><input id="lbHcm" inputmode="decimal" value="${cm(D.mmH)}"></div></div>
      ${pi >= 0 && POSTERS[pi][1] !== POSTERS[pi][2] ? `<label class="lbchk"><input type="checkbox" id="lbTurn" ${D.mmW > D.mmH ? "checked" : ""}><span>${esc(t("turn"))}</span></label>` : ""}`;
    const themes = `<div class="f lbh">${esc(t("themes"))}</div><div class="lbth">${Object.entries(THEMES).map(([k, c]) => `<button type="button" data-th="${k}" aria-label="${k}" style="background:linear-gradient(135deg,${c[0]} 0 58%,${big ? c[3] : c[1]} 58%)"></button>`).join("")}</div>`;
    const std = D.card ? -2 : SIZES.findIndex(s => s[0] === D.mmW && s[1] === D.mmH);
    elE.innerHTML = bar(t(D.poster ? (id ? "editP" : "newP") : D.card ? (id ? "editC" : "newC") : id ? "editT" : "newT")) + `
      <div class="lbstage"><canvas id="lbCv" role="img"></canvas><small id="lbReal"></small><p id="lbWarn" class="warn" role="status"></p></div>
      <form class="pad" id="lbForm">
        ${D.poster ? posterSize() : ""}
        <label class="f" for="lbImp" ${D.poster ? "" : `style="margin-top:0"`}>${esc(t("imp"))}</label><input id="lbImp" type="search" autocomplete="off" placeholder="${esc(t("impPh"))}"><div id="lbHits"></div><div id="lbLink"></div>
        <div class="f lbh">${esc(t("style"))}</div><div class="lbseg">${Object.keys(STYLES).map(s => `<button type="button" data-s="${s}" aria-pressed="${s === D.style}" class="${s === D.style ? "on" : ""}">${esc(t(s))}</button>`).join("")}</div>
        ${inp("fr", 'autocomplete="off" dir="ltr"')}${inp("ar", 'autocomplete="off" dir="rtl"')}
        ${D.style === "promo" ? dealForm() : `<div class="lb2"><div>${inp("price", 'inputmode="decimal" autocomplete="off"')}</div></div>`}
        ${chk("w", "w")}
        ${D.w ? "" : `<label class="f" for="lb_q">${esc(t("qty"))}</label><div class="lb2"><input id="lb_q" inputmode="decimal" autocomplete="off"><select id="lb_qu" aria-label="${esc(t("qty"))}"><option value="">${esc(t("none"))}</option>${Object.keys(UNITS).map(x => `<option ${x === D.qu ? "selected" : ""}>${x}</option>`).join("")}</select></div>`}
        ${D.style === "promo" ? "" : `<div class="lb2"><div>${inp("tagF", 'autocomplete="off" dir="ltr"')}</div><div>${inp("tagA", 'autocomplete="off" dir="rtl"')}</div></div>`}
        ${big ? lookBox() + photoBox() + headBox() : D.style === "promo" ? headBox() : ""}
        ${D.poster ? "" : inp("code", `autocomplete="off" dir="ltr" maxlength="40" placeholder="${esc(t("codePh"))}"`)}
        <details${openD.c ? " open" : ""} id="lbDc"><summary>${esc(t("colors"))}</summary>${themes}<div class="lbcols">${color("band", "cBand")}${color("bg", "cBg")}${color("pc", "cPrice")}${big ? color("sc", "cShape") : ""}</div><button type="button" class="link" id="lbReset">${esc(t("reset"))}</button></details>
        <details${openD.s ? " open" : ""} id="lbDs" ${D.poster ? "hidden" : ""}><summary>${esc(t("size"))}</summary>
          <select id="lbSize" aria-label="${esc(t("size"))}">${SIZES.map((s, i) => `<option value="${i}" ${i === std ? "selected" : ""}>${s[0]} × ${s[1]} mm</option>`).join("")}<option value="card" ${D.card ? "selected" : ""}>${esc(t("cardS"))}</option><option value="-1" ${std === -1 ? "selected" : ""}>${esc(t("custom"))}</option></select>
          <div class="lb2" id="lbCus" ${std === -1 ? "" : "hidden"}><div><label class="f" for="lb_mmW">${esc(t("wmm"))}</label><input id="lb_mmW" inputmode="decimal"></div><div><label class="f" for="lb_mmH">${esc(t("hmm"))}</label><input id="lb_mmH" inputmode="decimal"></div></div>
          ${D.card ? `<p class="lbhelp">${esc(t("cardH"))}</p>` : ""}${chk("bar", "sBar")}${chk("unit", "sUnit")}${D.card ? "" : chk("left", "left")}</details>
        <div class="err" id="lbErr" role="alert"></div>
        <button class="go" type="submit">${esc(t("save"))}</button>
        ${id ? `<div class="lbacts" style="margin-top:12px"><button type="button" id="lbDup">${esc(t("dup"))}</button><button type="button" id="lbDel" class="warn">${esc(t("del"))}</button></div>` : ""}
      </form>`;
    const n = v => { const x = parseFloat(app.latin(v)); return isFinite(x) ? x : 0; };
    const V = {fr: D.fr, ar: D.ar, tagF: D.tagF, tagA: D.tagA, code: D.code, price: dec(D.price), old: dec(D.old), q: D.q ? num(D.q) : "", dF: D.dF, dA: D.dA, dn: D.dn, dm: D.dm, dp: D.dp, hF: D.hF, hA: D.hA, mF: D.mF, mA: D.mA, shop: D.shop, mmW: D.mmW, mmH: D.mmH};
    for(const k in V){
      const e = $("#lb_" + k); if(!e) continue;
      e.value = V[k];
      e.oninput = () => { const v = e.value; D[k] = k === "price" || k === "old" ? Math.max(0, toM(app.latin(v)) || 0) : ["q", "mmW", "mmH", "dn", "dm", "dp"].includes(k) ? n(v) : v; derive(D); err(""); preview(); };
    }
    for(const k of ["w", "bar", "unit", "left", "mix", "cut"]) if($("#lb_" + k)) $("#lb_" + k).onchange = e => { D[k] = e.target.checked; if(k === "w"){ fixW(D); derive(D); redraw(); } else if(k === "cut"){ redraw(); } else preview(); };
    for(const k of ["band", "bg", "pc", "sc"]) if($("#lb_" + k)) $("#lb_" + k).oninput = e => { D[k] = e.target.value; preview(); };
    for(const k of ["pz", "ct"]) if($("#lb_" + k)) $("#lb_" + k).oninput = e => { D[k] = +e.target.value; soon(); };
    elE.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { D[b.dataset.k] = b.dataset.v; redraw(); });
    elE.querySelectorAll("[data-o]").forEach(d => d.ontoggle = () => { openD[d.dataset.o] = d.open; });
    elE.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { const c = THEMES[b.dataset.th]; openD.c = true; D.band = c[0]; D.bg = c[1]; D.pc = big ? c[2] : contrast(c[0], "#ffffff") > 3 ? c[0] : "#111111"; if(big){ D.sc = c[3]; if(D.shape !== "none" && contrast(D.pc, D.sc) < 2.6) D.pc = contrast(c[0], c[3]) >= 2.6 ? c[0] : "#111111"; } redraw(); });
    if($("#lbHead")) $("#lbHead").onchange = e => { const h = HEADS[e.target.value]; if(!h) return; [D.hF, D.hA] = h; openD.heads = true; redraw(); };
    if($("#lbPic")) $("#lbPic").onchange = async e => {
      const f = e.target.files[0], mine = D; if(!f) return; app.toast(t("phWait"));
      try { const p = await readFile(f); if(D !== mine) return; D.pv = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); PICS.set(D.pv, p); D.pn = Math.ceil(p.b64.length / PART); D.pz = 1; D.px = D.py = 0; openD.photo = true; redraw(); } catch(x) { app.toast(t("phBad")); }
    };
    if($("#lbPicX")) $("#lbPicX").onclick = () => { D.pv = ""; D.pn = 0; D.cut = false; redraw(); };
    if(D.poster){
      $("#lbPSize").onchange = e => { const s = POSTERS[e.target.value]; if(s){ const land = s[0][0] === "A" && pi >= 0 && POSTERS[pi][0][0] === "A" && D.mmW > D.mmH; [D.mmW, D.mmH] = land ? [s[2], s[1]] : [s[1], s[2]]; } else { D.mmW = 1200; D.mmH = 600; } redraw(); };
      for(const [q, k] of [["#lbWcm", "mmW"], ["#lbHcm", "mmH"]]) $(q).oninput = e => { D[k] = Math.round(n(e.target.value) * 10); err(""); preview(); };
      if($("#lbTurn")) $("#lbTurn").onchange = () => { [D.mmW, D.mmH] = [D.mmH, D.mmW]; redraw(); };
    }
    // The photo follows the finger on the preview
    const cv0 = $("#lbCv"); cv0.style.touchAction = D.pv ? "none" : ""; let from = null;
    cv0.onpointerdown = e => { if(!D.pv || !frame) return; from = [e.clientX, e.clientY, D.px, D.py]; cv0.setPointerCapture(e.pointerId); };
    cv0.onpointermove = e => { if(!from) return; const b = cv0.getBoundingClientRect(), k = Math.min(b.width / D.mmW, b.height / D.mmH), lim = v => Math.min(1.5, Math.max(-1.5, v)); D.px = lim(from[2] + (e.clientX - from[0]) / k / (frame.w / 2)); D.py = lim(from[3] + (e.clientY - from[1]) / k / (frame.h / 2)); soon(); };
    cv0.onpointerup = cv0.onpointercancel = () => { from = null; };
    if($("#lb_qu")) $("#lb_qu").onchange = e => { D.qu = e.target.value; preview(); };
    if($("#lbDeal")) $("#lbDeal").onchange = e => {
      const v = e.target.value, was = D.deal; D.deal = v === "bogo" ? "xfory" : v;
      if(v === "bogo") D.dn = D.dm = 1;
      if(v === "xfory"){ D.dn = 2; D.dm = 1; }
      if(v === "forpay"){ D.dn = 3; D.dm = 2; }
      if(v === "nfor" || v === "second") D.dn = Math.max(2, D.dn);
      if(v === "pct") D.dp = 20;
      if(v === "second") D.dp = 50;
      if(D.deal !== was) D.price = 0;   // a typed price means something else in another deal
      derive(D); redraw(); $("#lbDeal").focus();
    };
    elE.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { setStyle(b.dataset.s); redraw(); });
    $("#lbReset").onclick = () => { Object.assign(D, colsOf(D)); redraw(); };
    $("#lbDc").ontoggle = e => { openD.c = e.target.open; }; $("#lbDs").ontoggle = e => { openD.s = e.target.open; };
    $("#lbSize").onchange = e => {
      const c = e.target.value === "card";
      if(c !== D.card){ D.card = c; [D.mmW, D.mmH] = c ? [CARD.w, CARD.h] : SIZES[e.target.value] || SIZES[0]; Object.assign(D, colsOf(D)); openD.s = true; redraw(); return; }
      const s = SIZES[e.target.value]; $("#lbCus").hidden = !!s; if(s){ [D.mmW, D.mmH] = s; $("#lb_mmW").value = s[0]; $("#lb_mmH").value = s[1]; } preview(); };
    $("#lbImp").oninput = e => hits(e.target.value);
    $("#lbImp").onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); const v = e.target.value.trim(), p = app.P()[v] || found(v)[0]; if(p) take(p); } };
    elE.querySelector(".back").onclick = async () => { if(await canDrop()){ D = null; id = null; app.go("labels"); } };
    if(id){ const i = id; $("#lbDup").onclick = () => { const c = {...D}; edit(null, c); orig = ""; openEdit(); window.scrollTo(0, 0); app.toast(t("copyMsg")); }; $("#lbDel").onclick = async () => { await act("del", i); if(!D) app.go("labels"); }; }
    $("#lbForm").onsubmit = e => { e.preventDefault(); save(); };
    link(); preview(); drawTill();
  }
  const openD = {c: false, s: false, photo: false, heads: false};
  // Typing a price updates the till's box a moment later; what is being typed inside the box itself is left alone
  let tTimer = 0; const tillSoon = () => { clearTimeout(tTimer); tTimer = setTimeout(() => { const b = $("#lbTill"); if(D && b && !b.contains(document.activeElement)) drawTill(); }, 250); };
  let frame = null, raf = 0;   // frame: where the photo is on the poster, in mm
  const soon = () => { if(!raf) raf = requestAnimationFrame(() => { raf = 0; if(D) preview(); }); };
  function redraw(){ const y = window.scrollY; openEdit(); window.scrollTo(0, y); }
  function setStyle(s){
    const old = D.style; D.style = s; Object.assign(D, colsOf(D));
    // The product's own price becomes the crossed-out price of a promotion, and comes back when leaving it
    if(s === "promo" && old !== "promo" && !D.old) D.old = D.price;
    if(old === "promo" && s !== "promo"){ if(D.old) D.price = D.old; D.old = 0; }
    if(s === "promo"){ fixW(D); derive(D); }
    if(s === "new" && !D.tagF && !D.tagA){ D.tagF = "Nouveau"; D.tagA = "جديد"; }
    if(old === "new" && s !== "new" && D.tagF === "Nouveau"){ D.tagF = ""; D.tagA = ""; }
    if(s === "weight") D.w = true;
  }
  const found = v => { const s = v.trim().toLowerCase(); return s ? app.list().filter(p => [p.code, p.fr, p.ar, p.en].some(x => String(x || "").toLowerCase().includes(s))).slice(0, 6) : []; };
  function hits(v){
    const r = found(v), box = $("#lbHits");
    box.innerHTML = r.length ? r.map((p, i) => `<button type="button" class="lbhit" data-n="${i}"><b>${esc(p.fr)}${p.ar ? ` · <bdi>${esc(p.ar)}</bdi>` : ""}</b><small>${esc(p.code)} · ${dt(p.price)} DT${p.w ? " / kg" : ""}</small></button>`).join("") : v.trim() ? `<p class="lbempty">${esc(t("impNo"))}</p>` : "";
    box.querySelectorAll("[data-n]").forEach(b => b.onclick = () => take(r[b.dataset.n]));
  }
  function take(p){
    Object.assign(D, {mixc: "", fr: p.fr || "", ar: p.ar || "", code: String(p.code), pcode: String(p.code), price: p.price || 0, base: p.price || 0, w: !!p.w, old: 0, q: 0, qu: ""});
    if(p.w && D.style === "simple") setStyle("weight"); else if(!p.w && D.style === "weight") setStyle("simple");
    D.w = !!p.w;
    if(D.style === "promo"){ D.old = p.price || 0; D.price = 0; fixW(D); derive(D); }
    redraw();
  }
  function link(){
    const box = $("#lbLink"); if(!box) return;
    const c = change(D), p = D.pcode && app.P()[D.pcode];
    box.innerHTML = !D.pcode ? "" : `<div class="lbnote ${c && !c.gone ? "bad" : ""}"><span>${esc(c ? (c.gone ? t("gone") : "⚠ " + told(c)) : t("linked", {x: p ? app.pname(p) : D.pcode}))}</span>${c && !c.gone ? `<button type="button" id="lbUpd">${esc(t("upd"))}</button>` : `<button type="button" id="lbUn">${esc(t("unlink"))}</button>`}</div>`;
    if($("#lbUpd")) $("#lbUpd").onclick = () => { D = applied(D, c); redraw(); };
    if($("#lbUn")) $("#lbUn").onclick = () => { D.pcode = ""; D.base = 0; link(); };
  }
  function preview(){
    const cv = $("#lbCv"); if(!cv || fontOk === null) return;
    showProfit(); tillSoon();
    const L = clean(D), l = lay(L); frame = l.pic || null;
    paint(cv, l, isBig(L) ? 900 / Math.max(l.W, l.H) : Math.max(8, 700 / l.W));
    cv.setAttribute("aria-label", t("preview") + ": " + [L.fr, L.ar, dt(L.price) + " DT"].filter(Boolean).join(", "));
    $("#lbReal").textContent = L.poster ? t("realP", {a: num(L.mmW / 10), b: num(L.mmH / 10)}) : t("real", {a: num(L.mmW), b: num(L.mmH)});
    $("#lbWarn").textContent = [...l.warn, ...(fontOk ? [] : ["noFont"])].map(k => t(k)).join(" ");
  }
  // What the deal really earns, from the product's cost price (managers only)
  function showProfit(){
    const box = $("#lbProfit"); if(!box) return;
    if(!app.isMgr()){ box.innerHTML = ""; return; }
    const p = D.pcode && app.P()[D.pcode], c = p ? p.cost || 0 : 0, two = x => dt(Math.abs(Math.round(x))), sg = x => (x < 0 ? "−" : "") + two(x), pc = x => (x < 0 ? "−" : "") + Math.abs(Math.round(x));
    if(!p || !c){ box.innerHTML = `<div class="lbpf"><b>${esc(t("pfT"))}</b><p>${esc(t(p ? "pfNoCost" : "pfNoLink"))}</p></div>`; return; }
    const L = clean(D); if(!(L.price > 0 && L.old > 0)){ box.innerHTML = ""; return; }
    const r = profit(L, c), each = L.w ? "pfKilo" : "pfEach";
    box.innerHTML = `<div class="lbpf ${r.keep <= 0 ? "bad" : ""}"><b>${esc(t("pfT"))}</b><dl><dt>${esc(t("pfNorm"))}</dt><dd>${esc(t(each, {x: sg(r.normal), p: pc(r.npct)}))}</dd><dt>${esc(t("pfDeal"))}</dt><dd>${esc(t(each, {x: sg(r.each), p: pc(r.pct)}))}</dd></dl>
      ${r.n > 1 ? `<p>${esc(t("pfTot", {t: dt(r.pay), n: r.n + (L.w ? " kg" : ""), c: dt(r.cost), x: sg(r.keep)}))}</p>` : ""}
      ${r.keep < 0 ? `<p class="warn">⚠ ${esc(t("pfLoss", {x: two(r.keep)}))}</p>` : r.keep === 0 ? `<p class="warn">⚠ ${esc(t("pfZero"))}</p>` : r.times > 1.05 ? `<p>${esc(t("pfMore", {k: r.times.toFixed(1).replace(".", ",")}))}</p>` : ""}</div>`;
  }
  // One product, one number: on the label, in the stock and at the till. A label finds its product by the number, or offers to add it.
  // It never changes a product: not its number, not its price. Without a number, the lowest free one is taken (1, 2, 3…), as the till does.
  const normal = L => kindOf(L) ? L.old : L.price;
  const loose = L => !L.poster && app.loaded() && !(L.pcode && app.P()[L.pcode] && (!L.code || L.code === L.pcode));
  async function linkUp(L){
    if(!loose(L)) return true;
    const P = app.P(), was = L.pcode && P[L.pcode];
    if(was && await app.ask(t("lkMis", {n: app.pname(was), a: L.pcode, b: L.code}))){ L.code = L.pcode; return true; }
    const tie = p => { L.code = L.pcode = String(p.code); L.base = normal(L) || p.price || 0; };
    if(L.code && P[L.code]){ tie(P[L.code]); app.toast(t("lkDone", {n: app.pname(P[L.code])})); return true; }
    const name = L.fr.trim() || L.ar.trim(), price = normal(L);
    L.pcode = ""; L.base = 0;
    if(!name || !(price > 0)) return false;
    let c = L.code; if(!c){ let n = 1; const taken = new Set(Object.values(LAB).map(x => x.code)); while(P[n] || taken.has(String(n))) n++; c = String(n); }
    if(!(await app.ask(t("lkAdd", {n: name, p: dt(price), k: L.w ? t("perK") : "", c})))) return false;
    if(!app.P()[c]) app.addProduct({code: c, fr: name, ar: L.ar.trim(), price, w: L.w});
    L.code = c; tie(app.P()[c]); app.toast(t(app.isMgr() ? "lkNew" : "lkWait", {n: name})); return true;
  }
  let saving = false;
  async function save(){
    if(saving) return;
    const e = check(D); err(e);
    if(e){ if(e.startsWith("eSize")){ $("#lbDs").open = true; } return; }
    const L = clean(D); for(const k of ["fr", "ar", "tagF", "tagA", "code", "hF", "hA", "mF", "mA", "shop"]) L[k] = L[k].trim();
    const mine0 = D; saving = true;
    try { await linkUp(L); } finally { saving = false; }
    if(D !== mine0) return;   // the page was left while the question was open
    const isNew = !id, i = id || F.doc(col()).id, keep = D, was = !isNew && LAB[i] || {pn: 0, pv: ""};
    if(L.pv && !PICS.has(L.pv) && isNew){ L.pv = ""; L.pn = 0; }
    if(!L.pv && was.pn) dropPic(i, was);
    // Older Firebase rules refuse the photo: the poster is then kept without it, and the user is told
    if(L.pv && L.pv !== was.pv) writePic(i, L).catch(x => { if(x && x.code === "permission-denied"){ F.setDoc(F.doc(fs, "labels", i), {pv: "", pn: 0}, {merge: true}).catch(() => {}); app.toast(t("phRules")); } });
    // If Firebase refuses, the label comes back as unsaved instead of being lost
    write(i, L, isNew).catch(x => { if(refused(x) && !D){ D = keep; id = isNew ? null : i; orig = ""; if(view === "labels") drawList(); } });
    const tied = L.pcode && L.pcode !== D.pcode;
    D = null; id = null; if(!tied) app.toast(t("saved")); app.go("labels");
  }

  // ---------- Printing (managers and the shop's phones) ----------
  const txt = () => ({rule: t("rule"), page: (a, b) => t("page", {a, b})});
  const dropPdf = () => { if(pdf) URL.revokeObjectURL(pdf.url); pdf = null; };
  function sheets(){
    const items = [];
    Object.keys(SEL).forEach(i => { if(!LAB[i]){ delete SEL[i]; return; } const l = lay(LAB[i]); for(let n = 0; n < SEL[i]; n++) items.push({lay: l, key: i}); });
    return items.length ? arrange(items) : [];
  }
  const nSel = () => Object.values(SEL).reduce((a, b) => a + b, 0);
  function openPrint(){
    dropPdf(); drawn = "";
    elP.innerHTML = bar(t("prT")) + `<div class="pad"><p class="lbhelp">${esc(t("prHelp"))}</p><div class="lbacts" id="lpTop"><button id="lpAll">${esc(t("all"))}</button><button id="lpNone">${esc(t("none0"))}</button></div>
      <input id="lpQ" class="lbq" type="search" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}"><div id="lpList" class="lblist"></div>
      <div id="lpPrev" class="lpprev"></div></div><div class="lpbar" id="lpBar" hidden></div>`;
    elP.querySelector(".back").onclick = () => app.go(app.canLab() ? "labels" : "home");
    $("#lpAll").onclick = () => { Object.keys(LAB).forEach(i => { SEL[i] = SEL[i] || 1; }); picked(true); };
    $("#lpNone").onclick = () => { SEL = {}; picked(true); };
    $("#lpQ").oninput = () => drawPick();
    drawPick();
  }
  function drawPick(){
    const box = $("#lpList"); if(!box) return;
    const all = Object.entries(LAB), s = $("#lpQ").value.trim().toLowerCase();
    $("#lpTop").hidden = $("#lpQ").hidden = denied || !all.length;
    if(denied || !all.length){ box.innerHTML = `<p class="${denied ? "lbnote bad" : "lbempty"}">${esc(t(denied ? (app.isMgr() ? "noRules" : "noRulesS") : !got ? "load" : app.isMgr() ? "empty" : "noneS"))}</p>`; drawn = ""; picked(); return; }
    const rows = all.filter(([, L]) => !s || [L.fr, L.ar, L.code].some(x => x.toLowerCase().includes(s))).sort((a, b) => lname(a[1]).localeCompare(lname(b[1])));
    const now = JSON.stringify([rows, rows.map(([, L]) => change(L)), fontOk, !!J, app.lang(), app.isMgr()]);
    if(now === drawn && box.firstElementChild) return;
    drawn = now;
    box.innerHTML = rows.length ? rows.map(([i, L]) => { const c = change(L);
      return `<article class="lbcard" data-i="${esc(i)}"><div class="lbprev${isBig(L) && L.mmW < L.mmH * 1.2 ? " lbbig" : ""}"><canvas width="1" height="1" role="img" aria-label="${esc(lname(L))}" style="aspect-ratio:${L.mmW}/${L.mmH}"></canvas></div>
        ${c && !c.gone ? `<p class="lbnote bad">⚠ ${esc(app.isMgr() ? told(c) : t("chgS", {b: dt(c.b)}))}</p>` : ""}
        <div class="lpq"><button data-d="-1" aria-label="${esc(t("less") + " " + lname(L))}">−</button><output>${SEL[i] || 0}</output><button data-d="1" aria-label="${esc(t("more") + " " + lname(L))}">+</button></div></article>`; }).join("") : `<p class="lbempty">${esc(t("emptyQ"))}</p>`;
    watch(box);
    box.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const i = b.closest(".lbcard").dataset.i, n = Math.min(99, Math.max(0, (SEL[i] || 0) + +b.dataset.d)); if(n) SEL[i] = n; else delete SEL[i]; picked(true); });
    picked(true);
  }
  function picked(changed){
    if(changed) dropPdf();
    elP.querySelectorAll(".lbcard").forEach(el => { const n = SEL[el.dataset.i] || 0; el.querySelector("output").textContent = n; el.classList.toggle("on", n > 0); el.querySelector('[data-d="-1"]').disabled = !n; });
    const pg = denied || fontOk === null ? [] : sheets(), prev = $("#lpPrev"), foot = $("#lpBar"), rtl = app.lang() === "ar", SHOW = 4;
    foot.hidden = !pg.length;
    prev.innerHTML = pg.slice(0, SHOW).map((p, i) => `<canvas role="img" aria-label="${esc(t("page", {a: i + 1, b: pg.length}))}"></canvas>`).join("") + (pg.length > SHOW ? `<p class="lbempty">${esc(t("morePg", {n: pg.length - SHOW}))}</p>` : "");
    prev.querySelectorAll("canvas").forEach((cv, i) => paintSheet(cv, pg[i], pg.length, txt(), rtl, pg[i].poster ? 800 / Math.max(pg[i].w, pg[i].h) : 4));
    const miss = Object.keys(SEL).map(i => LAB[i] && needPic(i, LAB[i])).filter(Boolean); if(miss.length) Promise.all(miss).then(() => { if(view === "labelprint" && Object.keys(SEL).some(i => LAB[i] && PICS.has(LAB[i].pv))) picked(); });
    const bigs = pg.some(p => p.poster);
    if(!pg.length) return;
    const sum = `<b>${esc(t(bigs ? "sumP" : "sum", {n: nSel(), p: pg.length}))}</b>`;
    if(!pdf){
      foot.innerHTML = `${sum}<button class="go" id="lpMake" ${busyPdf ? "disabled" : ""}>${esc(t(busyPdf ? "making" : "make"))}</button>`;
      $("#lpMake").onclick = make; return;
    }
    const can = navigator.canShare && navigator.canShare({files: [pdf.file]});
    foot.innerHTML = `${sum}<p>${esc(t(bigs ? "howP" : "how"))}</p><div class="lbacts"><a class="lpa pri" href="${pdf.url}" target="_blank" rel="noopener">${esc(t("open"))}</a>${can ? `<button id="lpShare">${esc(t("share"))}</button>` : `<a class="lpa" href="${pdf.url}" download="${pdf.file.name}">${esc(t("dl"))}</a>`}</div>`;
    if(can) $("#lpShare").onclick = async () => { try { await navigator.share({files: [pdf.file]}); } catch(e) {} };
  }
  async function make(){
    if(busyPdf) return;
    busyPdf = true; dropPdf(); picked();
    const was = JSON.stringify([SEL, drawn, app.lang()]);
    try {
      await ready; await Promise.all(Object.keys(SEL).map(i => LAB[i] && needPic(i, LAB[i])));
      const pages = sheets(), blob = await makePdf(pages, txt(), app.lang() === "ar"), d = new Date(), z = n => String(n).padStart(2, "0");
      const file = new File([blob], `${app.shopName().normalize("NFD").replace(/[^A-Za-z0-9]+/g, " ").trim().replace(/ /g, "_") || "Magasin"}_${pages.every(p => p.poster) ? "affiches" : "etiquettes"}_${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.pdf`, {type: "application/pdf"});
      // If the choice changed while it was being made, that PDF is thrown away
      if(was === JSON.stringify([SEL, drawn, app.lang()])) pdf = {file, url: URL.createObjectURL(file)};
    } catch(e) { app.toast(t("pdfErr")); }
    busyPdf = false; if(view === "labelprint") picked();
  }
  // Only the labels on screen are drawn, so a long list stays light on a phone
  function watch(box){
    if(eye) eye.disconnect();
    if(fontOk === null) return;
    eye = new IntersectionObserver(es => es.forEach(e => { const L = LAB[e.target.closest(".lbcard").dataset.i]; if(e.isIntersecting && L) show1(e.target, L); else e.target.width = e.target.height = 1; }), {rootMargin: "500px"});
    box.querySelectorAll("canvas").forEach(cv => eye.observe(cv));
  }
  function show1(cv, L){
    const go = () => paint(cv, lay(L), isBig(L) ? 700 / Math.max(L.mmW, L.mmH) : 8), p = needPic(lastId(L), L);
    go(); if(p) p.then(() => { if(cv.isConnected && PICS.has(L.pv)) go(); });
  }
  const open = v => { drawn = ""; if(v === "labels") openList(); else if(v === "labelprint") openPrint(); else openEdit(); };

  return {
    show(v){ view = v; lastLang = app.lang(); start(); open(v); },
    // Called when the products or the language change; what is being typed is never redrawn
    refresh(v){
      view = v; if(v !== "labels" && v !== "labeledit" && v !== "labelprint") return;
      if(lastLang !== app.lang()){ lastLang = app.lang(); open(v); }
      else if(v === "labels") drawList(); else if(v === "labelprint") drawPick(); else if(D) link();
    },
    busy: dirty,
    stop(){ if(unsub) unsub(); unsub = null; if(unsubT) unsubT(); unsubT = null; TP = null; clearTimeout(tTimer); LAB = {}; got = false; D = null; id = null; SEL = {}; dropPdf(); elL.innerHTML = elE.innerHTML = elP.innerHTML = ""; },
    ready
  };
}
