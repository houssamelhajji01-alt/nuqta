// Static pages: About, Editorial standards, Privacy, Contact. {EMAIL} is replaced at build time.
export const pages = [
  {
    slug: 'about',
    en: {
      title: 'About Nuqta',
      body: `<p class="lede">Nuqta (نقطة) means “the point” in Arabic. Our job is to get to the point of the stories everyone is talking about.</p>
<p>When something trends, most of the internet tells you <em>what</em> happened, again and again. We explain <strong>why it matters</strong>, <strong>how it works</strong> and <strong>what it means for you</strong>, in plain English and Arabic.</p>
<h2>What we cover</h2>
<ul><li><strong>Tech &amp; AI:</strong> the products, models and policies changing daily life.</li><li><strong>World:</strong> the geography, economics and history behind the headlines.</li><li><strong>Science:</strong> discoveries explained without the jargon.</li></ul>
<h2>How we work</h2>
<p>Every explainer lists its sources. We verify before we publish, we update pages as stories develop, and we correct mistakes openly. Read our <a href="../standards/">editorial standards</a>.</p>`,
    },
    ar: {
      title: 'عن نقطة',
      body: `<p class="lede">«نقطة» تعني الوصول إلى صلب الموضوع. مهمتنا أن نصل إلى صلب القصص التي يتحدث عنها الجميع.</p>
<p>حين يتصدر خبر ما، يخبرك معظم الإنترنت <em>بما</em> حدث مرارًا وتكرارًا. أما نحن فنشرح <strong>لماذا يهم</strong>، و<strong>كيف يعمل</strong>، و<strong>ماذا يعني لك</strong>، بلغة عربية وإنجليزية واضحة.</p>
<h2>ماذا نغطي</h2>
<ul><li><strong>التقنية والذكاء الاصطناعي:</strong> المنتجات والنماذج والسياسات التي تغيّر الحياة اليومية.</li><li><strong>العالم:</strong> الجغرافيا والاقتصاد والتاريخ وراء العناوين.</li><li><strong>العلوم:</strong> الاكتشافات مشروحة بلا تعقيد.</li></ul>
<h2>كيف نعمل</h2>
<p>كل شرح يذكر مصادره. نتحقق قبل النشر، ونحدّث الصفحات مع تطور القصص، ونصحح أخطاءنا علنًا. اقرأ <a href="../standards/">معايير التحرير</a>.</p>`,
    },
  },
  {
    slug: 'standards',
    en: {
      title: 'Editorial standards',
      body: `<p class="lede">Trust is the only thing an explainer site really has. These are the rules we hold ourselves to.</p>
<h2>1. Verify before we publish</h2><p>We do not publish claims we cannot trace to a reliable source. Where sources disagree, we say so, and we report the figures that several reliable sources agree on.</p>
<h2>2. Show our sources</h2><p>Every explainer ends with a list of the sources we used, linked so you can check them yourself.</p>
<h2>3. Fair on politics</h2><p>We explain positions; we do not campaign. On conflicts and elections we stick to verifiable facts and describe each side’s stated position in its own terms.</p>
<h2>4. No gossip, no sensationalism</h2><p>We do not publish rumours about private lives, mock people, or use fear and outrage to win clicks. Headlines must match what the article actually says.</p>
<h2>5. Respectful content</h2><p>We keep our text and images respectful and family-friendly, and we do not promote gambling, alcohol or similar products.</p>
<h2>6. Corrections</h2><p>When we get something wrong, we fix it and note the change on the page. Report an error through our <a href="../contact/">contact page</a>.</p>
<h2>7. Use of AI tools</h2><p>We may use AI tools to help research and draft. A human editor checks every fact, every source and every sentence before publication, and takes responsibility for what we publish.</p>`,
    },
    ar: {
      title: 'معايير التحرير',
      body: `<p class="lede">الثقة هي كل ما يملكه موقع شروحات حقًا. هذه هي القواعد التي نلزم أنفسنا بها.</p>
<h2>1. التحقق قبل النشر</h2><p>لا ننشر ادعاءات لا يمكن إرجاعها إلى مصدر موثوق. وحين تختلف المصادر نقول ذلك، ونذكر الأرقام التي تتفق عليها عدة مصادر موثوقة. قال تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾.</p>
<h2>2. إظهار المصادر</h2><p>ينتهي كل شرح بقائمة المصادر التي استعملناها، مع روابطها لتتحقق بنفسك.</p>
<h2>3. الإنصاف في السياسة</h2><p>نشرح المواقف ولا نقوم بحملات. في النزاعات والانتخابات نلتزم بالحقائق القابلة للتحقق، ونعرض موقف كل طرف كما يصرّح به.</p>
<h2>4. لا نميمة ولا إثارة</h2><p>لا ننشر الشائعات عن الحياة الخاصة، ولا نسخر من الناس، ولا نستعمل الخوف والغضب لجلب النقرات. والعنوان يجب أن يطابق ما يقوله المقال فعلًا.</p>
<h2>5. محتوى محترم</h2><p>نحافظ على نصوص وصور محترمة ومناسبة للعائلة، ولا نروّج للقمار أو الكحول أو ما شابههما.</p>
<h2>6. التصحيحات</h2><p>حين نخطئ نصحح الخطأ ونشير إلى التعديل في الصفحة. أبلغنا عن أي خطأ عبر <a href="../contact/">صفحة الاتصال</a>.</p>
<h2>7. استعمال أدوات الذكاء الاصطناعي</h2><p>قد نستعين بأدوات الذكاء الاصطناعي في البحث والصياغة، لكن محررًا بشريًا يراجع كل معلومة وكل مصدر وكل جملة قبل النشر، ويتحمل مسؤولية ما ننشره.</p>`,
    },
  },
  {
    slug: 'privacy',
    en: {
      title: 'Privacy policy',
      body: `<p class="lede">Last updated: December 9, 2026.</p>
<h2>What we collect</h2><p>Nuqta has no accounts and no sign-up forms. We do not ask for your name or email to read the site. Our pages remember one setting in your browser, your light or dark theme choice, and that setting never leaves your device.</p>
<h2>Advertising and cookies</h2><p>We use, or may use, <strong>Google AdSense</strong> to show ads. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet.</p>
<p>You can opt out of personalised advertising by visiting <a href="https://adssettings.google.com" rel="nofollow">Google Ads Settings</a>, or opt out of some third-party vendors’ cookies at <a href="https://www.aboutads.info/choices/" rel="nofollow">aboutads.info</a>. Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">how Google uses information from sites that use its services</a>.</p>
<p>Where the law requires it (for example in the European Economic Area, the UK and Switzerland), we ask for your consent before personalised ads are shown, using a consent message certified by Google.</p>
<h2>Analytics</h2><p>We may use privacy-friendly analytics to count visits and see which pages are read. This data is aggregated and is not used to identify you.</p>
<h2>Hosting</h2><p>The site is hosted on GitHub Pages, which may log technical data such as IP addresses for security. See GitHub’s privacy statement.</p>
<h2>Children</h2><p>Nuqta is a general-audience site and does not knowingly collect personal information from children.</p>
<h2>Contact</h2><p>Questions about this policy: see our <a href="../contact/">contact page</a>.</p>`,
    },
    ar: {
      title: 'سياسة الخصوصية',
      body: `<p class="lede">آخر تحديث: 9 ديسمبر 2026.</p>
<h2>ما الذي نجمعه</h2><p>لا توجد في نقطة حسابات ولا استمارات تسجيل، ولا نطلب اسمك أو بريدك لقراءة الموقع. تتذكر صفحاتنا إعدادًا واحدًا في متصفحك، هو اختيارك للوضع الفاتح أو الداكن، ولا يغادر هذا الإعداد جهازك.</p>
<h2>الإعلانات وملفات تعريف الارتباط</h2><p>نستعمل، أو قد نستعمل، <strong>Google AdSense</strong> لعرض الإعلانات. يستخدم مورّدون خارجيون، ومنهم جوجل، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع ولمواقع أخرى. ويتيح استخدام جوجل لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات لك بناءً على زياراتك لهذا الموقع و/أو مواقع أخرى على الإنترنت.</p>
<p>يمكنك إيقاف الإعلانات المخصصة عبر <a href="https://adssettings.google.com" rel="nofollow">إعدادات إعلانات جوجل</a>، أو إيقاف ملفات بعض المورّدين عبر <a href="https://www.aboutads.info/choices/" rel="nofollow">aboutads.info</a>. واعرف المزيد عن <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">كيفية استخدام جوجل للمعلومات من المواقع التي تستعمل خدماتها</a>.</p>
<p>حيث يشترط القانون ذلك (مثل المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا) نطلب موافقتك قبل عرض الإعلانات المخصصة، عبر رسالة موافقة معتمدة من جوجل.</p>
<h2>الإحصاءات</h2><p>قد نستعمل أدوات إحصاء تحترم الخصوصية لعدّ الزيارات ومعرفة الصفحات المقروءة. هذه البيانات مجمّعة ولا تُستعمل للتعرف عليك.</p>
<h2>الاستضافة</h2><p>الموقع مستضاف على GitHub Pages التي قد تسجل بيانات تقنية مثل عناوين IP لأغراض أمنية. راجع بيان الخصوصية لدى GitHub.</p>
<h2>الأطفال</h2><p>نقطة موقع موجّه للعموم ولا يجمع عن قصد معلومات شخصية من الأطفال.</p>
<h2>الاتصال</h2><p>لأي سؤال عن هذه السياسة: راجع <a href="../contact/">صفحة الاتصال</a>.</p>`,
    },
  },
  {
    slug: 'contact',
    en: {
      title: 'Contact',
      body: `<p class="lede">Tips, corrections and questions are welcome.</p>
<p>{EMAIL_BLOCK_EN}</p>
<p>To report a mistake, include the page address and what you think is wrong. We read every correction request.</p>`,
    },
    ar: {
      title: 'اتصل بنا',
      body: `<p class="lede">نرحب بالمعلومات والتصحيحات والأسئلة.</p>
<p>{EMAIL_BLOCK_AR}</p>
<p>للإبلاغ عن خطأ، أرفق رابط الصفحة وما تراه خاطئًا. نقرأ كل طلب تصحيح.</p>`,
    },
  },
];
