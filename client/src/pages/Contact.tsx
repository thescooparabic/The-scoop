import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("شكراً لتواصلك معنا! سنرد عليك قريباً.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-lg text-gray-300">
            نحن هنا للاستماع إليك والرد على استفساراتك
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
              معلومات التواصل
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">البريد الإلكتروني</h3>
                <p className="text-gray-600">
                  <a href="mailto:saranidal19@gmail.com" className="hover:text-burgundy">
                    saranidal19@gmail.com
                  </a>
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">الموقع</h3>
                <p className="text-gray-600">الكرك، الأردن</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">ساعات العمل</h3>
                <p className="text-gray-600">
                  السبت - الخميس: 9:00 صباحاً - 6:00 مساءً
                  <br />
                  الجمعة: مغلق
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-4">تابعنا على وسائل التواصل</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-burgundy transition">
                  Instagram
                </a>
                <a href="#" className="text-gray-600 hover:text-burgundy transition">
                  Twitter
                </a>
                <a href="#" className="text-gray-600 hover:text-burgundy transition">
                  Facebook
                </a>
                <a href="#" className="text-gray-600 hover:text-burgundy transition">
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: "#8B3A3A" }}>
              أرسل لنا رسالة
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">الاسم</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "#8B3A3A" } as any}
                  placeholder="أدخل اسمك"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "#8B3A3A" } as any}
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">الموضوع</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "#8B3A3A" } as any}
                  placeholder="موضوع الرسالة"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">الرسالة</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "#8B3A3A" } as any}
                  placeholder="اكتب رسالتك هنا..."
                ></textarea>
              </div>
              <Button
                type="submit"
                className="w-full text-white font-bold py-2 rounded-lg transition hover:opacity-90"
                style={{ backgroundColor: "#8B3A3A" }}
              >
                إرسال الرسالة
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
