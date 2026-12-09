export const sections = ['home','courses','practice','news','about','research','contact'];
export const routes = {
  fr:{home:'/fr',courses:'/fr/cours',practice:'/fr/exercices-examens',news:'/fr/actualites',about:'/fr/a-propos',research:'/fr/publications',contact:'/fr/contact'},
  ar:{home:'/ar',courses:'/ar/cours',practice:'/ar/exercices-examens',news:'/ar/actualites',about:'/ar/a-propos',research:'/ar/publications',contact:'/ar/contact'}
};
export const content = {
 fr:{
  title:'Portfolio universitaire de droit',nav:'Navigation du portfolio',skip:'Aller au contenu',
  labels:{home:'Accueil',courses:'Cours',practice:'TD et examens',news:'Actualités',about:'À propos',research:'Publications',contact:'Contact'},
  homePage:{professor:'Présentation du professeur',profile:'Ce portfolio présente le parcours du professeur et les ressources qui accompagnent son enseignement du droit.',profileStatus:'Biographie et affiliation à confirmer',purposeTitle:'À quoi sert ce site ?',law:'Comprendre le droit',definition:'Le droit est l’ensemble des règles qui organisent la vie en société. Il définit les droits et les obligations et aide à résoudre les différends.',purpose:'Ce site réunit les supports de cours, les travaux dirigés, les sujets d’examen et leurs corrigés. Il propose une interface en français et en arabe.'},
  role:'Enseignant universitaire en droit',
  empty:'Aucun document publié pour le moment.',
  pages:{
   courses:{title:'Cours et supports',intro:'Retrouvez les cours par niveau, semestre et matière. Les chapitres et documents apparaîtront ici après publication.',groups:['Cours magistraux','Chapitres et leçons','Notes de cours','Supports complémentaires']},
   practice:{title:'Travaux dirigés et examens',intro:'Entraînez-vous aux méthodes du droit. Un sujet et son corrigé peuvent être publiés séparément.',groups:['Travaux dirigés (TD)','Cas pratiques','Dissertations juridiques','Commentaires d’arrêt','Sujets d’examen','Corrigés']},
   news:{title:'Annonces pédagogiques',intro:'Consultez les informations sur les cours, les travaux dirigés et les examens.',empty:'Aucune annonce active pour le moment.'},
   about:{title:'À propos du professeur',intro:'Le profil académique sera complété avec les informations validées par le professeur.',groups:['Biographie','Établissement et fonctions','Diplômes et qualifications','Expérience d’enseignement','Axes de recherche'],profile:true},
   research:{title:'Publications scientifiques',intro:'Les articles, ouvrages et communications du professeur apparaîtront ici après validation.',groups:['Articles','Ouvrages et contributions','Communications']},
   contact:{title:'Contact professionnel',intro:'Les coordonnées officielles et les horaires de permanence restent à confirmer.',groups:['Adresse électronique professionnelle','Établissement','Permanences'],profile:true}
  }
 },
 ar:{
  title:'الملف الأكاديمي لتدريس القانون',nav:'التنقّل في الملف الأكاديمي',skip:'انتقل إلى المحتوى',
  labels:{home:'الرئيسية',courses:'الدروس',practice:'التمارين والامتحانات',news:'الإعلانات',about:'عن الأستاذ',research:'المنشورات',contact:'التواصل'},
  homePage:{professor:'نبذة عن الأستاذ',profile:'يعرّف هذا الملف بمسار الأستاذ، ويجمع الموارد التي ترافق تدريسه الجامعي للقانون.',profileStatus:'النبذة والمؤسسة في انتظار الاعتماد',purposeTitle:'ما الغرض من هذا الموقع؟',law:'مدخل إلى القانون',definition:'القانون مجموعة من القواعد التي تنظّم الحياة في المجتمع. وهو يحدّد الحقوق والواجبات ويساعد على تسوية النزاعات.',purpose:'يجمع الموقع وثائق الدروس والأعمال الموجّهة ومواضيع الامتحانات وتصحيحاتها، بواجهة متاحة بالعربية والفرنسية.'},
  role:'أستاذ جامعي في القانون',
  empty:'لم تُنشر وثائق بعد.',
  pages:{
   courses:{title:'الدروس والوثائق',intro:'تصفّح الدروس حسب المستوى والفصل الدراسي والمادة. ستظهر الفصول والوثائق هنا بعد نشرها.',groups:['المحاضرات','الفصول والدروس','ملخصات الدروس','وثائق تكميلية']},
   practice:{title:'الأعمال الموجّهة والامتحانات',intro:'تدرّب على المنهجية القانونية. يمكن نشر الموضوع وتصحيحه كلٌّ على حدة.',groups:['الأعمال الموجّهة','الحالات التطبيقية','المقالات القانونية','التعليق على الأحكام','مواضيع الامتحانات','التصحيحات']},
   news:{title:'الإعلانات الدراسية',intro:'اطّلع على مستجدات الدروس والأعمال الموجّهة والامتحانات.',empty:'لا توجد إعلانات سارية حاليًا.'},
   about:{title:'نبذة عن الأستاذ',intro:'سيُستكمل الملف الأكاديمي بالمعلومات التي يعتمدها الأستاذ.',groups:['النبذة المهنية','المؤسسة والمهام','الشهادات والمؤهلات','الخبرة التدريسية','محاور البحث'],profile:true},
   research:{title:'المنشورات العلمية',intro:'ستظهر مقالات الأستاذ ومؤلفاته ومداخلاته العلمية هنا بعد اعتمادها.',groups:['المقالات','المؤلفات والمساهمات','المداخلات العلمية']},
   contact:{title:'التواصل المهني',intro:'لم تُعتمد بيانات التواصل الرسمية ومواعيد الاستقبال بعد.',groups:['البريد الإلكتروني المهني','المؤسسة','مواعيد الاستقبال'],profile:true}
  }
 }
};

