import { ArrowLeft, Send } from "lucide-react";
import Logo from "@/components/Logo";
import { useState } from "react";

interface Comment {
  id: number;
  author: string;
  email: string;
  text: string;
  date: string;
}

export default function ArticleTaylor() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "ليلى عبدالله",
      email: "leila@example.com",
      text: "الخبر الأفضل! Taylor و Travis معاً هو الحلم الأمريكي!",
      date: "27 ديسمبر 2025",
    },
  ]);
  const [newComment, setNewComment] = useState({ author: "", email: "", text: "" });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.author && newComment.email && newComment.text) {
      setComments([
        ...comments,
        {
          id: comments.length + 1,
          ...newComment,
          date: new Date().toLocaleDateString("ar-SA"),
        },
      ]);
      setNewComment({ author: "", email: "", text: "" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2" style={{ borderColor: "#8B3A3A" }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo />
          <a href="/" className="flex items-center gap-2 text-gray-700 hover:text-burgundy transition">
            <ArrowLeft size={20} />
            <span>العودة</span>
          </a>
        </div>
      </header>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Article Header */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-pink-100 text-pink-800 mb-4">
            أخبار سارة
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            Taylor Swift و Travis Kelce
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            الخطوبة التي حطمت جميع الأرقام القياسية على Instagram
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>27 ديسمبر 2025</span>
            <span>•</span>
            <span>8 دقائق قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/taylor_travis.jpg"
            alt="Taylor Swift و Travis Kelce"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Ad Space 1 - Top */}
        <div className="mb-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
          <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p>
            في عالم المشاهير، حيث تنتهي العلاقات بنفس السرعة التي تبدأ بها، قصة Taylor Swift و Travis Kelce كانت استثناءً منعشاً. بعد عامين من التواعد العلني الذي أثار جدلاً وإعجاباً في نفس الوقت، أعلن النجمان عن خطوبتهما في أغسطس 2025 بطريقة لم تكن أحد يتوقعها. الإعلان لم يكن مجرد خبر سعيد، بل كان حدثاً تاريخياً على وسائل التواصل الاجتماعي.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            اللحظة الكبرى
          </h2>

          <p>
            في أغسطس 2025، فاجأ Travis Kelce، نجم كرة القدم الأمريكية وحارس الفريق الهجومي لفريق Kansas City Chiefs، حبيبته Taylor Swift بطلب يد الزواج. المشهد كان رومانسياً بكل معاني الكلمة: حديقة زهور جميلة، إضاءة ناعمة، وحلقة ألماس براقة. Travis انحنى على ركبة واحدة وطلب من Taylor الزواج به. اللحظة كانت مثالية، تماماً كما تتخيلها فتاة في أحلامها.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الإعلان الذي أشعل الإنترنت
          </h2>

          <p>
            بعد ساعات قليلة من اللحظة الخاصة، قررت الثنائية مشاركة فرحتهما مع العالم. نشرا صورة رومانسية على Instagram، صورة Travis وهو على ركبة واحدة وTaylor تضحك بسعادة. التعليق كان بسيطاً لكن مليئاً بالحب: معلمك اللغة الإنجليزية ومعلم الرياضة يتزوجان.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الأرقام القياسية
          </h2>

          <p>
            ما حدث بعد ذلك كان غير مسبوق. في غضون ست ساعات فقط من نشر الصورة، حققت الصورة مليون إعادة مشاركة على Instagram. هذا الرقم كسر الرقم القياسي السابق الذي كان يحتفظ به إعلان عن منتج تجاري شهير. لم تكن هناك صورة شخصية من قبل حققت هذا العدد من المشاركات بهذه السرعة.
          </p>

          <p>
            حسب البيانات التي حصلت عليها Billboard، الإعلان عن الخطوبة حقق أكثر من 100 مليون تفاعل (Engagement) في أول 24 ساعة، بما في ذلك الإعجابات والتعليقات والمشاركات. هذا جعله الحدث الأكثر تفاعلاً على Instagram في التاريخ.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            لماذا كان هذا الإعلان مميزاً؟
          </h2>

          <p>
            هناك عدة أسباب تفسر لماذا كان هذا الإعلان بهذا الحجم من الأهمية. أولاً: Taylor Swift والحب. Taylor Swift، التي قضت سنوات في كتابة أغاني عن الحب والفراق والعلاقات المعقدة، أخيراً وجدت حبها الحقيقي. معجبوها، الذين تابعوا رحلتها العاطفية من خلال أغانيها، كانوا يريدون أن تحصل على سعادتها الخاصة.
          </p>

          <p>
            ثانياً: Travis Kelce والرياضة. Travis Kelce ليس مجرد لاعب كرة قدم عادي. إنه نجم عالمي، يلعب لفريق Kansas City Chiefs، وهو أحد أفضل لاعبي كرة القدم الأمريكية. الجمع بين نجمة الموسيقى الأكبر في العالم ونجم الرياضة الأمريكية كان مزيجاً قوياً جداً.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            التأثير على الثقافة الشعبية
          </h2>

          <p>
            الخطوبة لم تكن مجرد حدث شخصي. كانت حدثاً ثقافياً كبيراً. الإعلام العالمي غطاها بشكل مكثف. المجلات الموسيقية والرياضية والترفيهية جميعها تحدثت عن الخطوبة. الملايين من الناس حول العالم شاركوا الصورة وعلقوا عليها بمشاعر الفرح والتشجيع.
          </p>

          <p>
            حتى الشركات الكبرى قررت الاستفادة من الموجة. ظهرت تصاميم وملابس بطبعات تحتفي بالخطوبة. الفنانون الآخرون نشروا تهاني وتعليقات داعمة. الحدث أصبح ظاهرة عالمية.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            قصة Taylor Swift و Travis Kelce هي تذكير جميل بأن الحب الحقيقي موجود، حتى في عالم المشاهير والأضواء. الخطوبة لم تكن مجرد حدث إعلامي، بل كانت لحظة إنسانية حقيقية شاركها ملايين الناس حول العالم. في عصر حيث يبدو كل شيء مصطنعاً وتسويقياً، كانت هذه الخطوبة نسمة هواء عذبة من الحب والأمل.
          </p>
        </div>

        {/* Ad Space 3 - Bottom */}
        <div className="mb-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
          <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
        </div>

        {/* Share Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="font-bold mb-4">شارك هذا المقال:</h3>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition">
              Facebook
            </button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition">
              Twitter
            </button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition">
              WhatsApp
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-2xl font-bold mb-6" style={{ color: "#8B3A3A" }}>التعليقات ({comments.length})</h3>
          
          {/* Comments List */}
          <div className="space-y-6 mb-8">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-gray-900">{comment.author}</p>
                    <p className="text-sm text-gray-500">{comment.date}</p>
                  </div>
                </div>
                <p className="text-gray-700">{comment.text}</p>
              </div>
            ))}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-bold mb-4">اترك تعليقاً</h4>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="اسمك"
                value={newComment.author}
                onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                value={newComment.email}
                onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <textarea
                placeholder="تعليقك هنا..."
                value={newComment.text}
                onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 rounded-lg text-white transition"
                style={{ backgroundColor: "#8B3A3A" }}
              >
                <Send size={18} />
                إرسال التعليق
              </button>
            </div>
          </form>
        </div>
      </article>

      {/* Footer */}
      <footer className="py-12 px-4 text-white mt-12" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 The Scoop - الزبدة. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
