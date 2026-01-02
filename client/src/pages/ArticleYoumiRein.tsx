import Logo from "@/components/Logo";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

interface Comment {
  id: number;
  author: string;
  email: string;
  text: string;
  date: string;
}

export default function ArticleYoumiRein() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "ليلى محمد",
      email: "layla@example.com",
      text: "مقالة رائعة جداً! فعلاً الثقة بالنفس هي أساس الجمال الحقيقي.",
      date: "2 يناير 2026",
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
            يومي وأختها رين: هل المصاري تشتري الجمال؟
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            قصة التحول الملحوظ بين الماضي والحاضر والدرس الحقيقي للجمال والثقة بالنفس
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span>2 يناير 2026</span>
            <span>•</span>
            <span>12 دقيقة قراءة</span>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src="/images/youmi_rein_past.jpg"
            alt="يومي وأختها رين - الماضي"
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
            في عالم وسائل التواصل الاجتماعي، حيث تتغير الصور والتفاصيل كل يوم، تبرز قصص تثير الفضول والنقاش حول طبيعة الجمال والتطور الشخصي. قصة يومي وأختها رين هي إحدى هذه القصص التي شغلت بال المتابعين العرب، خاصة عندما بدأت الحديث عن التحول الملحوظ الذي حدث في حياتهما بين الماضي والحاضر. فهل المصاري والثروة هي السبب الحقيقي وراء هذا التغيير؟ أم أن هناك عوامل أخرى أعمق وأكثر تأثيراً؟
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            من هي يومي؟
          </h2>

          <p>
            يومي هي شخصية لبنانية مشهورة اكتسبت شهرتها على منصات التواصل الاجتماعي، وخاصة من خلال حضورها الجريء والمثير للجدل. تتمتع بملايين المتابعين الذين يتابعون كل تحركاتها وتفاصيل حياتها. لكن ما جعلها تحظى باهتمام أكبر هو زواجها من رجل أعمال تركي الجنسية، وهي خطوة غيّرت مسار حياتها بشكل جذري.
          </p>

          <p>
            بعد زواجها، انتقلت يومي للعيش في دبي، حيث أصبحت جزءاً من عالم الثروة والرفاهية. هذا الانتقال لم يكن مجرد تغيير جغرافي، بل كان نقطة تحول في نمط حياتها بالكامل. من الملابس إلى الإكسسوارات، من طريقة الحياة إلى الأماكن التي تتردد عليها، كل شيء تغير بشكل ملحوظ جداً.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            أختها رين: النجمة الصاعدة على التيك توك
          </h2>

          <p>
            بينما كانت يومي تعيش حياة الثروة والفخامة، كانت أختها رين تسير في طريق مختلف تماماً. رين اختارت أن تكون نجمة على منصة التيك توك، حيث تقوم بعمل بثوث مباشرة تجذب آلاف المتابعين. هذه المنصة أعطتها منصة للتعبير عن نفسها والتواصل مع جمهور ضخم.
          </p>

          <p>
            رين، على عكس أختها، ظلت أقرب للحياة البسيطة والطبيعية، لكنها أيضاً استفادت من الشهرة والتطور الذي حدث في حياتها. الفرق بينهما يعكس اختيارات مختلفة في الحياة، لكن كلاهما حققت نجاحاً بطريقتها الخاصة.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            المقارنة بين الماضي والحاضر
          </h2>

          <p>
            عندما ننظر إلى الصور القديمة ليومي وأختها رين، نرى فتاتين بسيطتين، بدون الكثير من الزينة أو الاهتمام الشديد بالمظهر الخارجي. كانتا ترتديان ملابس عادية، وكان شعرهما طبيعياً، وكانت ابتسامتهما بسيطة وطبيعية. كانت هذه صورة الفتاتين قبل أن تتغير حياتهما بشكل جذري.
          </p>

          <p>
            أما الآن، فالصورة مختلفة تماماً. يومي أصبحت أكثر اهتماماً بالتفاصيل الدقيقة، من الماكياج الاحترافي إلى الملابس الفاخرة والإكسسوارات الثمينة. حتى طريقة وقوفها وتعبيرات وجهها تغيرت. هناك ثقة أكبر، وربما أيضاً نوع من الرقي الذي يأتي مع الحياة الفاخرة.
          </p>

          <p>
            رين أيضاً شهدت تطوراً، لكن بطريقة أقل حدة من أختها. كانت تحافظ على بعض من البساطة، لكنها أيضاً استثمرت في نفسها، سواء من خلال الاهتمام بالجمال أو اختيار الملابس الأفضل.
          </p>

          {/* Ad Space 2 - Middle */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            هل المصاري تشتري الجمال؟
          </h2>

          <p>
            هذا هو السؤال الأساسي الذي يطرحه الكثيرون عند رؤية قصة يومي وأختها. والإجابة ليست بسيطة كما قد تبدو.
          </p>

          <p>
            نعم، المصاري بالتأكيد تلعب دوراً في تحسين المظهر الخارجي. عندما يكون لديك الموارد المالية، يمكنك الوصول إلى أفضل الخدمات التجميلية، والماكياج الاحترافي، والملابس الفاخرة، والعناية بالبشرة المتقدمة. كل هذه الأشياء تساهم بشكل كبير في تحسين المظهر الخارجي.
          </p>

          <p>
            لكن هناك جانب آخر أعمق وأكثر أهمية. المصاري لا تشتري الجمال الحقيقي، بل تشتري الثقة بالنفس. عندما تشعر بأنك تستطيعين تحمل أفضل الأشياء، عندما تشعرين بأن لديكن الموارد لتحقيق ما تريدين، هذا ينعكس على طريقة تحركك وتعاملك مع نفسك والآخرين. هذه الثقة هي ما يجعل الشخص يبدو أجمل وأكثر جاذبية.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الثقة بالنفس: العامل الحقيقي
          </h2>

          <p>
            إذا نظرنا بعمق إلى التغير الذي حدث في يومي وأختها رين، سنجد أن العامل الأساسي ليس المصاري نفسها، بل الثقة بالنفس التي جاءت معها. عندما تحقق الشخص نجاحاً، سواء كان مالياً أو اجتماعياً، هذا ينعكس على طريقة نظره إلى نفسه.
          </p>

          <p>
            يومي الآن تشعر بأنها ناجحة. هي متزوجة من رجل أعمال ناجح، وتعيش حياة الأحلام في دبي، وتحظى بمتابعة ضخمة على وسائل التواصل. هذا كله يساهم في بناء صورة إيجابية عن نفسها، وهذه الصورة الإيجابية هي ما يجعلها تبدو أجمل وأكثر جاذبية.
          </p>

          <p>
            رين أيضاً حققت نجاحاً من نوع آخر. هي نجمة على التيك توك، وتحظى بحب وتقدير جمهورها. هذا النجاح أعطاها ثقة بالنفس أيضاً، وانعكس على طريقة ظهورها وتعاملها مع نفسها.
          </p>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            العوامل الأخرى التي تساهم في التطور
          </h2>

          <p>
            بالإضافة إلى المصاري والثقة بالنفس، هناك عوامل أخرى ساهمت في التطور الملحوظ في يومي وأختها رين:
          </p>

          <p>
            <strong>الخبرة والتطور الشخصي:</strong> مع مرور الوقت، يتطور الشخص ويكتسب خبرات جديدة. يومي وأختها لم تكونا في نفس المرحلة العمرية عندما التقطت الصور القديمة والحديثة. النضج الذي يأتي مع السنوات يساهم في تحسين الذوق والأسلوب.
          </p>

          <p>
            <strong>الوعي بالمظهر:</strong> عندما تصبح شخصية عامة ومشهورة، تصبح أكثر وعياً بأهمية المظهر الخارجي. هذا الوعي يدفع الشخص إلى الاستثمار في نفسه بشكل أكبر.
          </p>

          <p>
            <strong>الدعم الاجتماعي:</strong> كونك محاطاً بأشخاص ناجحين وثريين يؤثر على طريقة تفكيرك وتصرفك. يومي محاطة بأشخاص من الطبقة العليا في المجتمع، وهذا يؤثر على اختياراتها وأسلوب حياتها.
          </p>

          <p>
            <strong>التطور التكنولوجي والجمالي:</strong> مع تطور التكنولوجيا، أصبحت الخدمات التجميلية أفضل وأكثر فعالية. هذا يساهم بشكل كبير في تحسين المظهر الخارجي.
          </p>

          {/* Article Image 2 */}
          <div className="my-8 rounded-lg overflow-hidden">
            <img
              src="/images/youmi_rein_present.jpg"
              alt="يومي وأختها رين - الحاضر"
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Ad Space 3 - Bottom */}
          <div className="my-8 p-6 bg-gray-100 rounded-lg border-2 border-gray-300 text-center">
            <p className="text-gray-500 text-sm">إعلان - Advertisement</p>
          </div>

          <h2 className="text-2xl font-bold" style={{ color: "#8B3A3A" }}>
            الخلاصة
          </h2>

          <p>
            قصة يومي وأختها رين تعكس حقيقة مهمة: المصاري بالفعل تساهم في تحسين المظهر الخارجي، لكنها ليست السبب الوحيد أو الأساسي للجمال. الجمال الحقيقي يأتي من الداخل، من الثقة بالنفس، من الشعور بالنجاح والرضا عن النفس.
          </p>

          <p>
            ما حدث ليومي وأختها رين هو أنهما استثمرتا في نفسيهما، سواء من خلال المصاري أو من خلال السعي وراء أحلامهما. هذا الاستثمار انعكس على طريقة ظهورهما وتعاملهما مع أنفسهما والآخرين.
          </p>

          <p>
            إذاً، هل المصاري تشتري الجمال؟ الإجابة هي: المصاري تشتري الفرص، والفرص تبني الثقة، والثقة هي ما يجعل الشخص جميلاً حقاً. لكن هذا لا يعني أن الشخص الذي لا يملك الكثير من المصاري لا يمكنه أن يكون جميلاً. الجمال الحقيقي يأتي من الداخل، من الرضا عن النفس، ومن السعي المستمر لتحسين الذات.
          </p>

          <p>
            قصة يومي وأختها رين هي تذكير لنا بأن الجمال ليس مجرد مسألة مظهر خارجي، بل هو مزيج معقد من الثقة والنجاح والرضا عن النفس والاستثمار في الذات. وهذا شيء يمكن لأي شخص أن يحققه، بغض النظر عن كمية المصاري التي يملكها.
          </p>
        </div>

        {/* Comments Section */}
        <div className="mt-16 pt-8 border-t-2" style={{ borderColor: "#8B3A3A" }}>
          <h3 className="text-2xl font-bold mb-8" style={{ color: "#1A1A1A" }}>
            التعليقات
          </h3>

          {/* Existing Comments */}
          <div className="space-y-6 mb-8">
            {comments.map((comment) => (
              <div key={comment.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold" style={{ color: "#1A1A1A" }}>
                      {comment.author}
                    </p>
                    <p className="text-sm text-gray-500">{comment.date}</p>
                  </div>
                </div>
                <p className="text-gray-700">{comment.text}</p>
              </div>
            ))}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="p-6 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-semibold mb-4" style={{ color: "#1A1A1A" }}>
              اترك تعليقاً
            </h4>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="اسمك"
                value={newComment.author}
                onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                value={newComment.email}
                onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <textarea
                placeholder="تعليقك"
                value={newComment.text}
                onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 resize-none"
                rows={4}
                style={{ "--tw-ring-color": "#8B3A3A" } as any}
              />
              <button
                type="submit"
                className="px-6 py-2 text-white rounded-lg font-semibold hover:opacity-90 transition"
                style={{ backgroundColor: "#8B3A3A" }}
              >
                إرسال التعليق
              </button>
            </div>
          </form>
        </div>
      </article>
    </div>
  );
}