export const details={
 fr:{
  languages:'Langue du site',breadcrumb:'Fil d’Ariane',practiceBlock:'S’entraîner',examBlock:'Préparer les examens',newsBlock:'À la une',
  profileHeads:{about:'Parcours universitaire',contact:'Coordonnées et accueil'},
  contentsHeads:{courses:'Types de supports',research:'Types de publications'},
  emptyDetail:{courses:'Les nouveaux supports seront classés par matière, niveau et semestre.',practice:'Un corrigé pourra être ajouté après la publication du sujet.',news:'Les changements de cours, de TD ou d’examen seront annoncés ici.',research:'Seules les références validées par le professeur seront affichées.'},
  descriptions:{
   courses:['Suivre le plan de la matière et ses notions essentielles.','Reprendre le contenu dans l’ordre des séances.','Retrouver les définitions et points clés à réviser.','Approfondir une notion avec des lectures ou documents.'],
   practice:['Préparer et reprendre les séances de TD.','Identifier la règle applicable et l’appliquer aux faits.','Construire une problématique et un raisonnement structuré.','Lire une décision et en expliquer la portée.','S’entraîner à partir des sujets disponibles.','Comparer sa méthode avec celle du corrigé publié.'],
   research:['Articles de revue et autres travaux de recherche.','Ouvrages, chapitres et contributions collectives.','Interventions à des colloques et journées d’étude.'],
   about:['Présentation professionnelle à venir.','Établissement et fonctions à confirmer.','Informations à renseigner après validation.','Enseignements et responsabilités à renseigner.','Domaines de recherche à confirmer.'],
   contact:['Adresse officielle à confirmer.','Coordonnées institutionnelles à confirmer.','Modalités et horaires à confirmer.']
  }
 },
 ar:{
  languages:'لغة الموقع',breadcrumb:'مسار التنقّل',practiceBlock:'التدرّب على المنهجية',examBlock:'الاستعداد للامتحانات',newsBlock:'آخر المستجدات',
  profileHeads:{about:'المسار الجامعي',contact:'بيانات الاتصال والاستقبال'},
  contentsHeads:{courses:'أنواع الوثائق',research:'أنواع المنشورات'},
  emptyDetail:{courses:'ستُنظّم الوثائق الجديدة حسب المادة والمستوى والفصل الدراسي.',practice:'يمكن إضافة التصحيح بعد نشر الموضوع.',news:'يُعلن هنا عن التغييرات المتعلقة بالدروس والأعمال الموجّهة والامتحانات.',research:'لن تظهر هنا إلا المراجع التي يعتمدها الأستاذ.'},
  descriptions:{
   courses:['تتبّع خطة المادة ومفاهيمها الأساسية.','مراجعة المحتوى بحسب ترتيب الحصص.','الرجوع إلى التعاريف والنقاط الأساسية للمراجعة.','التعمّق في المفاهيم من خلال قراءات ووثائق إضافية.'],
   practice:['التحضير لحصص الأعمال الموجّهة ومراجعتها.','تحديد القاعدة القانونية وتطبيقها على الوقائع.','صياغة إشكالية وبناء استدلال منظّم.','قراءة الحكم وشرح دلالته وآثاره.','التدرّب على مواضيع الامتحانات المتاحة.','مقارنة طريقة الإجابة بالتصحيح المنشور.'],
   research:['مقالات علمية وأعمال بحثية أخرى.','كتب وفصول ومساهمات في مؤلفات جماعية.','مداخلات في ندوات وأيام دراسية.'],
   about:['ستُضاف النبذة المهنية لاحقًا.','المؤسسة والمهام في انتظار التأكيد.','تُضاف المعلومات بعد اعتمادها.','التدريس والمسؤوليات في انتظار التوثيق.','محاور البحث في انتظار التأكيد.'],
   contact:['البريد الرسمي في انتظار التأكيد.','بيانات المؤسسة في انتظار التأكيد.','طريقة الاستقبال ومواعيده في انتظار التأكيد.']
  }
 }
};
