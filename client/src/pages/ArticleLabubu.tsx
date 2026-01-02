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

export default function ArticleLabubu() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "أحمد محمد",
      email: "ahmed@example.com",
      text: "مقال رائع جداً! Labubu فعلاً ظاهرة غريبة لكن مثيرة للاهتمام.",
      date: "26 ديسمبر 2025",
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
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 mb-4">
            ترندات
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
            Labubu Mania
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            الجنون حول اللعبة الصينية التي حطمت أرقام المبيعات
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>26 ديسمبر 2025</span>
            <span>•</span>
            <span>7 دقائق قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/labubu.jpg"
            alt="Labubu"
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
            في عالم الترندات والظواهر الفيروسية، حيث تظهر أشياء جديدة كل يوم وتختفي في اليوم التالي، ظهرت ظاهرة غريبة في 2024 لم تختفِ بل ازدادت قوة: Labubu Mania. إنها ليست مجرد لعبة، بل ظاهرة ثقافية عالمية جعلت ملايين الناس حول العالم يقفون في طوابير طويلة ويصرفون آلاف الدولارات.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            البداية المتواضعة
          </h2>

          <p>
            بدأت Labubu كمشروع فني صغير من قبل الفنان Kasing Lung. كان يصنع هذه الشخصيات يدوياً ويبيعها في المعارض الفنية والمتاجر الصغيرة. في البداية، كانت Labubu معروفة فقط بين مجتمع الفن والتصميم. لكن كل شيء تغير عندما بدأت وسائل التواصل الاجتماعية تلتقط الظاهرة.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الانفجار الفيروسي
          </h2>

          <p>
            في 2024، بدأت Labubu تظهر على TikTok و Instagram بشكل متكرر. المجمعون كانوا يشاركون صور مجموعاتهم الضخمة من Labubu. بعض الناس كانوا يملكون مئات الإصدارات المختلفة. المحتوى كان جميلاً وملفتاً للنظر، وبدأ الناس يصابون بحماس لابوبي لا يوصف بالكلمات.
          </p>

          <p>
            بحلول 2025، أصبحت Labubu ظاهرة عالمية. الناس كانوا يقفون في طوابير طويلة أمام المتاجر لشراء الإصدارات الجديدة. بعض الإصدارات النادرة كانت تُباع بأسعار تفوق 1000 دولار على الإنترنت. المتاجر كانت تنفد من المخزون في غضون ساعات من الإطلاق.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الأرقام المجنونة
          </h2>

          <p>
            الأرقام حول Labubu مجنونة حقاً. في 2024، حققت Labubu مبيعات تجاوزت 500 مليون دولار. في 2025، توقع الخبراء أن تتجاوز المليار دولار. الشركة الأم، Pop Mart، أصبحت واحدة من أسرع الشركات نمواً في العالم.
          </p>

          <p>
            على وسائل التواصل الاجتماعي، هناك ملايين المنشورات عن Labubu. الهاشتاج Labubu Mania حقق مليارات المشاهدات على TikTok. الناس يشاركون فيديوهات لهم وهم يفتحون صناديق Labubu الجديدة، ويظهرون مجموعاتهم، ويتحدثون عن الإصدارات النادرة.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            Labubu Mania هي ظاهرة معقدة. من جهة، إنها تعكس حب الناس للفن والتصميم والجمع. من جهة أخرى، إنها تعكس أيضاً الاستهلاك المفرط والإدمان على الشراء. بغض النظر عن رأيك في Labubu، لا يمكن إنكار أنها ظاهرة ثقافية مهمة في 2025.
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
