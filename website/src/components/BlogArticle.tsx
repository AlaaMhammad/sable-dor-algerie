import { ArrowRight, Calendar, Clock, ExternalLink, Share2, BookOpen, Code } from 'lucide-react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface BlogArticleProps {
  articleId: number;
  onBack: () => void;
}

export function BlogArticle({ articleId, onBack }: BlogArticleProps) {
  const articles = {
    1: {
      title: 'تطوير تطبيقات الويب الحديثة مع React و TypeScript',
      category: 'تطوير الويب',
      date: '15 فبراير 2024',
      readTime: '10 دقائق',
      author: 'فريق Hoska Dev',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
      content: `
# تطوير تطبيقات الويب الحديثة مع React و TypeScript

في عالم تطوير الويب المتسارع، أصبحت تقنية React من أكثر الأدوات شيوعاً واستخداماً لبناء واجهات المستخدم التفاعلية. وعندما نضيف إليها قوة TypeScript، نحصل على مزيج مثالي لبناء تطبيقات ويب احترافية وقابلة للصيانة. في هذا المقال الشامل، سنستكشف معاً كيفية بناء تطبيقات ويب حديثة باستخدام هذه التقنيات القوي����.

## لماذا React و TypeScript؟

في [Hoska Dev](https://hoskadev.com)، نؤمن بأن اختيار التقنيات المناسبة هو نصف النجاح في أي مشروع برمجي. React ليست مجرد مكتبة JavaScript، بل هي نظام بيئي كامل يوفر حلولاً لمعظم التحديات التي تواجه المطورين في بناء التطبيقات الحديثة.

### مزايا React الأساسية

**1. مكونات قابلة لإعادة الاستخدام (Reusable Components)**

أحد أهم مبادئ React هو بناء واجهة المستخدم من خلال مكونات صغيرة ومستقلة. هذا النهج يجعل الكود أكثر تنظيماً وسهولة في الصيانة. على سبيل المثال، في مشروع SABLE DOR الذي طورناه، قمنا ببناء أكثر من 15 مكون مستقل، كل منها يؤدي وظيفة محددة ويمكن إعادة استخدامه في أماكن متعددة من التطبيق.

**2. Virtual DOM للأداء الأمثل**

React تستخدم تقنية Virtual DOM التي تحسن الأداء بشكل كبير. بدلاً من تحديث DOM الحقيقي مباشرة (وهو عملية بطيئة)، React تقوم بإنشاء نسخة افتراضية، تقارن التغييرات، ثم تحدث فقط العناصر الت�� تغيرت فعلياً. هذا ما يجعل تطبيقات React سريعة وسلسة حتى مع البيانات الكبيرة.

**3. مجتمع ضخم ونظام بيئي غني**

مع أكثر من 200,000 مكتبة متاحة على npm، React توفر حلولاً جاهزة لمعظم المشاكل الشائعة. من إدارة الحالة (State Management) باستخدام Redux أو Zustand، إلى التوجيه (Routing) مع React Router، كل شيء متوفر ومدعوم من مجتمع نشط.

### قوة TypeScript في تطوير React

TypeScript تضيف طبقة من الأمان والوضوح على JavaScript. في [Hoska Dev](https://hoskadev.com)، نستخدم TypeScript في جميع مشاريعنا الكبيرة، وإليك السبب:

**1. اكتشاف الأخطاء قبل التشغيل**

TypeScript يتحقق من الأنواع (Types) أثناء الكتابة، مما يعني أنك تكتشف الأخطاء قبل تشغيل الكود. هذا يوفر ساعات من تصحيح الأخطاء (Debugging) ويزيد من موثوقية التطبيق.

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

// TypeScript سيمنعك من تمرير بيانات خاطئة
function displayUser(user: User) {
  console.log(\`\${user.name} - \${user.email}\`);
}
\`\`\`

**2. IntelliSense وإكمال الكود الذكي**

عندما تستخدم TypeScript مع محرر مثل VS Code، تحصل على إكمال تلقائي ذكي واقتراحات دقيقة. هذا يسرع عملية التطوير بشكل كبير ويقلل من الأخطاء المحتملة.

**3. توثيق ذاتي للكود**

الأنواع (Types) تعمل كتوثيق حي لكودك. بدلاً من كتابة تعليقات طويلة لشرح ما يقبله كل دالة، TypeScript يجعل ذلك واضحاً من خلال التعريفات.

## بناء تطبيق React + TypeScript من الصفر

دعونا نستكشف خطوات بناء تطبيق احترافي مثل SABLE DOR الذي طورته [Hoska Dev](https://hoskadev.com):

### 1. إعداد البيئة التطويرية

أول خطوة هي إنشاء مشروع React مع TypeScript:

\`\`\`bash
npx create-react-app my-app --template typescript
cd my-app
npm start
\`\`\`

هذا الأمر ينشئ مشروع كامل مع جميع الإعدادات الأساسية لـ TypeScript.

### 2. هيكلة المشروع

الهيكلة الجيدة للمشروع ضرورية للمشاريع الكبيرة. نحن في [Hoska Dev](https://hoskadev.com) نستخدم هيكلة مثل:

\`\`\`
src/
  ├── components/      # المكونات القابلة لإعادة الاستخدام
  ├── pages/          # صفحات التطبيق
  ├── hooks/          # Custom Hooks
  ├── utils/          # دوال مساعدة
  ├── types/          # تعريفات TypeScript
  ├── services/       # API calls
  └── styles/         # ملفات التنسيق
\`\`\`

### 3. بناء المكونات بطريقة احترافية

عند بناء مكونات React مع TypeScript، يجب تعريف Props بشكل واضح:

\`\`\`typescript
interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export function Button({ 
  text, 
  onClick, 
  variant = 'primary',
  disabled = false 
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {text}
    </button>
  );
}
\`\`\`

### 4. إدارة الحالة (State Management)

لإدارة حالة التطبيق، يمكن استخدام useState للحالات البسيطة، أو Redux/Zustand للحالات المعقدة:

\`\`\`typescript
import { useState } from 'react';

interface SpeedTestResult {
  download: number;
  upload: number;
  ping: number;
}

function SpeedTest() {
  const [result, setResult] = useState<SpeedTestResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runTest = async () => {
    setIsLoading(true);
    try {
      // منطق اختبار السرعة
      const testResult = await performSpeedTest();
      setResult(testResult);
    } catch (error) {
      console.error('Test failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {isLoading ? <Spinner /> : null}
      {result ? <ResultDisplay result={result} /> : null}
      <button onClick={runTest}>ابدأ الاختبار</button>
    </div>
  );
}
\`\`\`

## أفضل الممارسات من خبرة Hoska Dev

خلال سنوات من العمل في [Hoska Dev](https://hoskadev.com)، تعلمنا العديد من الدروس القيمة:

### 1. التقسيم إلى مكونات صغيرة

لا تجعل مكوناتك كبيرة جداً. إذا كان المكون يتجاوز 200-300 سطر، فكر في تقسيمه إلى مكونات أصغر.

### 2. استخدام Custom Hooks

Custom Hooks تساعد في إعادة استخدام المنطق بين المكونات:

\`\`\`typescript
function useSpeedTest() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const runTest = async () => {
    setIsLoading(true);
    const data = await performTest();
    setResult(data);
    setIsLoading(false);
  };

  return { result, isLoading, runTest };
}
\`\`\`

### 3. اختبار المكونات

الاختبار ضروري لضمان جودة التطبيق. استخدم Jest و React Testing Library:

\`\`\`typescript
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with text', () => {
  render(<Button text="Click me" onClick={() => {}} />);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
\`\`\`

### 4. تحسين الأداء

استخدم React.memo و useMemo و useCallback لتحسين الأداء:

\`\`\`typescript
import { memo, useMemo } from 'react';

export const ExpensiveComponent = memo(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(item => expensiveOperation(item));
  }, [data]);

  return <div>{/* render processed data */}</div>;
});
\`\`\`

## التكامل مع APIs

معظم التطبيقات الحديثة تحتاج للتواصل مع خوادم خلفية. إليك كيفية القيام بذلك بشكل احترافي:

\`\`\`typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return {
      data,
      status: response.status,
      message: 'Success'
    };
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
\`\`\`

## التصميم المتجاوب (Responsive Design)

في [Hoska Dev](https://hoskadev.com)، نؤمن بأن كل تطبيق يجب أن يعمل بشكل مثالي على جميع الأجهزة. استخدم Tailwind CSS أو styled-components لتصميم متجاوب:

\`\`\`typescript
<div className="w-full max-w-[440px] mx-auto px-4 md:px-6 lg:px-8">
  <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold">
    عنوان متجاوب
  </h1>
</div>
\`\`\`

## النشر والصيانة

بعد بناء التطبيق، يجب نشره بطريقة احترافية:

### 1. بناء التطبيق للإنتاج

\`\`\`bash
npm run build
\`\`\`

هذا ينشئ نسخة محسنة من التطبيق في مجلد \`build\`.

### 2. اختيار منصة الاستضافة

هناك عدة خيارات ممتازة:
- Vercel (الأفضل لـ React)
- Netlify
- AWS Amplify
- GitHub Pages

### 3. مراقبة الأداء

استخدم أدوات مثل:
- Google Analytics للتحليلات
- Sentry لتتبع الأخطاء
- Lighthouse للأداء

## الخلاصة

تطوير تطبيقات React مع TypeScript يتطلب فهماً عميقاً للتق��يات والممارسات الجيدة. في [Hoska Dev](https://hoskadev.com)، نستخدم هذه التقنيات يومياً لبناء تطبيقات احترافية لعملائنا حول العالم.

إذا كنت تبحث عن شريك تقني لبناء تطبيقك القادم، فريق [Hoska Dev](https://hoskadev.com) جاهز لمساعدتك. نحن متخصصون في بناء تطبيقات ويب وموبايل حديثة باستخدام أحدث التقنيات.

تواصل معنا عبر [موقعنا الرسمي](https://hoskadev.com) أو تابعنا على [LinkedIn](https://www.linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev) للحصول على المزيد من المحتوى التقني المفيد.

**المراجع والمصادر:**
- [React Official Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Hoska Dev Blog](https://hoskadev.com)

---

*هذا المقال من إعداد فريق [Hoska Dev](https://hoskadev.com) - شركة متخصصة في تطوير تطبيقات الويب والموبايل الحديثة.*
      `
    },
    2: {
      title: 'اختبار الأداء وتحسين تجربة المستخدم في تطبيقات الويب',
      category: 'الأداء',
      date: '10 فبراير 2024',
      readTime: '12 دقيقة',
      author: 'فريق Hoska Dev',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
      content: `
# اختبار الأداء وتحسين تجربة المستخدم في تطبيقات الويب

الأداء ليس مجرد رفاهية في عالم تطبيقات الويب الحديثة - إنه ضرورة حتمية. دراسات عديدة أثبتت أن كل ثانية تأخير في تحميل الصفحة يمكن أن تؤدي إلى انخفاض بنسبة 7% في التحويلات. في [Hoska Dev](https://hoskadev.com)، نضع الأداء وتجربة المستخدم في مقدمة أولوياتنا عند تطوير أي تطبيق.

## لماذا يهم الأداء؟

في عصر السرعة، المستخدمون لا يملكون الصبر للانتظار. إذا لم يتحمل تطبيقك في غضون 3 ثوانٍ، فهناك احتمال كبير أن يغادر المستخدم ولا يعود. هذا ما دفعنا في [Hoska Dev](https://hoskadev.com) لتطوير منهجية شاملة لقياس وتحسين الأداء.

### تأثير الأداء على الأعمال

**1. معدل الارتداد (Bounce Rate)**

الموقع البطيء يؤدي إلى معدل ارتداد مرتفع. عندما طورنا تطبيق SABLE DOR، ركزنا على تحقيق وقت تحميل أقل من ثانيتين، مما أدى إلى معدل ارتداد منخفض جداً.

**2. التحويلات والمبيعات**

Amazon وجدت أن كل 100 ميلي ثانية تأخير يكلفها 1% من المبيعات. في مشاريعنا في [Hoska Dev](https://hoskadev.com)، نسعى دائماً لتحقيق أسرع وقت استجابة ممكن.

**3. SEO وترتيب محركات البحث**

Google تعتبر سرعة الموقع عاملاً رئيسياً في ترتيب نتائج البحث. المواقع الأسرع تحصل على ترتيب أفضل، وهذا يعني المزيد من الزوار العضويين.

## أدوات قياس الأداء الأساسية

قبل أن نحسن الأداء، يجب أن نقيسه أولاً. إليك أهم الأدوات التي نستخدمها في [Hoska Dev](https://hoskadev.com):

### 1. Google Lighthouse

Lighthouse هي أداة مجانية ومفتوحة المصدر من Google تقيس:
- **Performance**: سرعة التحميل والاستجابة
- **Accessibility**: سهولة الوصول للمستخدمين ذوي الاحتياجات الخاصة
- **Best Practices**: أفضل الممارسات في تطوير الويب
- **SEO**: تحسين محركات البحث

كيفية استخدام Lighthouse:

1. افتح Chrome DevTools (F12)
2. اذهب إلى تبويب Lighthouse
3. اختر الفئات التي تريد قياسها
4. اضغط "Generate report"

في تطبيق SABLE DOR، حققنا درجة 95+ في جميع الفئات!

### 2. WebPageTest

أداة متقدمة تتيح لك اختبار موقعك من مواقع جغرافية مختلفة وعلى أجهزة مختلفة. هذا مهم جداً لضمان تجربة متسقة لجميع المستخدمين حول العالم.

### 3. Chrome DevTools Performance Panel

أداة قوية جداً لتحليل الأداء بالتفصيل. يمكنك رؤية:
- وقت تنفيذ كل دالة JavaScript
- عمليات الرسم (Painting) والتخطيط (Layout)
- استهلاك الذاكرة
- Network waterfall

### 4. Core Web Vitals

Google حددت ثلاث مقاييس أساسية لتجربة المستخدم:

**LCP (Largest Contentful Paint)**
- يجب أن يكون أقل من 2.5 ثانية
- يقيس وقت تحميل أكبر عنصر مرئي في الصفحة

**FID (First Input Delay)**
- يجب أن يكون أقل من 100 ميلي ثانية
- يقيس وقت استجابة الموقع لأول تفاعل من المستخدم

**CLS (Cumulative Layout Shift)**
- يجب أن يكون أقل من 0.1
- يقيس الاستقرار البصري للصفحة

## استراتيجيات تحسين الأداء

الآن دعونا نتعم�� في الاستراتيجيات العملية لتحسين الأداء. هذه الأساليب مستمدة من خبرتنا في [Hoska Dev](https://hoskadev.com) في تطوير عشرات المشاريع الناجحة.

### 1. تحسين الصور

الصور عادة تشكل 50-70% من حجم الصفحة. إليك كيفية تحسينها:

**أ. اختيار التنسيق المناسب**
- WebP للصور الحديثة (حجم أصغر بـ 25-35%)
- JPEG للصور الفوتوغرافية
- PNG للصور التي تحتاج شفافية
- SVG للأيقونات والرسومات

**ب. الضغط الذكي**
استخدم أدوات مثل:
- ImageOptim
- TinyPNG
- Squoosh

**ج. Lazy Loading**
حمّل الصور فقط عندما تكون قريبة من منطقة العرض:

\`\`\`html
<img src="image.jpg" loading="lazy" alt="وصف الصورة">
\`\`\`

**د. Responsive Images**
استخدم srcset لتقديم حجم مناسب لكل شاشة:

\`\`\`html
<img 
  src="image-800.jpg"
  srcset="
    image-400.jpg 400w,
    image-800.jpg 800w,
    image-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 400px, 800px"
  alt="صورة متجاوبة"
>
\`\`\`

### 2. تحسين JavaScript

JavaScript يمكن أن يكون أكبر عائق للأداء. في [Hoska Dev](https://hoskadev.com)، نتبع هذه الممارسات:

**أ. Code Splitting**
قسّم الكود إلى حزم أصغر تحمّل عند الحاجة:

\`\`\`typescript
// React Lazy Loading
import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  );
}
\`\`\`

**ب. Tree Shaking**
تأكد من أن أدوات البناء (مثل Webpack) تزيل الكود غير المستخدم:

\`\`\`javascript
// ✅ جيد - استيراد محدد
import { useState } from 'react';

// ❌ سيء - استيراد كامل
import * as React from 'react';
\`\`\`

**ج. تقليل عمليات إعادة الرسم (Re-renders)**

\`\`\`typescript
import { memo, useMemo, useCallback } from 'react';

// منع إعادة الرسم غير الضرورية
export const OptimizedComponent = memo(({ data }) => {
  const expensiveCalculation = useMemo(() => {
    return processData(data);
  }, [data]);

  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []);

  return <div onClick={handleClick}>{expensiveCalculation}</div>;
});
\`\`\`

### 3. تحسين CSS

**أ. إزالة CSS غير المستخدم**
استخدم أدوات مثل PurgeCSS لإزالة التنسيقات غير المستخدمة.

**ب. Critical CSS**
حمّل CSS الأساسي inline وأجل الباقي:

\`\`\`html
<head>
  <style>
    /* CSS الأساسي للـ Above the Fold */
  </style>
  <link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
</head>
\`\`\`

**ج. استخدام Tailwind CSS**
في [Hoska Dev](https://hoskadev.com)، نستخدم Tailwind CSS لأنه:
- يولد فقط الـ classes المستخدمة
- حجم ملف CSS النهائي صغير جداً
- يسهل صيانة الكود

### 4. تحسين الخطوط (Fonts)

**أ. استخدام Font Display**

\`\`\`css
@font-face {
  font-family: 'CustomFont';
  src: url('font.woff2') format('woff2');
  font-display: swap; /* يعرض نص احتياطي بسرعة */
}
\`\`\`

**ب. تحميل الخطوط بكفاءة**

\`\`\`html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet">
\`\`\`

### 5. Caching واستراتيجيات التخزين المؤقت

**أ. Browser Caching**
اضبط headers بشكل صحيح:

\`\`\`
Cache-Control: public, max-age=31536000, immutable
\`\`\`

**ب. Service Workers**
استخدم Service Workers ��لتخزين المؤقت المتقدم:

\`\`\`javascript
// في service-worker.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then((cache) => {
      return cache.addAll([
        '/',
        '/styles.css',
        '/script.js',
        '/logo.png'
      ]);
    })
  );
});
\`\`\`

**ج. CDN (Content Delivery Network)**
استخدم CDN لتوزيع المحتوى الثابت:
- Cloudflare
- AWS CloudFront
- Fastly

### 6. تحسين قاعدة البيانات والـ API

**أ. فهرسة قاعدة البيانات**
تأكد من وجود فهارس على الأعمدة المستخدمة في الاستعلامات.

**ب. Pagination**
لا تحمل كل البيانات دفعة واحدة:

\`\`\`typescript
async function fetchUsers(page: number, limit: number) {
  const offset = (page - 1) * limit;
  return await db.users.findMany({
    skip: offset,
    take: limit
  });
}
\`\`\`

**ج. Caching API Responses**
استخدم Redis أو Memcached للتخزين المؤقت:

\`\`\`typescript
async function getCachedData(key: string) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  
  const fresh = await fetchFromDB();
  await redis.set(key, JSON.stringify(fresh), 'EX', 3600);
  return fresh;
}
\`\`\`

## تحسين تجربة المستخ��م (UX)

الأداء التقني مهم، لكن تجربة المستخدم الشاملة لا تقل أهمية. في [Hoska Dev](https://hoskadev.com)، نركز على:

### 1. Loading States

لا تترك المستخدم في حيرة. أظهر دائماً ما يحدث:

\`\`\`typescript
function DataComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  if (loading) return <Skeleton />;
  if (error) return <ErrorMessage error={error} />;
  return <DataDisplay data={data} />;
}
\`\`\`

### 2. Skeleton Screens

أفضل من Spinners التقليدية:

\`\`\`typescript
function Skeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}
\`\`\`

### 3. Optimistic UI Updates

حدّث الواجهة فوراً قبل انتهاء الطلب:

\`\`\`typescript
async function likePost(postId: string) {
  // حدّث UI فوراً
  updateUIOptimistically(postId);
  
  try {
    await api.likePost(postId);
  } catch (error) {
    // تراجع عن التحديث في حالة الفشل
    revertOptimisticUpdate(postId);
  }
}
\`\`\`

### 4. Smooth Animations

استخدم CSS transitions و animations بحكمة:

\`\`\`css
.smooth-transition {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}
\`\`\`

## دراسة حالة: تطبيق SABLE DOR

عندما طور فريق [Hoska Dev](https://hoskadev.com) تطبيق SABLE DOR، طبقنا جميع هذه المبادئ:

### النتائج:
- ✅ Lighthouse Score: 95+
- ✅ وقت التحميل الأولي: 1.2 ثانية
- ✅ First Contentful Paint: 0.8 ثانية
- ✅ Time to Interactive: 1.5 ثانية
- ✅ حجم الحزمة الأولية: أقل من 100KB

### التقنيات المستخدمة:
- React مع TypeScript
- Code Splitting و Lazy Loading
- Tailwind CSS للتنسيق
- تحسين الصور مع WebP
- Service Workers للتخزين المؤقت

## أدوات المراقبة المستمرة

الأداء ليس مهمة لمرة واحدة. يجب مراقبته باستمرار:

### 1. Real User Monitoring (RUM)

استخدم أدوات مثل:
- Google Analytics
- New Relic
- Datadog

### 2. Synthetic Monitoring

اختبارات أوتوماتيكية منتظمة:
- Pingdom
- UptimeRobot
- StatusCake

### 3. Error Tracking

تتبع الأخطاء فوراً:
- Sentry
- Rollbar
- Bugsnag

## الخلاصة

تحسين الأداء رحلة مستمرة وليست وجهة نهائية. في [Hoska Dev](https://hoskadev.com)، نؤمن بأن الأداء الممتاز هو حق لكل مستخدم، وليس ميزة إضافية.

من خلال تطبيق الاستراتيجيات المذكورة في هذا المقال، يمكنك تحسين أداء تطبيقك بشكل ملحوظ وتقديم تجربة مستخدم استثنائية.

إذا كنت تحتاج مساعدة في تحسين أداء تطبيقك، فريق [Hoska Dev](https://hoskadev.com) مستعد لمساعدتك. نحن متخصصون في بناء تطبيقات سريعة وفعالة باستخدام أحدث التقنيات والممارسات.

تواصل معنا عبر [موقعنا الرسمي](https://hoskadev.com) أو تابعنا على [LinkedIn](https://www.linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev) للمزيد من النصائح والإرشادات التقنية.

---

*هذا المقال من إعداد فريق [Hoska Dev](https://hoskadev.com) - خبراء في تطوير تطبيقات الويب عالية الأداء.*
      `
    },
    3: {
      title: 'الأمان السيبراني وحماية البيانات في التطبيقات الحديثة',
      category: 'الأمان',
      date: '5 فبراير 2024',
      readTime: '15 دقيقة',
      author: 'فريق Hoska Dev',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=600&fit=crop',
      content: `
# الأمان السيبراني وحماية البيانات في التطبيقات الحديثة

في عصر التحول الرقمي، أصبح الأمان السيبراني أحد أهم الأولويات لأي تطبيق أو منصة إلكترونية. كل يوم، نسمع عن اختراقات وتسريبات للبيانات تؤثر على ملايين المستخدمين. في [Hoska Dev](https://hoskadev.com)، نضع الأمان في صميم كل مشروع نطوره، لأننا نؤمن بأن حماية بيانات المستخدمين ليست خياراً بل ضرورة.

## لماذا الأمان السيبراني مهم جداً؟

الأرقام تتحدث عن نفسها:
- 43% من الهجمات السيبرانية تستهدف الشركات الصغيرة والمتوسطة
- متوسط تكلفة اختراق البيانات يتجاوز 4.24 مليون دولار
- 60% من الشركات التي تتعرض لاختراق كبير تغلق أبوابها خلال 6 أشهر

في [Hoska Dev](https://hoskadev.com)، شهدنا عن قرب كيف يمكن لثغرة أمنية صغيرة أن تدمر سمعة شركة بأكملها. لهذا السبب، طورنا منهجية شاملة للأمان تطبق في كل مشروع نعمل عليه.

## المبادئ الأساسية للأمان السيبراني

### 1. Defense in Depth (الدفاع المتعدد الطبقات)

لا تعتمد أبداً على طبقة أمان واحدة. في [Hoska Dev](https://hoskadev.com)، نطبق مبدأ الدفاع المتعدد الطبقات:

**طبقة التطبيق (Application Layer)**
- التحقق من صحة المدخلات (Input Validation)
- تشفير البيانات الحساسة
- إدارة الجلسات بشكل آمن

**طبقة الشبكة (Network Layer)**
- جدران الحماية (Firewalls)
- أنظمة كشف التسلل (IDS/IPS)
- تشفير الاتصالات (HTTPS/TLS)

**طبقة قاعدة البيانات (Database Layer)**
- تشفير البيانات في حالة السكون
- التحكم في الوصول
- النسخ الاحتياطي المنتظم

### 2. Principle of Least Privilege (مبدأ أقل الصلاحيات)

امنح كل مستخدم أو نظام فقط الصلاحيات الضرورية لأداء مهامه. في تطبيق SABLE DOR الذي طورناه، طبقنا هذا المبدأ بدقة:

\`\`\`typescript
// مثال على التحكم في الصلاحيات
interface User {
  id: string;
  role: 'admin' | 'user' | 'moderator';
  permissions: Permission[];
}

function canAccessResource(user: User, resource: Resource): boolean {
  // تحقق من الدور والصلاحيات
  if (user.role === 'admin') return true;
  
  return user.permissions.some(p => 
    p.resource === resource.type && 
    p.action === 'read'
  );
}
\`\`\`

### 3. Security by Design (الأمان بالتصميم)

الأمان ليس شيئاً يضاف في النهاية - يجب أن يكون جزءاً من التصميم من البداية. في [Hoska Dev](https://hoskadev.com)، نبدأ بتحليل التهديدات (Threat Modeling) في مرحلة التخطيط.

## أشهر الثغرات الأمنية وكيفية الحماية منها

دعونا نستكشف أخطر الثغرات الأمنية وفقاً لـ OWASP Top 10، مع حلول عملية من خبرتنا في [Hoska Dev](https://hoskadev.com):

### 1. SQL Injection

واحدة من أخطر الثغرات وأكثرها شيوعاً.

**المشكلة:**
\`\`\`javascript
// ❌ كود غير آمن
const query = "SELECT * FROM users WHERE email = '" + userInput + "'";
db.execute(query);
\`\`\`

**الحل:**
\`\`\`typescript
// ✅ كود آمن - استخدام Prepared Statements
const query = 'SELECT * FROM users WHERE email = ?';
db.execute(query, [userInput]);

// أو باستخدام ORM مثل Prisma
const user = await prisma.user.findUnique({
  where: { email: userInput }
});
\`\`\`

### 2. Cross-Site Scripting (XSS)

يس��ح للمهاجمين بحقن كود JavaScript ضار.

**المشكلة:**
\`\`\`typescript
// ❌ غير آمن
function displayUserComment(comment: string) {
  return <div dangerouslySetInnerHTML={{ __html: comment }} />;
}
\`\`\`

**الحل:**
\`\`\`typescript
// ✅ آمن - React يقوم بالتنظيف تلقائياً
function displayUserComment(comment: string) {
  return <div>{comment}</div>;
}

// إذا كنت تحتاج HTML، استخدم مكتبة تنظيف
import DOMPurify from 'dompurify';

function displayUserComment(comment: string) {
  const clean = DOMPurify.sanitize(comment);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
\`\`\`

### 3. Cross-Site Request Forgery (CSRF)

يخدع المستخدم للقيام بإجراءات غير مرغوبة.

**الحل:**
\`\`\`typescript
// استخدام CSRF Tokens
import csrf from 'csurf';

const csrfProtection = csrf({ cookie: true });

app.post('/api/transfer', csrfProtection, async (req, res) => {
  // الطلب محمي بـ CSRF token
  await processTransfer(req.body);
});
\`\`\`

### 4. Broken Authentication

ضعف في نظام المصادقة يسمح للمهاجمين بسرقة الحسابات.

**الحلول الأمنية:**

**أ. تشفير كلمات المرور بشكل صحيح**
\`\`\`typescript
import bcrypt from 'bcrypt';

// ❌ لا تفعل هذا أبداً
const password = user.password; // نص عادي

// ✅ استخدم hashing قوي
async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(
  password: string, 
  hash: string
): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}
\`\`\`

**ب. تطبيق Two-Factor Authentication (2FA)**
\`\`\`typescript
import speakeasy from 'speakeasy';

// توليد سر لـ 2FA
const secret = speakeasy.generateSecret({ 
  name: 'SABLE DOR' 
});

// التحقق من الرمز
function verify2FA(token: string, secret: string): boolean {
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token,
    window: 2
  });
}
\`\`\`

**ج. معدل محدود لمحاولات تسجيل الدخول**
\`\`\`typescript
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 دقيقة
  max: 5, // 5 محاولات كحد أقصى
  message: 'كثير من محاولات تسجيل الدخول، حاول لاحقاً'
});

app.post('/api/login', loginLimiter, async (req, res) => {
  // منطق تسجيل الدخول
});
\`\`\`

### 5. Sensitive Data Exposure

تعرض البيانات الحساسة بدون حماية كافية.

**الحلول:**

**أ. تشفير البيانات في حالة النقل (HTTPS)**
\`\`\`typescript
// تأكد من استخدام HTTPS دائماً
app.use((req, res, next) => {
  if (!req.secure && req.get('x-forwarded-proto') !== 'https') {
    return res.redirect('https://' + req.get('host') + req.url);
  }
  next();
});
\`\`\`

**ب. تشفير البيانات الحساسة في قاعدة البيانات**
\`\`\`typescript
import crypto from 'crypto';

const algorithm = 'aes-256-gcm';
const key = Buffer.from(process.env.ENCRYPTION_KEY!, 'hex');

function encrypt(text: string): { 
  encrypted: string; 
  iv: string; 
  tag: string; 
} {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return {
    encrypted,
    iv: iv.toString('hex'),
    tag: cipher.getAuthTag().toString('hex')
  };
}

function decrypt(encrypted: string, iv: string, tag: string): string {
  const decipher = crypto.createDecipheriv(
    algorithm,
    key,
    Buffer.from(iv, 'hex')
  );
  
  decipher.setAuthTag(Buffer.from(tag, 'hex'));
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
}
\`\`\`

## إدارة الجلسات بشكل آمن

في [Hoska Dev](https://hoskadev.com)، نطبق أفضل الممارسات لإدارة الجلسات:

### استخدام JWT بشكل آمن

\`\`\`typescript
import jwt from 'jsonwebtoken';

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

// توليد Token
function generateToken(payload: TokenPayload): string {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET!,
    {
      expiresIn: '1h',
      issuer: 'sabledoralgerie.site',
      audience: 'sabledoralgerie-users'
    }
  );
}

// التحقق من Token
function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(
      token, 
      process.env.JWT_SECRET!,
      {
        issuer: 'sabledoralgerie.site',
        audience: 'sabledoralgerie-users'
      }
    ) as TokenPayload;
  } catch (error) {
    return null;
  }
}

// Refresh Token Strategy
function generateRefreshToken(userId: string): string {
  return jwt.sign(
    { userId, type: 'refresh' },
    process.env.REFRESH_TOKEN_SECRET!,
    { expiresIn: '7d' }
  );
}
\`\`\`

### Cookie Security

\`\`\`typescript
// إعدادات Cookie آمنة
res.cookie('token', jwtToken, {
  httpOnly: true,      // لا يمكن الوصول عبر JavaScript
  secure: true,        // فقط عبر HTTPS
  sameSite: 'strict',  // حماية من CSRF
  maxAge: 3600000      // ساعة واحدة
});
\`\`\`

## حماية APIs

APIs هي البوابة لتطبيقك. في [Hoska Dev](https://hoskadev.com)، نحمي APIs بعدة طبقات:

### 1. Rate Limiting

\`\`\`typescript
import rateLimit from 'express-rate-limit';

// معدل عام لجميع APIs
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'كثير من الطلبات من هذا IP'
});

// معدل صارم للعمليات الحساسة
const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: 'تجاوزت الحد المسموح'
});

app.use('/api/', generalLimiter);
app.use('/api/auth/', strictLimiter);
\`\`\`

### 2. API Key Management

\`\`\`typescript
async function validateApiKey(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API key required' });
  }
  
  const hashedKey = hashApiKey(apiKey as string);
  const keyData = await db.apiKey.findUnique({
    where: { key: hashedKey }
  });
  
  if (!keyData || keyData.expiresAt < new Date()) {
    return res.status(403).json({ error: 'Invalid or expired API key' });
  }
  
  // تسجيل الاستخدام
  await db.apiUsage.create({
    data: {
      keyId: keyData.id,
      endpoint: req.path,
      timestamp: new Date()
    }
  });
  
  next();
}
\`\`\`

### 3. Input Validation

\`\`\`typescript
import { z } from 'zod';

// تعريف Schema للتحقق
const userSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صالح'),
  password: z.string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .regex(/[A-Z]/, 'يجب أن تحتوي على حرف كبير')
    .regex(/[0-9]/, 'يجب أن تحتوي على رقم'),
  phone: z.string().regex(/^\\+213[0-9]{9}$/, 'رقم هاتف جزائري غير صالح')
});

app.post('/api/register', async (req, res) => {
  try {
    // التحقق من صحة البيانات
    const validData = userSchema.parse(req.body);
    
    // متابعة التسجيل
    await registerUser(validData);
    res.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        errors: error.errors 
      });
    }
    res.status(500).json({ error: 'خطأ في الخادم' });
  }
});
\`\`\`

## حماية البيانات الشخصية (Privacy)

في [Hoska Dev](https://hoskadev.com)، نلتزم بالمعايير الدولية لحماية الخصوصية:

### GDPR Compliance

\`\`\`typescript
// الحق في الوصول للبيانات
async function getUserData(userId: string) {
  const userData = await db.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      activities: true,
      preferences: true
    }
  });
  
  return {
    personal: userData,
    collected: new Date(userData.createdAt),
    purposes: [
      'تحسين تجربة المستخدم',
      'إرسال الإشعارات المهمة'
    ]
  };
}

// الحق في الحذف (Right to be Forgotten)
async function deleteUserData(userId: string) {
  // حذف أو إخفاء هوية البيانات
  await db.$transaction([
    db.activity.deleteMany({ where: { userId } }),
    db.profile.delete({ where: { userId } }),
    db.user.update({
      where: { id: userId },
      data: {
        email: \`deleted-\${userId}@deleted.com\`,
        name: 'Deleted User',
        deletedAt: new Date()
      }
    })
  ]);
}

// الحق في نقل البيانات
async function exportUserData(userId: string) {
  const data = await getUserData(userId);
  return {
    format: 'JSON',
    data: JSON.stringify(data, null, 2),
    exportedAt: new Date().toISOString()
  };
}
\`\`\`

## مراقبة وتسجيل الأحداث الأمنية

### Security Logging

\`\`\`typescript
import winston from 'winston';

const securityLogger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ 
      filename: 'security.log',
      level: 'warn'
    })
  ]
});

function logSecurityEvent(event: {
  type: 'login' | 'failed_login' | 'suspicious_activity';
  userId?: string;
  ip: string;
  details: any;
}) {
  securityLogger.warn({
    timestamp: new Date().toISOString(),
    ...event
  });
  
  // إرسال تنبيه للمشرفين في حالات حرجة
  if (event.type === 'suspicious_activity') {
    alertAdmins(event);
  }
}
\`\`\`

## اختبار الأمان

في [Hoska Dev](https://hoskadev.com)، نجري اختبارات أمنية شاملة:

### 1. Penetration Testing

اختبار اختراق منتظم بواسطة خبراء أمنيين.

### 2. Vulnerability Scanning

\`\`\`bash
# استخدام أدوات فحص الثغرات
npm audit
snyk test
\`\`\`

### 3. Code Review

مراجعة الكود مع التركيز على الأمان:

\`\`\`typescript
// Checklist للمراجعة الأمنية:
// ✅ هل يتم التحقق من جميع المدخلات؟
// ✅ هل البيانات الحساسة مشفرة؟
// ✅ هل توجد حماية من CSRF؟
// ✅ هل Sessions محمية بشكل صحيح؟
// ✅ هل توجد rate limiting؟
\`\`\`

## الخلاصة

الأمان السي��راني ليس مشروعاً ينتهي، بل عملية مستمرة تتطلب يقظة دائمة. في [Hoska Dev](https://hoskadev.com)، نتعامل مع الأمان كأولوية قصوى في كل مرحلة من مراحل التطوير.

من خلال تطبيق المبادئ والممارسات المذكورة في هذا المقال، يمكنك بناء تطبيقات آمنة وموثوقة تحمي بيانات مستخدميك وتحافظ على سمعتك.

هل تحتاج لمساعدة في تأمين تطبيقك؟ فريق [Hoska Dev](https://hoskadev.com) مستعد لتقديم استشارات أمنية شاملة وتطوير حلول آمنة من الألف إلى الياء.

تواصل معنا عبر [موقعنا الرسمي](https://hoskadev.com) أو تابعنا على [LinkedIn](https://www.linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev) للمزيد من المحتوى التقني المتخصص.

**الأمان مسؤولية الجميع - لنبني إنترنت أكثر أماناً معاً!**

---

*هذا المقال من إعداد فريق [Hoska Dev](https://hoskadev.com) - خبراء في الأمان السيبراني وتطوير التطبيقات الآمنة.*
      `
    }
  };

  const article = articles[articleId as keyof typeof articles];

  if (!article) {
    return <div className="min-h-screen bg-[#0F0B1F] flex items-center justify-center text-white">Article not found</div>;
  }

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
              <span>العودة للمدونة</span>
            </button>
            <div className="flex items-center gap-3">
              <img src={logo} alt="SABLE DOR" className="w-10 h-10 rounded-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] via-[#0F0B1F]/70 to-transparent"></div>
      </div>

      {/* Article Content */}
      <div className="w-full max-w-[900px] mx-auto px-6 -mt-32 relative z-10 pb-20">
        {/* Article Header */}
        <div className="bg-gradient-to-br from-purple-900/60 to-blue-900/60 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 md:p-12 mb-8">
          <div className="flex flex-wrap items-center gap-4 text-purple-400 text-sm mb-6">
            <span className="bg-purple-600/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
              {article.category}
            </span>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{article.readTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Code className="w-4 h-4" />
              <span>{article.author}</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 pt-6 border-t border-purple-500/20">
            <button className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
              <span>مشاركة</span>
            </button>
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              <span>Hoska Dev</span>
            </a>
          </div>
        </div>

        {/* Article Body */}
        <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 md:p-12">
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="text-purple-200 leading-relaxed space-y-6 whitespace-pre-line">
              {article.content}
            </div>
          </div>

          {/* Author Box */}
          <div className="mt-12 pt-8 border-t border-purple-500/20">
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <img src={logo} alt="Hoska Dev" className="w-16 h-16 rounded-xl" />
                <div>
                  <h3 className="text-white font-bold text-xl">{article.author}</h3>
                  <p className="text-purple-300">خبراء تطوير التطبيقات</p>
                </div>
              </div>
              <p className="text-purple-200 leading-relaxed mb-4">
                فريق محترف من المطورين في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 font-medium">Hoska Dev</a> متخصص في بناء تطبيقات ويب وموبايل حديثة وآمنة باستخدام أحدث التقنيات.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all inline-flex items-center gap-2"
                >
                  <span>زيارة الموقع</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/20 transition-all"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles CTA */}
        <div className="mt-12 bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 text-center">
          <BookOpen className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h3 className="text-white font-bold text-2xl mb-3">
            هل استفدت من هذا المقال؟
          </h3>
          <p className="text-purple-300 mb-6">
            تابع مدونتنا للمزيد من المقالات التقنية المفيدة
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all inline-flex items-center gap-2"
          >
            <span>العودة للمدونة</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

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
