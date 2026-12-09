import { ArrowRight, BookOpen, Clock, Calendar, ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface BlogProps {
  onBack: () => void;
  onReadArticle: (articleId: number) => void;
}

export function Blog({ onBack, onReadArticle }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: 1,
      title: 'تطوير تطبيقات الويب الحديثة مع React و TypeScript',
      excerpt: 'دليل شامل لبناء تطبيقات ويب احترافية باستخدام أحدث تقنيات React و TypeScript مع أفضل الممارسات من Hoska Dev',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      category: 'تطوير الويب',
      date: '15 فبراير 2024',
      readTime: '10 دقائق',
      author: 'فريق Hoska Dev'
    },
    {
      id: 2,
      title: 'اختبار الأداء وتحسين تجربة المستخدم في تطبيقات الويب',
      excerpt: 'كيفية قياس وتحسين أداء تطبيقات الويب لتجربة مستخدم مثالية - خبرة Hoska Dev في تحسين الأداء',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      category: 'الأداء',
      date: '10 فبراير 2024',
      readTime: '12 دقيقة',
      author: 'فريق Hoska Dev'
    },
    {
      id: 3,
      title: 'الأمان السيبراني وحماية البيانات في التطبيقات الحديثة',
      excerpt: 'أفضل الممارسات لتأمين تطبيقاتك وحماية بيانات المستخدمين - معايير الأمان من Hoska Dev',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop',
      category: 'الأمان',
      date: '5 فبراير 2024',
      readTime: '15 دقيقة',
      author: 'فريق Hoska Dev'
    }
  ];

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F]" dir="rtl">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#0F0B1F]/80 backdrop-blur-xl border-b border-purple-500/20">
        <div className="w-full max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </button>
            <div className="flex items-center gap-3">
              <img src={logo} alt="SABLE DOR" className="w-10 h-10 rounded-xl" />
              <div>
                <h1 className="text-white font-bold text-lg">المدونة التقنية</h1>
                <p className="text-purple-300 text-xs">SABLE DOR</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="w-full max-w-[1200px] mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300 text-sm">مقالات تقنية حصرية</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              مدونة تقنية<br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                متخصصة في البرمجة
              </span>
            </h1>

            <p className="text-purple-300 text-lg md:text-xl max-w-[700px] mx-auto mb-10 leading-relaxed">
              مقالات عميقة ومفصلة عن تطوير التطبيقات الحديثة من خبراء{' '}
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
                Hoska Dev
              </a>
            </p>

            {/* Search Bar */}
            <div className="max-w-[600px] mx-auto">
              <div className="relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <input
                  type="text"
                  placeholder="ابحث في المقالات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-purple-900/20 border border-purple-500/30 rounded-2xl pr-12 pl-4 py-4 text-white placeholder-purple-400/50 focus:border-purple-500/60 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 px-6">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="mb-8">
            <h2 className="text-white font-bold text-2xl mb-2">
              جميع المقالات ({filteredArticles.length})
            </h2>
            <p className="text-purple-300">
              مقالات مفصلة بأكثر من 1000 كلمة لكل مقال
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onReadArticle(article.id)}
                className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl overflow-hidden hover:border-purple-500/40 transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-purple-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-purple-400 text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-xl mb-3 leading-tight group-hover:text-purple-400 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-purple-300 leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
                    <span className="text-purple-400 text-sm">{article.author}</span>
                    <div className="flex items-center gap-2 text-purple-400 font-medium group-hover:text-white transition-colors">
                      <span>اقرأ المزيد</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
              <p className="text-purple-300 text-lg">لا توجد نتائج للبحث "{searchQuery}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Hoska Dev CTA */}
      <section className="py-20 px-6">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              هل تحتاج لتطوير تطبيق؟
            </h2>
            <p className="text-purple-300 text-lg mb-8 max-w-[600px] mx-auto">
              فريق Hoska Dev متخصص في بناء تطبيقات ويب وموبايل احترافية
            </p>
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-105 transition-all"
            >
              <span>تواصل مع Hoska Dev</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-purple-500/20">
        <div className="w-full max-w-[1200px] mx-auto text-center">
          <p className="text-purple-400 text-sm">
            © 2024 SABLE DOR ALGERIE. تطوير بواسطة{' '}
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-white font-medium transition-colors">
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
