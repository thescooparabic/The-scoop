export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">شروط الاستخدام</h1>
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
              1. قبول الشروط
            </h2>
            <p className="text-gray-700 leading-relaxed">
              باستخدامك لموقع The Scoop - الزبدة، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الموقع.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              2. الاستخدام المسموح به
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              يمكنك استخدام الموقع فقط للأغراض القانونية والمشروعة. يُحظر عليك:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>نشر محتوى مسيء أو غير قانوني</li>
              <li>محاولة الوصول غير المصرح به للموقع</li>
              <li>استخدام برامج أو أدوات لإلحاق الضرر بالموقع</li>
              <li>نسخ أو توزيع محتوى الموقع بدون إذن</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              3. المحتوى والملكية الفكرية
            </h2>
            <p className="text-gray-700 leading-relaxed">
              جميع المحتوى على الموقع (النصوص، الصور، الفيديوهات، إلخ) محمي بموجب قوانين الملكية الفكرية. لا يُسمح بنسخ أو توزيع أو استخدام هذا المحتوى بدون إذن كتابي منا.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              4. المسؤولية
            </h2>
            <p className="text-gray-700 leading-relaxed">
              نحاول تقديم معلومات دقيقة وموثوقة، لكننا لا نضمن دقة أو اكتمال أو توفر المحتوى. استخدام الموقع على مسؤوليتك الخاصة.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              5. الروابط الخارجية
            </h2>
            <p className="text-gray-700 leading-relaxed">
              قد يحتوي الموقع على روابط لمواقع خارجية. لا نتحمل مسؤولية محتوى هذه المواقع أو سياساتها.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              6. التعديلات على الشروط
            </h2>
            <p className="text-gray-700 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر التعديلات على هذه الصفحة، والاستمرار في استخدام الموقع يعني قبولك للشروط المعدلة.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              7. الإنهاء
            </h2>
            <p className="text-gray-700 leading-relaxed">
              نحتفظ بالحق في إنهاء أو تعليق وصولك إلى الموقع في أي وقت، بدون إشعار مسبق، إذا انتهكت هذه الشروط.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              8. القانون الحاكم
            </h2>
            <p className="text-gray-700 leading-relaxed">
              تخضع هذه الشروط للقوانين المعمول بها في المملكة العربية السعودية.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B3A3A" }}>
              9. الاتصال بنا
            </h2>
            <p className="text-gray-700 leading-relaxed">
              إذا كان لديك أي أسئلة حول هذه الشروط، يرجى التواصل معنا على:
              <br />
              <a href="mailto:legal@thescoop.com" className="text-burgundy hover:underline">
                legal@thescoop.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
