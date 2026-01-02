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

export default function ArticleJoeJonas() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "محمود علي",
      email: "mahmoud@example.com",
      text: "هاهاها! هذا مروع جداً. جو جوناس بالفعل لا يعرف يركن سيارة!",
      date: "28 ديسمبر 2025",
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
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-800 mb-4">
            فيروسي
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            جو جوناس والموقف المحرج
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            7 دقائق لركن سيارة تجعله نجم الإنترنت والملايين يضحكون
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>28 ديسمبر 2025</span>
            <span>•</span>
            <span>7 دقائق قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/joe_jonas.jpg"
            alt="جو جوناس"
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
            في عالم حيث يتم تسجيل كل لحظة وتحميلها على الإنترنت، لا أحد محصن من أن يصبح نجم ميم (Meme) بين عشية وضحاها. هذا بالضبط ما حدث لـ جو جوناس، عضو فرقة Jonas Brothers السابق، عندما تم تصويره وهو يحاول ركن سيارته في شارع مزدحم بمدينة نيويورك.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            اللحظة التي غيرت كل شيء
          </h2>

          <p>
            كان يوماً عادياً في نيويورك عندما قرر جو جوناس التوقف لركن سيارته. لكن هذا اليوم لم يكن عادياً على الإطلاق. مستخدم على TikTok كان يصادف أن يكون في نفس المكان، وقرر تسجيل الفيديو. ما حدث بعد ذلك أصبح أسطورة الإنترنت: جو جوناس قضى سبع دقائق كاملة يحاول ركن سيارته، محاولة تلو الأخرى، في حين أن السيارات الأخرى تحاول المرور من حوله، والمارة يراقبون المشهد بفضول.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            انفجار الإنترنت
          </h2>

          <p>
            الفيديو الذي نُشر على TikTok كان مصحوباً بتعليق بسيط لكن فعال: أنا أحب نيويورك لأنني كنت أراقب جو جوناس يركن سيارته لمدة 7 دقائق. هذا التعليق البسيط كان كل ما احتاجه الإنترنت لتحويل المشهد إلى ظاهرة فيروسية.
          </p>

          <p>
            بعد ساعات قليلة من نشر الفيديو، بدأ الإنترنت ينفجر بالتعليقات والمشاركات. الفيديو حقق أكثر من 20 مليون مشاهدة، وآلاف التعليقات من المستخدمين الذين وجدوا الموقف مرحاً وطريفاً. العلامات التجارية الكبرى لم تفوت الفرصة للقفز على الموجة الفيروسية.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            ردود الفعل الطريفة
          </h2>

          <p>
            Mercedes-Benz USA علقت بفكاهة: لقد أكمل هذا الركن في سنة 3000. Slim Jim أضافت: القاعدة الأولى لركن السيارات في نيويورك: ركن سيارتك في مكان آخر. حتى Uber Eats وعلامات تجارية أخرى قررت المشاركة في النكتة.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            رد جو جوناس
          </h2>

          <p>
            ما يميز جو جوناس هو أنه لم يحاول الدفاع عن نفسه أو الظهور بمظهر الضحية. بدلاً من ذلك، أظهر حس فكاهة عالي وفهماً عميقاً لثقافة الإنترنت. رد على الفيديو الأصلي بتعليق ذكي: وأنا رأيتك تراقب ولم تساعد حتى مرة واحدة. هذا الرد أظهر أن جو جوناس يتابع ما يحدث على الإنترنت وأنه لا يأخذ الأمر بجدية مفرطة.
          </p>

          <p>
            لاحقاً، قرر جو جوناس أن يلعب مع الموجة الفيروسية بطريقة أكثر إبداعاً. نشر فيديو خاص به يظهره وهو يُطرد من متجر بتعليق: هكذا تعاملت المدينة معي منذ فيديو ركن السيارات. هذا الفيديو الثاني أثبت أن جو جوناس ليس فقط يفهم الفكاهة، بل يمكنه أيضاً أن يصنع محتوى فيروسياً بنفسه.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الدروس المستفادة
          </h2>

          <p>
            قصة جو جوناس وركن السيارة تقدم عدة دروس مهمة عن الحياة في العصر الرقمي. أولاً: لا أحد محصن من الفيروسية. بغض النظر عن من أنت أو كم تحاول أن تكون حذراً، يمكن لأي لحظة عادية أن تصبح فيروسية بين عشية وضحاها.
          </p>

          <p>
            ثانياً: كيفية التعامل مع الفيروسية مهمة جداً. بدلاً من الغضب أو محاولة إخفاء الفيديو، اختار جو جوناس الضحك على نفسه والمشاركة في النكتة. هذا جعله يبدو إنساناً عادياً وطبيعياً، مما زاد من تعاطف الجمهور معه.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            قصة جو جوناس وركن السيارات هي تذكير جميل بأن الإنترنت ليس دائماً مكاناً قاسياً. أحياناً، الفيروسية يمكن أن تكون طريقة للتواصل والضحك معاً. جو جوناس، بدلاً من أن يصبح ضحية للسخرية، أصبح بطل قصة فكاهية أحبها الملايين.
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
