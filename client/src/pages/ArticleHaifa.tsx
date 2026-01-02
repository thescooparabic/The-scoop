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

export default function ArticleHaifa() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "فاطمة محمود",
      email: "fatima@example.com",
      text: "هذا موضوع مهم جداً. الذكاء الاصطناعي أصبح خطراً على سمعة المشاهير.",
      date: "29 ديسمبر 2025",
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
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-800 mb-4">
            فضائح
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            هيفا وهبي: ضحية الذكاء الاصطناعي
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            قصة فيديو مفبرك هز الشرق الأوسط والإجراءات القانونية الحاسمة
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>29 ديسمبر 2025</span>
            <span>•</span>
            <span>9 دقائق قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/haifa_wehbe.jpg"
            alt="هيفا وهبي"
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
            في عالم حيث يسيطر الذكاء الاصطناعي على كل جوانب حياتنا، أصبحت تقنيات إنشاء الفيديوهات المزيفة (Deepfake) تهديداً حقيقياً للمشاهير والأفراد العاديين على حد سواء. هذا بالضبط ما حدث للنجمة اللبنانية الشهيرة هيفا وهبي، التي وجدت نفسها ضحية لفيديو مفبرك انتشر على وسائل التواصل الاجتماعي بسرعة البرق.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الفيديو الذي هز الإنترنت
          </h2>

          <p>
            في أكتوبر 2025، بدأ فيديو غريب الأطوار ينتشر على TikTok و Instagram. الفيديو كان يظهر شخصاً يبدو أنه هيفا وهبي في موقف محرج. الجودة كانت عالية جداً، والحركات والتعابير كانت طبيعية تماماً. لكن هيفا وهبي نفسها أنكرت أن تكون هي في الفيديو، وأعلنت بوضوح أن الفيديو مزيف تماماً وتم إنشاؤه باستخدام تقنيات الذكاء الاصطناعي.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            ردة الفعل الفورية
          </h2>

          <p>
            لم تنتظر هيفا وهبي طويلاً قبل اتخاذ إجراء. في بيان صحفي حاد، قالت: هذا الفيديو مزيف تماماً وتم إنشاؤه بدون موافقتي. أنا سأتخذ إجراءات قانونية صارمة ضد أي شخص يشارك أو ينشر هذا الفيديو.
          </p>

          <p>
            بعد ساعات قليلة، أعلنت هيفا وهبي عن رفع دعاوى قضائية ضد عدة حسابات على وسائل التواصل الاجتماعي التي قامت بنشر الفيديو. كما تواصلت مع منصات التواصل الاجتماعي لحذف الفيديو من جميع أنحاء الإنترنت.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الجدل والدعم
          </h2>

          <p>
            بينما أيد الكثيرون هيفا وهبي في موقفها، كان هناك من شكك في الأمر. البعض قال إنه قد يكون فيديو حقيقي والبعض الآخر قال إنها تستخدم هذا كحيلة تسويقية. لكن الخبراء في مجال الذكاء الاصطناعي الذين حللوا الفيديو أكدوا أنه بالفعل مزيف وتم إنشاؤه باستخدام تقنيات deepfake متقدمة جداً.
          </p>

          <p>
            العديد من النجمات الأخريات أظهرن دعمهن لهيفا وهبي. قالت النجمة اللبنانية نانسي عجرم: ما حدث لهيفا يمكن أن يحدث لأي واحدة منا. هذه تقنية خطيرة جداً ويجب أن نتحد ضدها.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الإجراءات القانونية
          </h2>

          <p>
            رفعت هيفا وهبي دعاوى قضائية ضد عدة حسابات وأفراد. طلبت تعويضات مالية كبيرة وطلبت أيضاً حظر هؤلاء الأفراد من وسائل التواصل الاجتماعي. كما تواصلت مع الجهات الحكومية المختصة في لبنان والدول العربية الأخرى لاتخاذ إجراءات قانونية.
          </p>

          <p>
            في نوفمبر 2025، أعلنت السلطات اللبنانية أنها فتحت تحقيقاً رسمياً في الموضوع. وفي ديسمبر 2025، حكمت محكمة لبنانية لصالح هيفا وهبي وأمرت بحذف الفيديو من جميع المنصات وفرضت غرامات على الأشخاص المسؤولين عن نشره.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الدرس والتحذير
          </h2>

          <p>
            قصة هيفا وهبي هي تحذير مهم للجميع. تقنيات الذكاء الاصطناعي أصبحت قوية جداً وسهلة الاستخدام. أي شخص يمكنه الآن إنشاء فيديو مزيف لشخص آخر بدون موافقته. هذا يثير أسئلة مهمة عن الخصوصية والأمان والأخلاقيات.
          </p>

          <p>
            الحكومات والمنصات الرقمية بدأت تأخذ هذا الموضوع بجدية. بعض الدول بدأت تسن قوانين ضد إنشاء ونشر الفيديوهات المزيفة. المنصات الرقمية أيضاً بدأت تستثمر في تقنيات كشف الفيديوهات المزيفة.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            موقف هيفا وهبي الحازم أظهر أن الضحايا لا يجب أن يستسلموا. بالإجراءات القانونية والدعم الاجتماعي، يمكن محاربة هذه الظاهرة الخطيرة. لكن المسؤولية تقع أيضاً على عاتقنا جميعاً - يجب أن نكون حذرين من الفيديوهات المزيفة وأن نرفع الوعي حول هذا الخطر المتنامي.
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
