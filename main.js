function theme() {
  var btnTheme = document.getElementById("theme-toggle-button");
  btnTheme.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", "dark");
    localStorage.setItem(
      "theme",
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  });
}
theme();
// #region of portfolio filter
// ***************
var box = "";
box += `
             <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-1-BBJ9HaD5.png"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>
               <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full change-color change-bg object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-2-F8b-iTfx.png"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>
            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-3-CorL6bc5.png"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-4-TS862Pxr.png"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-5-CA5zqLPi.png"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>
                 <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-6-BG34qIjS.png"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-7-D_mGnQLw.png"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-8-DmiljHRz.png"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>
                   <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-9-BwS52lpH.png"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>
        `;
document.getElementById("portfolio-grid").innerHTML = box;

// ***********************
var allBtn = document.querySelector(".all-btn");
allBtn.addEventListener("click", function () {
  var box = "";
  box += `
             <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-1-BBJ9HaD5.png"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>
               <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-2-F8b-iTfx.png"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>
            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-3-CorL6bc5.png"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-4-TS862Pxr.png"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-5-CA5zqLPi.png"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>
                 <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-6-BG34qIjS.png"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-7-D_mGnQLw.png"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>
                  <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-8-DmiljHRz.png"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>
                   <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-9-BwS52lpH.png"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>
        `;
  document.getElementById("portfolio-grid").innerHTML = box;
});
// ************************
var websites = document.querySelector(".websites");
websites.addEventListener("click", function () {
  var cartonaa = "";
  cartona += `
 <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-1-BBJ9HaD5.png"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>
             <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-4-TS862Pxr.png"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div> 
             <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-7-D_mGnQLw.png"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>

`;
  document.getElementById("portfolio-grid").innerHTML = cartona;
});
// ***************************
var apps = document.querySelector(".apps");
apps.addEventListener("click", function () {
  var cartona = "";
  cartona += `
     <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-2-F8b-iTfx.png"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>
             <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-5-CA5zqLPi.png"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>
            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-8-DmiljHRz.png"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>
    `;
  document.getElementById("portfolio-grid").innerHTML = cartona;
});
// *****************************
var design = document.querySelector(".design");
design.addEventListener("click", function () {
  var cartona = "";
  cartona += `
            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-3-CorL6bc5.png"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>
    <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-9-BwS52lpH.png"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>

    `;
  document.getElementById("portfolio-grid").innerHTML = cartona;
});
// *****************************
var eCommerce = document.querySelector(".ecommerce");
eCommerce.addEventListener("click", function () {
  var cartona = "";
  cartona += `
 <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="images/portfolio-6-BG34qIjS.png"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="change-color px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>
    `;
  document.getElementById("portfolio-grid").innerHTML = cartona;
});
// *****************************
// #endregion
var settingsToggle = document.getElementById("settings-toggle");
settingsToggle.addEventListener("click", function () {
  document
    .getElementById("settings-sidebar")
    .classList.toggle("translate-x-full");
  document.getElementById("settings-toggle").innerHTML = cartona;
});

var closeSettings = document.getElementById("close-settings");
closeSettings.addEventListener("click", function () {
  document
    .getElementById("settings-sidebar")
    .classList.toggle("translate-x-full");
});

var changeColorElements = document.querySelectorAll(".change-color");
var discoverPortfolioButton = document.querySelectorAll(".change-bg");
var navlinkscolor = document.querySelectorAll("#portfolio .nav-links a");

var div = document.createElement("div");
var div2 = document.createElement("div");
var div3 = document.createElement("div");
var div4 = document.createElement("div");
var div5 = document.createElement("div");
var div6 = document.createElement("div");

div.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#7162f3";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#7162f3";
  }
});
div2.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#f4634a";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#f4634a";
  }
});

div3.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#0aa774";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#0aa774";
  }
});
div4.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#1ca1e2";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#1ca1e2";
  }
});
div5.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#f0434a";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#f0434a";
  }
});
div6.addEventListener("click", function () {
  for (var i = 0; i < changeColorElements.length; i++) {
    changeColorElements[i].style.color = "#f1830b";
  }
  for (var i = 0; i < discoverPortfolioButton.length; i++) {
    discoverPortfolioButton[i].style.background = "#f1830b";
  }
});

