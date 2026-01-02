export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">من نحن</h1>
          <p className="text-lg text-gray-300">
            اكتشف قصة The Scoop - الزبدة
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
            عن موقعنا
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            The Scoop - الزبدة هو موقع متخصص في أخبار المشاهير والفضائح الساخنة من حول العالم. نحن نقدم لك أحدث الأخبار والتطورات في عالم الترفيه والموضة والرياضة بشكل حصري وعاجل.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            فريقنا المتخصص يعمل بجد لجلب لك أفضل المحتوى الترفيهي والمثير، مع الحرص على الدقة والموثوقية في كل مقالة.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
            رسالتنا
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            نسعى لتقديم أخبار المشاهير بطريقة احترافية وممتعة، مع الحفاظ على أعلى معايير الصحافة والأخلاقيات. نؤمن بأن الترفيه والمعلومات يجب أن يسيران معاً.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
            قيمنا
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-burgundy font-bold text-xl">✓</span>
              <div>
                <h3 className="font-bold text-lg mb-1">الدقة والموثوقية</h3>
                <p className="text-gray-600">نتحقق من جميع المعلومات قبل نشرها</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-burgundy font-bold text-xl">✓</span>
              <div>
                <h3 className="font-bold text-lg mb-1">الاحترافية</h3>
                <p className="text-gray-600">محتوى احترافي بمستوى عالمي</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-burgundy font-bold text-xl">✓</span>
              <div>
                <h3 className="font-bold text-lg mb-1">التحديث المستمر</h3>
                <p className="text-gray-600">أحدث الأخبار والفضائح بشكل يومي</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-burgundy font-bold text-xl">✓</span>
              <div>
                <h3 className="font-bold text-lg mb-1">احترام الخصوصية</h3>
                <p className="text-gray-600">نحترم خصوصية الأفراد والقوانين</p>
              </div>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
            تواصل معنا
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            هل لديك خبر حصري أو تريد الإبلاغ عن خطأ؟ تواصل معنا الآن!
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 rounded-lg font-bold text-white transition hover:opacity-90"
            style={{ backgroundColor: "#8B3A3A" }}
          >
            اتصل بنا
          </a>
        </section>
      </div>
    </div>
  );
}
