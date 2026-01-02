import { useState } from "react";
import { Search, Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

/**
 * The Scoop - الزبدة
 * Design Philosophy: Luxury Celebrity Gossip Magazine
 * Colors: Burgundy (#8B3A3A) + Silver (#C0C0C0) + Black (#1A1A1A) + White (#FFFFFF)
 * Style: Modern, elegant, high-end magazine aesthetic
 */

interface Article {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  link: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "هيفا وهبي: ضحية الذكاء الاصطناعي",
    subtitle: "قصة فيديو مفبرك هز الشرق الأوسط والإجراءات القانونية الحاسمة",
    category: "فضائح",
    image: "/images/haifa_wehbe.jpg",
    date: "29 ديسمبر 2025",
    readTime: "9 دقائق",
    featured: true,
    link: "/article/haifa",
  },
  {
    id: 2,
    title: "جو جوناس والموقف المحرج",
    subtitle: "7 دقائق لركن سيارة تجعله نجم الإنترنت والملايين يضحكون",
    category: "فيروسي",
    image: "/images/joe_jonas.jpg",
    date: "28 ديسمبر 2025",
    readTime: "7 دقائق",
    featured: true,
    link: "/article/joe-jonas",
  },
  {
    id: 3,
    title: "Taylor Swift و Travis Kelce",
    subtitle: "الخطوبة التي حطمت جميع الأرقام القياسية على Instagram",
    category: "أخبار سارة",
    image: "/images/taylor_travis.jpg",
    date: "27 ديسمبر 2025",
    readTime: "8 دقائق",
    featured: true,
    link: "/article/taylor-swift",
  },
  {
    id: 4,
    title: "Labubu Mania",
    subtitle: "الجنون العالمي حول لعبة صينية صغيرة تحطم أرقام المبيعات",
    category: "ترندات",
    image: "/images/labubu.jpg",
    date: "26 ديسمبر 2025",
    readTime: "7 دقائق",
    featured: false,
    link: "/article/labubu",
  },
  {
    id: 5,
    title: "AI Jake Paul",
    subtitle: "عندما يصبح الذكاء الاصطناعي أفضل من النسخة الحقيقية",
    category: "تكنولوجيا",
    image: "/images/jake_paul.jpg",
    date: "25 ديسمبر 2025",
    readTime: "8 دقائق",
    featured: false,
    link: "/article/ai-jake-paul",
  },
  {
    id: 6,
    title: "يومي وأختها رين: هل المصاري تشتري الجمال؟",
    subtitle: "قصة التحول الملحوظ بين الماضي والحاضر والدرس الحقيقي للجمال والثقة بالنفس",
    category: "أخبار سارة",
    image: "/images/youmi_rein_past.jpg",
    date: "2 يناير 2026",
    readTime: "12 دقيقة",
    featured: true,
    link: "/article/youmi-rein",
  },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      فضائح: "bg-red-100 text-red-800",
      فيروسي: "bg-purple-100 text-purple-800",
      "أخبار سارة": "bg-pink-100 text-pink-800",
      ترندات: "bg-blue-100 text-blue-800",
      تكنولوجيا: "bg-gray-100 text-gray-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-white" style={{ "--burgundy": "#8B3A3A", "--silver": "#C0C0C0" } as any}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2" style={{ borderColor: "#8B3A3A" }}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="/" className="text-gray-700 hover:text-burgundy font-medium transition">
                الرئيسية
              </a>
              <a href="/about" className="text-gray-700 hover:text-burgundy font-medium transition">
                عن الموقع
              </a>
              <a href="/contact" className="text-gray-700 hover:text-burgundy font-medium transition">
                اتصل بنا
              </a>
              <a href="/privacy" className="text-gray-700 hover:text-burgundy font-medium transition">
                الخصوصية
              </a>
            </nav>

            {/* Search & Mobile Menu */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
                <Search size={18} className="text-gray-500" />
                <input
                  type="text"
                  placeholder="ابحث..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent ml-2 outline-none text-sm w-40"
                />
              </div>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden flex flex-col gap-3 pb-4 border-t pt-4">
              <a href="/" className="text-gray-700 hover:text-burgundy font-medium">
                الرئيسية
              </a>
              <a href="/about" className="text-gray-700 hover:text-burgundy font-medium">
                عن الموقع
              </a>
              <a href="/contact" className="text-gray-700 hover:text-burgundy font-medium">
                اتصل بنا
              </a>
              <a href="/privacy" className="text-gray-700 hover:text-burgundy font-medium">
                الخصوصية
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              أحدث الأخبار والفضائح
            </h1>
            <p className="text-lg" style={{ color: "#C0C0C0" }}>
              تابع أحدث أخبار المشاهير والفضائح الساخنة حول العالم
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ color: "#8B3A3A" }}>
            المقالات المميزة
          </h2>

          {/* Featured Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {articles
              .filter((article) => article.featured)
              .slice(0, 2)
              .map((article) => (
                <a
                  href={article.link}
                  key={article.id}
                  className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 block"
                >
                  <div className="relative overflow-hidden h-64 md:h-80">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${getCategoryColor(
                          article.category
                        )}`}
                      >
                        {article.category}
                      </span>
                      <h3 className="text-2xl font-bold mb-2">{article.title}</h3>
                      <p className="text-gray-200 text-sm">{article.subtitle}</p>
                    </div>
                  </div>
                </a>
              ))}
          </div>

          {/* More Featured Articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles
              .filter((article) => article.featured)
              .slice(2)
              .map((article) => (
                <a
                  href={article.link}
                  key={article.id}
                  className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 block"
                >
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-2 ${getCategoryColor(
                          article.category
                        )}`}
                      >
                        {article.category}
                      </span>
                      <h3 className="font-bold text-sm line-clamp-2">{article.title}</h3>
                    </div>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ color: "#8B3A3A" }}>
            جميع المقالات
          </h2>

          <div className="space-y-6">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
              >
                <div className="relative overflow-hidden h-48 md:h-auto md:w-64 flex-shrink-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${getCategoryColor(
                        article.category
                      )}`}
                    >
                      {article.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-burgundy transition" style={{ color: "#1A1A1A" }}>
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{article.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex gap-4">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Google AdSense Placeholder */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div
            className="bg-gray-100 rounded-lg p-8 text-center border-2"
            style={{ borderColor: "#C0C0C0" }}
          >
            <p className="text-gray-600 font-semibold">
              [Google AdSense - إعلانات]
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12 px-4 text-white"
        style={{ backgroundColor: "#1A1A1A" }}
      >
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="font-bold mb-4" style={{ color: "#C0C0C0" }}>
                عن The Scoop
              </h3>
              <p className="text-gray-400 text-sm">
                أخبار المشاهير والفضائح الساخنة من حول العالم بشكل حصري وعاجل.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-4" style={{ color: "#C0C0C0" }}>
                روابط سريعة
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="/" className="hover:text-white transition">
                    الرئيسية
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-white transition">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition">
                    اتصل بنا
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-bold mb-4" style={{ color: "#C0C0C0" }}>
                قانوني
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="/privacy" className="hover:text-white transition">
                    سياسة الخصوصية
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-white transition">
                    شروط الاستخدام
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    سياسة الكوكيز
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-bold mb-4" style={{ color: "#C0C0C0" }}>
                تابعنا
              </h3>
              <div className="flex gap-4">
                <a href="#" className="hover:text-burgundy transition">
                  Instagram
                </a>
                <a href="#" className="hover:text-burgundy transition">
                  Twitter
                </a>
                <a href="#" className="hover:text-burgundy transition">
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div
            className="border-t pt-8 text-center text-gray-400 text-sm"
            style={{ borderColor: "#8B3A3A" }}
          >
            <p>
              © 2025 The Scoop - الزبدة. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