div.setAttribute(
  "style",
  "background-color:#7162f3; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);
div2.setAttribute(
  "style",
  "background-color:#f4634a; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);
div3.setAttribute(
  "style",
  "background-color:#0aa774; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);
div4.setAttribute(
  "style",
  "background-color:#1ca1e2; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);
div5.setAttribute(
  "style",
  "background-color:#f0434a; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);
div6.setAttribute(
  "style",
  "background-color:#f1830b; border-radius:50%; width:45px; height:45px;cursor:pointer;",
);

document.getElementById("color").appendChild(div);
document.getElementById("color").appendChild(div2);
document.getElementById("color").appendChild(div3);
document.getElementById("color").appendChild(div4);
document.getElementById("color").appendChild(div5);
document.getElementById("color").appendChild(div6);

var fontAlexandria = document.querySelector(".fontAlexandriaa");

fontAlexandria.addEventListener("click", function () {
  document.body.style.fontFamily = "Alexandria, sans-serif";
});

var fontTajawal = document.querySelector(".fontTajawal");
fontTajawal.addEventListener("click", function () {
  document.body.style.fontFamily = "Tajawal, sans-serif";
});

var fontCairo = document.querySelector(".fontCairo");
fontCairo.addEventListener("click", function () {
  document.body.style.fontFamily = "Cairo, sans-serif";
});

//^ Testminioal Part

var slides = Array.from(document.querySelectorAll("#testimonials-carousel"));
var slide = document.querySelector(".testimonial-card");
var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");
var currentIndex = 0;

// ***

cartonaa = [
  ` <!-- Card 1 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-0 lg:px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-slate-50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-1-DvihTPKl.jpg"
                        alt="صورة أحمد السعيد"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-accent"
                      />
                      <div>
                        <h4 class="text-xl font-bold">أحمد السعيد</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          مدير شركة التقنية الحديثة
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex mb-4"
                      role="img"
                      aria-label="تقييم 5 من 5 نجوم"
                    >
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "شغل أحمد معانا كان حاجة تانية خالص. قدم حلول مبتكرة لكل
                      المشاكل اللي واجهتنا. الموقع اللي عمله عدى كل توقعاتنا في
                      التصميم والأداء."
                    </p>
                  </div>
                </div>

                <!-- Card 2 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-2/2 lg:w-1/3 px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-2-CwUcGkzI.jpg"
                        alt="صورة سيف أسامة"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-primary"
                      />
                      <div>
                        <h4 class="text-xl font-bold">سيف أسامة</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          ميديا باير
                        </p>
                      </div>
                    </div>
                    <div class="flex mb-4">
                      <i class="fa-solid fa-star text-yellow-400"></i>
                      <i class="fa-solid fa-star text-yellow-400"></i>
                      <i class="fa-solid fa-star text-yellow-400"></i>
                      <i class="fa-solid fa-star text-yellow-400"></i>
                      <i class="fa-solid fa-star text-yellow-400"></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "المتجر بتاعنا بقى محترف ومريح جداً في الاستخدام. مبيعاتنا
                      زادت 60% في أول شهر. شكراً يا أحمد على المجهود الجبار!"
                    </p>
                  </div>
                </div>
               <!-- Card 3 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-secondary transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-3-MKRsHcFc.jpg"
                        alt="صورة خالد صلاح"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-secondary"
                      />
                      <div>
                        <h4 class="text-xl font-bold">خالد صلاح</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          مدير تطوير الأعمال
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex mb-4"
                      role="img"
                      aria-label="تقييم 5 من 5 نجوم"
                    >
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "شغل محترفين بجد ومواعيد مظبوطة. التطبيق اللي عمله لنا
                      شغال زي الفل على كل الأجهزة. بننصح بيه جداً لأي مشروع."
                    </p>
                  </div>
                </div>`,

  ` <!-- Card 4 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-4-EAD2OaMD.avif"
                        alt="صورة أحمد الرفاعي"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-accent"
                      />
                      <div>
                        <h4 class="text-xl font-bold">أحمد الرفاعي</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          جرافيك ديزاينر
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex mb-4"
                      role="img"
                      aria-label="تقييم 5 من 5 نجوم"
                    >
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "تجربة ممتازة من الأول للآخر. أحمد سمع طلباتنا كويس وقدم
                      أفكار برة الصندوق. الموقع الجديد عجب العملاء جداً."
                    </p>
                  </div>
                </div>

                <!-- Card 5 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-5-CDQD_dyw.jpg"
                        alt="صورة عمر عادل"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-primary"
                      />
                      <div>
                        <h4 class="text-xl font-bold">عمر عادل</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          مؤسس شركة ناشئة
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex mb-4"
                      role="img"
                      aria-label="تقييم 5 من 5 نجوم"
                    >
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "أحمد ساعدنا نحول الفكرة لواقع. الـ MVP اللي عمله كان
                      ممتاز عشان نجذب مستثمرين. شطارة تقنية وإبداع ملوش حل."
                    </p>
                  </div>
                </div>

               <!-- Card 6 -->
                <div
                  class="testimonial-card flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-4 flex flex-col self-stretch"
                >
                  <div
                    class="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-secondary transition-all duration-300 flex flex-col h-full"
                  >
                    <div class="flex items-center mb-6">
                      <img
                        src="images/avatar-6-CMLrVfwj.avif"
                        alt="صورة ك/ريم ياسر"
                        class="w-16 h-16 rounded-full ml-4 object-cover border-2 border-secondary"
                      />
                      <div>
                        <h4 class="text-xl font-bold">كريم ياسر</h4>
                        <p class="text-slate-500 dark:text-slate-400">
                          دكتور صيدلي
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex mb-4"
                      role="img"
                      aria-label="تقييم 5 من 5 نجوم"
                    >
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                      <i
                        class="fa-solid fa-star text-yellow-400"
                        aria-hidden="true"
                      ></i>
                    </div>
                    <p
                      class="text-slate-600 dark:text-slate-300 leading-relaxed text-lg flex-grow"
                    >
                      "الشغل مع أحمد كان مريح ومنظم جداً. دايماً بيبعت تحديثات
                      وبيرد بسرعة على أي تعديل. النتيجة النهائية أحسن من اللي
                      كنا متخيلينه."
                    </p>
                  </div>
                </div>`,
];
nextTestimonial.addEventListener("click", function () {
  if (currentIndex < cartonaa.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  displayContent();
});
// ***
prevTestimonial.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = cartonaa.length - 1;
  }
  displayContent();
});
var testimonialsCarousel = document.getElementById("testimonials-carousel");
function displayContent() {
  if (testimonialsCarousel) {
    testimonialsCarousel.innerHTML = cartonaa[currentIndex];
  }
}
displayContent();
// ^^^^^^^^^^^^

// ! Sroll To Top Button
var scrollToTop = document.getElementById("scroll-to-top");
var heroSection = document.getElementById("hero-section");
scrollToTop.classList.toggle("translate-x-full");
scrollToTop.addEventListener("click", function () {
  heroSection.scrollIntoView({ behavior: "smooth" });
});
// !!!!!!!!
