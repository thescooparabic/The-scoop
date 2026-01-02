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

export default function ArticleAIJakePaul() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "سارة علي",
      email: "sarah@example.com",
      text: "هذا مشروع فني مثير للاهتمام جداً! يثير أسئلة مهمة عن الذكاء الاصطناعي والثقة.",
      date: "25 ديسمبر 2025",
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
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-800 mb-4">
            تكنولوجيا
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            AI Jake Paul
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            عندما يصبح الذكاء الاصطناعي أفضل من النسخة الحقيقية
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>25 ديسمبر 2025</span>
            <span>•</span>
            <span>8 دقائق قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/jake_paul.jpg"
            alt="AI Jake Paul"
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
            في عالم الإنترنت والتكنولوجيا، حيث الخط بين الحقيقي والمزيف أصبح ضبابياً جداً، ظهرت ظاهرة جديدة مثيرة للقلق والفضول في نفس الوقت: AI Jake Paul. هذا ليس Jake Paul الحقيقي، بل نسخة من الذكاء الاصطناعي تقلده بشكل مذهل. المشروع أثار جدلاً كبيراً حول مستقبل الإعلام والهوية الرقمية والثقة على الإنترنت.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            من هو Jake Paul؟
          </h2>

          <p>
            قبل أن نتحدث عن النسخة الاصطناعية، يجب أن نفهم من هو Jake Paul الحقيقي. Jake Paul هو يوتيوبر أمريكي شهير، معروف بمحتواه الجريء والمثير للجدل. لديه ملايين المتابعين على وسائل التواصل الاجتماعي. كان دائماً في صدارة الأخبار، سواء لأسباب إيجابية أو سلبية. شهرته جعلته هدفاً مثالياً لمشروع فني يتعلق بالذكاء الاصطناعي.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            مشروع AI Jake Paul
          </h2>

          <p>
            في 2024، قرر فنانون وباحثون في مجال الذكاء الاصطناعي إنشاء نسخة رقمية من Jake Paul باستخدام تقنيات الذكاء الاصطناعي المتقدمة. استخدموا آلاف الساعات من فيديوهات Jake Paul الحقيقية لتدريب نموذج الذكاء الاصطناعي. النتيجة كانت مذهلة: نسخة رقمية تتحرك وتتكلم وتتصرف تماماً مثل Jake Paul الحقيقي.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            التفاصيل التقنية
          </h2>

          <p>
            التقنية المستخدمة تسمى Deepfake، وهي تقنية متقدمة تستخدم الشبكات العصبية العميقة لإنشاء فيديوهات مقنعة جداً. في حالة AI Jake Paul، استخدم الفريق بيانات الوجه والصوت والحركات من فيديوهات Jake Paul الأصلية. النتيجة هي نسخة رقمية يمكنها أن تقول أي شيء يريده المبرمجون.
          </p>

          <p>
            الفيديوهات التي تم إنشاؤها كانت مقنعة جداً. الكثير من الناس لم يتمكنوا من التمييز بين النسخة الحقيقية والنسخة الاصطناعية. هذا أثار تساؤلات مهمة حول مصداقية الفيديوهات على الإنترنت.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الآثار الأخلاقية والقانونية
          </h2>

          <p>
            مشروع AI Jake Paul أثار جدلاً كبيراً حول الأخلاقيات والقانون. هل من الأخلاقي إنشاء نسخة رقمية من شخص حقيقي بدون موافقته؟ هل هذا ينتهك حقوق الملكية الفكرية؟ هل يمكن أن يُستخدم هذا لنشر معلومات كاذبة أو للتشهير؟
          </p>

          <p>
            Jake Paul نفسه لم يكن سعيداً بالمشروع. قال إنه ينتهك خصوصيته وحقوقه. لكن الفنانون والباحثون قالوا إن المشروع كان بهدف فني وتعليمي، لإثارة الوعي حول خطورة تقنية Deepfake.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            مشروع AI Jake Paul هو تذكير مهم بأن الذكاء الاصطناعي أصبح قوياً جداً. يمكنه الآن إنشاء فيديوهات مقنعة جداً من أشخاص حقيقيين. هذا يثير أسئلة مهمة حول مستقبل الإعلام والثقة والهوية الرقمية. نحتاج إلى قوانين وأخلاقيات واضحة لحماية الناس من إساءة استخدام هذه التقنيات.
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
