import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      nav: { home: "Accueil", explore: "Explorer", new: "Nouveautés", categories: "Catégories", blog: "Blog", about: "À propos", submit: "Proposer un site", signIn: "Se connecter", signUp: "Créer un compte", favorites: "Favoris", submissions: "Mes propositions", language: "العربية", signOut: "Se déconnecter", menu: "Menu" },
      search: { question: "Que cherchez-vous ?", placeholder: "Un site, un service…", category: "Catégorie", allCategories: "Toutes les catégories", wilaya: "Wilaya", allWilayas: "Toutes les wilayas", wilayaPlaceholder: "Rechercher une wilaya", button: "Rechercher", suggestions: "Suggestions", noSuggestions: "Aucune suggestion", condensed: "Rechercher un site algérien" },
      categories: { all: "Tout voir", news: "Actualités", services: "Services", ecommerce: "E-commerce", education: "Éducation", health: "Santé", culture: "Culture", tech: "Tech", tourism: "Tourisme" },
      home: { titleA: "Découvrez le meilleur du web", titleAccent: "algérien", subtitle: "Les sites et services qui font vivre l’Algérie numérique, réunis dans une expérience simple et fiable.", featured: "Sites à la une", featuredSub: "Une sélection de plateformes algériennes à découvrir.", categories: "Parcourir par catégorie", categoriesSub: "Trouvez exactement ce que vous cherchez.", popular: "Sites populaires", regions: "Explorer par région", regionsSub: "Le web algérien, de Alger à Tamanrasset.", viewAll: "Tout afficher" },
      explore: { title: "Explorer le web algérien", subtitle: "Filtrez, comparez et découvrez des plateformes vérifiées.", mostVisited: "Les plus visités", week: "Cette semaine", allTime: "Depuis toujours", results: "Résultats", filters: "Filtres", clear: "Effacer les filtres", sort: "Trier par", relevance: "Pertinence", newest: "Plus récents", rating: "Mieux notés", views: "Plus visités", language: "Langue", verified: "Sites vérifiés uniquement", minRating: "Note minimale", empty: "Aucun site ne correspond à votre recherche.", emptySub: "Essayez d’autres filtres ou proposez un site qui mérite sa place ici.", previous: "Précédent", next: "Suivant" },
      card: { new: "Nouveau", reviews: "avis", visit: "Visiter", save: "Ajouter aux favoris", saved: "Retirer des favoris", verified: "Vérifié", noImage: "Aperçu non disponible" },
      community: { title: "Vous avez un site web ?", body: "Partagez-le avec la communauté et contribuez à cartographier le web algérien.", counter: "sites algériens déjà référencés", action: "Proposer mon site" },
      newest: { title: "Les dernières pépites du web algérien", subtitle: "Les derniers sites approuvés par notre équipe.", week: "Cette semaine", month: "Ce mois-ci", earlier: "Plus tôt", loadMore: "Afficher plus", end: "Vous avez vu toutes les nouveautés." },
      detail: { share: "Partager", save: "Sauvegarder", saved: "Sauvegardé", about: "À propos de ce site", features: "Points forts", details: "Informations", category: "Catégorie", wilaya: "Wilaya", languages: "Langues", launched: "Mis en ligne", reviews: "Notes et avis", noReviews: "Aucun avis pour le moment. Soyez le premier.", writeReview: "Écrire un avis", similar: "Vous aimerez aussi", claim: "Ce site vous appartient ?", claimAction: "Revendiquer ce site", report: "Signaler une information", visit: "Visiter le site", views: "visites" },
      submit: { title: "Proposez un site algérien", subtitle: "Chaque proposition est vérifiée par notre équipe avant publication.", url: "Adresse du site", name: "Nom du site", descriptionFr: "Description en français", descriptionAr: "Description en arabe", category: "Catégorie", wilaya: "Wilaya", languages: "Langues du site", logo: "Logo", screenshots: "Captures d’écran (3 maximum)", submitter: "Votre nom", email: "Votre e-mail", action: "Envoyer pour vérification", sending: "Envoi en cours…", success: "Merci pour votre contribution !", successBody: "Votre proposition a bien été envoyée. Notre équipe la vérifiera avant toute publication.", another: "Proposer un autre site", required: "Ce champ est requis.", invalidUrl: "Saisissez une adresse web valide.", duplicate: "Ce site est déjà référencé ou en cours de vérification." },
      auth: { welcome: "Bienvenue sur ALGERIO", body: "Connectez-vous pour enregistrer vos favoris et partager vos avis.", email: "Adresse e-mail", password: "Mot de passe", signIn: "Se connexion", signInAction: "Se connecter", signUp: "Créer un compte", signUpAction: "Créer mon compte", checkEmail: "Vérifiez votre boîte mail", checkEmailBody: "Cliquez sur le lien de confirmation pour activer votre compte.", error: "Impossible de continuer. Vérifiez vos informations.", forgot: "Mot de passe oublié ?" },
      favorites: { title: "Vos sites favoris", subtitle: "Retrouvez les plateformes que vous avez sauvegardées.", empty: "Aucun favori pour le moment", emptySub: "Touchez le cœur d’un site pour le retrouver ici." },
      footer: { tagline: "Le meilleur du web algérien, au même endroit.", useful: "Liens utiles", legal: "Légal", newsletter: "Restez inspiré", newsletterBody: "Les nouveautés du web algérien, une fois par mois.", email: "Votre adresse e-mail", subscribe: "S’abonner", terms: "Conditions d’utilisation", privacy: "Confidentialité", contact: "Contact", rights: "Tous droits réservés." },
      common: { loading: "Chargement…", error: "Contenu momentanément indisponible.", close: "Fermer", seeMore: "Voir plus", sites: "sites", site: "site", all: "Tous", optional: "facultatif", yes: "Oui", no: "Non" }
    }
  },
  ar: {
    translation: {
      nav: { home: "الرئيسية", explore: "استكشف", new: "جديد", categories: "التصنيفات", blog: "المدونة", about: "من نحن", submit: "اقترح موقعاً", signIn: "تسجيل الدخول", signUp: "إنشاء حساب", favorites: "المفضلة", submissions: "اقتراحاتي", language: "Français", signOut: "تسجيل الخروج", menu: "القائمة" },
      search: { question: "عمّ تبحث؟", placeholder: "موقع، خدمة…", category: "التصنيف", allCategories: "كل التصنيفات", wilaya: "الولاية", allWilayas: "كل الولايات", wilayaPlaceholder: "ابحث عن ولاية", button: "بحث", suggestions: "اقتراحات", noSuggestions: "لا توجد اقتراحات", condensed: "ابحث عن موقع جزائري" },
      categories: { all: "عرض الكل", news: "الأخبار", services: "الخدمات", ecommerce: "التجارة الإلكترونية", education: "التعليم", health: "الصحة", culture: "الثقافة", tech: "التكنولوجيا", tourism: "السياحة" },
      home: { titleA: "اكتشف أفضل ما في الويب", titleAccent: "الجزائري", subtitle: "المواقع والخدمات التي تصنع الجزائر الرقمية، في تجربة واحدة بسيطة وموثوقة.", featured: "مواقع مختارة", featuredSub: "مجموعة من المنصات الجزائرية تستحق الاكتشاف.", categories: "تصفح حسب التصنيف", categoriesSub: "اعثر بسهولة على ما تبحث عنه.", popular: "المواقع الأكثر رواجاً", regions: "استكشف حسب المنطقة", regionsSub: "الويب الجزائري من العاصمة إلى تمنراست.", viewAll: "عرض الكل" },
      explore: { title: "استكشف الويب الجزائري", subtitle: "صفِّ النتائج واكتشف منصات موثوقة.", mostVisited: "الأكثر زيارة", week: "هذا الأسبوع", allTime: "كل الأوقات", results: "النتائج", filters: "عوامل التصفية", clear: "مسح عوامل التصفية", sort: "ترتيب حسب", relevance: "الأكثر صلة", newest: "الأحدث", rating: "الأعلى تقييماً", views: "الأكثر زيارة", language: "اللغة", verified: "المواقع الموثقة فقط", minRating: "أقل تقييم", empty: "لا توجد مواقع مطابقة لبحثك.", emptySub: "جرّب عوامل أخرى أو اقترح موقعاً يستحق مكاناً هنا.", previous: "السابق", next: "التالي" },
      card: { new: "جديد", reviews: "رأي", visit: "زيارة", save: "إضافة إلى المفضلة", saved: "إزالة من المفضلة", verified: "موثّق", noImage: "لا تتوفر معاينة" },
      community: { title: "هل لديك موقع إلكتروني؟", body: "شاركه مع المجتمع وساهم في رسم خريطة الويب الجزائري.", counter: "موقعاً جزائرياً مسجلاً", action: "اقترح موقعي" },
      newest: { title: "أحدث جواهر الويب الجزائري", subtitle: "آخر المواقع التي اعتمدها فريقنا.", week: "هذا الأسبوع", month: "هذا الشهر", earlier: "سابقاً", loadMore: "عرض المزيد", end: "لقد شاهدت كل المواقع الجديدة." },
      detail: { share: "مشاركة", save: "حفظ", saved: "محفوظ", about: "عن هذا الموقع", features: "نقاط القوة", details: "معلومات", category: "التصنيف", wilaya: "الولاية", languages: "اللغات", launched: "تاريخ الإطلاق", reviews: "التقييمات والآراء", noReviews: "لا توجد آراء بعد. كن أول من يشارك رأيه.", writeReview: "اكتب رأيك", similar: "قد يعجبك أيضاً", claim: "هل هذا موقعك؟", claimAction: "المطالبة بالموقع", report: "الإبلاغ عن معلومة", visit: "زيارة الموقع", views: "زيارة" },
      submit: { title: "اقترح موقعاً جزائرياً", subtitle: "يراجع فريقنا كل اقتراح قبل نشره.", url: "عنوان الموقع", name: "اسم الموقع", descriptionFr: "الوصف بالفرنسية", descriptionAr: "الوصف بالعربية", category: "التصنيف", wilaya: "الولاية", languages: "لغات الموقع", logo: "الشعار", screenshots: "لقطات الشاشة (3 كحد أقصى)", submitter: "اسمك", email: "بريدك الإلكتروني", action: "إرسال للمراجعة", sending: "جارٍ الإرسال…", success: "شكراً لمساهمتك!", successBody: "تم إرسال اقتراحك بنجاح. سيراجعه فريقنا قبل النشر.", another: "اقتراح موقع آخر", required: "هذا الحقل مطلوب.", invalidUrl: "أدخل عنوان ويب صالحاً.", duplicate: "هذا الموقع مسجل أو قيد المراجعة." },
      auth: { welcome: "مرحباً بك في ALGERIO", body: "سجّل الدخول لحفظ مفضلاتك ومشاركة آرائك.", email: "البريد الإلكتروني", password: "كلمة المرور", signIn: "تسجيل الدخول", signInAction: "تسجيل الدخول", signUp: "إنشاء حساب", signUpAction: "إنشاء حسابي", checkEmail: "تحقق من بريدك الإلكتروني", checkEmailBody: "اضغط على رابط التأكيد لتفعيل حسابك.", error: "تعذر المتابعة. تحقق من معلوماتك.", forgot: "نسيت كلمة المرور؟" },
      favorites: { title: "مواقعك المفضلة", subtitle: "ارجع إلى المنصات التي حفظتها.", empty: "لا توجد مفضلات بعد", emptySub: "اضغط على قلب أي موقع لتجده هنا." },
      footer: { tagline: "أفضل ما في الويب الجزائري في مكان واحد.", useful: "روابط مفيدة", legal: "قانوني", newsletter: "ابقَ على اطلاع", newsletterBody: "جديد الويب الجزائري، مرة كل شهر.", email: "بريدك الإلكتروني", subscribe: "اشترك", terms: "شروط الاستخدام", privacy: "الخصوصية", contact: "اتصل بنا", rights: "جميع الحقوق محفوظة." },
      common: { loading: "جارٍ التحميل…", error: "المحتوى غير متاح مؤقتاً.", close: "إغلاق", seeMore: "عرض المزيد", sites: "مواقع", site: "موقع", all: "الكل", optional: "اختياري", yes: "نعم", no: "لا" }
    }
  }
} as const;

void i18n.use(initReactI18next).init({
  resources,
  lng: "fr",
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
  returnEmptyString: false,
});

export function setLocale(locale: "fr" | "ar") {
  void i18n.changeLanguage(locale);
  if (typeof window !== "undefined") localStorage.setItem("algerio-locale", locale);
}

export default i18n;
