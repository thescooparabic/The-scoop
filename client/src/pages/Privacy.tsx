export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">سياسة الخصوصية</h1>
          <p className="text-lg text-gray-300">
            آخر تحديث: 29 ديسمبر 2025
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              1. مقدمة
            </h2>
            <p className="text-gray-700 leading-relaxed">
              نحن في The Scoop - الزبدة نقدر خصوصيتك. هذه السياسة توضح كيفية جمعنا واستخدامنا ومشاركتنا لمعلوماتك الشخصية.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              2. المعلومات التي نجمعها
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              قد نجمع المعلومات التالية:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>معلومات التسجيل (الاسم، البريد الإلكتروني)</li>
              <li>بيانات الاستخدام والنشاط على الموقع</li>
              <li>معلومات الجهاز والمتصفح</li>
              <li>عنوان IP</li>
              <li>ملفات تعريف الارتباط (Cookies)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              3. كيفية استخدامنا للمعلومات
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              نستخدم المعلومات التي نجمعها للأغراض التالية:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>تحسين تجربة المستخدم</li>
              <li>تحليل أداء الموقع</li>
              <li>إرسال التحديثات والأخبار</li>
              <li>الامتثال للقوانين واللوائح</li>
              <li>عرض الإعلانات ذات الصلة</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              4. مشاركة المعلومات
            </h2>
            <p className="text-gray-700 leading-relaxed">
              لا نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mt-3">
              <li>عندما يكون ذلك مطلوباً بموجب القانون</li>
              <li>مع شركائنا في الخدمات (Google Analytics، إلخ)</li>
              <li>بموافقتك الصريحة</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              5. أمان البيانات
            </h2>
            <p className="text-gray-700 leading-relaxed">
              نتخذ إجراءات أمنية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو التعديل أو الحذف أو الكشف.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              6. حقوقك
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>الوصول إلى بياناتك الشخصية</li>
              <li>تصحيح البيانات غير الدقيقة</li>
              <li>حذف بياناتك</li>
              <li>الاعتراض على معالجة بياناتك</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              7. الاتصال بنا
            </h2>
            <p className="text-gray-700 leading-relaxed">
              إذا كان لديك أي أسئلة حول هذه السياسة، يرجى التواصل معنا على:
              <br />
              <a href="mailto:privacy@thescoop.com" className="text-burgundy hover:underline">
                privacy@thescoop.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
