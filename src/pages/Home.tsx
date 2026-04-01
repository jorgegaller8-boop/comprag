import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Factory, 
  Settings, 
  ShieldCheck, 
  Wrench, 
  MapPin, 
  ChevronRight, 
  Wind,
  Droplets,
  Archive
} from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://www.comprag.ru/pic/ARD-18_500.jpg" 
            alt="Industrial manufacturing" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              Промышленное компрессорное оборудование от завода-изготовителя
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Проектирование, производство и сервис систем сжатого воздуха COMPRAG. Надежные решения для бесперебойной работы вашего предприятия.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors shadow-lg flex items-center justify-center">
                Подобрать оборудование
              </button>
              <Link to="/catalog" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-md font-semibold text-lg transition-colors flex items-center justify-center backdrop-blur-sm">
                Перейти в каталог
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div className="flex items-center text-slate-300">
                <ShieldCheck className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-sm">Немецкие стандарты качества</span>
              </div>
              <div className="flex items-center text-slate-300">
                <MapPin className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-sm">Развитая дилерская сеть</span>
              </div>
              <div className="flex items-center text-slate-300">
                <Wrench className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-sm">Полная сервисная поддержка</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Advantages */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Технологии, обеспечивающие стабильность производства</h2>
            <p className="text-lg text-slate-600">Мы контролируем весь жизненный цикл оборудования: от чертежа до постгарантийного обслуживания.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Factory className="h-7 w-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Собственная производственная база</h3>
              <p className="text-slate-600 leading-relaxed">
                Контроль качества сборки на каждом этапе. Оборудование адаптировано к жестким условиям эксплуатации.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Settings className="h-7 w-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Инженерная экспертиза</h3>
              <p className="text-slate-600 leading-relaxed">
                Разрабатываем пневмосистемы любой сложности — от небольших цехов до крупных промышленных кластеров.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="h-7 w-7 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Сервис и поддержка 360°</h3>
              <p className="text-slate-600 leading-relaxed">
                Выполняем шеф-монтаж, пусконаладку и регламентное ТО. Оригинальные запчасти всегда в наличии на складе.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Preview */}
      <div className="py-20 bg-slate-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Оборудование для систем сжатого воздуха</h2>
              <p className="text-lg text-slate-600">Полный спектр решений для генерации, подготовки и хранения сжатого воздуха под марками Comprag и Contracor.</p>
            </div>
            <Link to="/catalog" className="text-blue-700 font-semibold hover:text-blue-800 flex items-center group">
              Смотреть весь каталог <ChevronRight className="h-5 w-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Винтовые компрессоры', icon: Wind, desc: 'Энергоэффективные решения для непрерывной работы' },
              { title: 'Подготовка сжатого воздуха', icon: Droplets, desc: 'Осушители рефрижераторного типа и магистральные фильтры' },
              { title: 'Хранение сжатого воздуха', icon: Archive, desc: 'Ресиверы различных объемов и давлений' },
              { title: 'Пневматический инструмент', icon: Wrench, desc: 'Профессиональный инструмент для промышленных задач' },
            ].map((category, idx) => (
              <Link to="/catalog" key={idx} className="bg-white group cursor-pointer border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:border-blue-200 block">
                <div className="h-48 bg-gray-100 relative overflow-hidden">
                  <img 
                    src={
                      idx === 0 ? "https://www.comprag.ru/img/11_dacsseries.png" :
                      idx === 1 ? "https://www.comprag.ru/img/39_airprep.png" :
                      idx === 2 ? "https://www.comprag.ru/pic/ARD-18_500.jpg" :
                      "https://www.comprag.ru/img/02_airprod.png"
                    } 
                    alt={category.title}
                    className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  <category.icon className="absolute bottom-4 left-4 h-8 w-8 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">{category.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{category.desc}</p>
                  <span className="text-blue-700 text-sm font-semibold flex items-center">
                    Смотреть серии <ChevronRight className="h-4 w-4 ml-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Lead Generation Block */}
      <div className="py-20 bg-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-800 rounded-2xl p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12 border border-blue-600">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-4">Доверьте подбор оборудования инженерам COMPRAG</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Не тратьте время на самостоятельное изучение спецификаций. Укажите требуемые параметры (рабочее давление, расход воздуха) или прикрепите проектную документацию. Мы подготовим точное технико-коммерческое предложение.
              </p>
              <ul className="space-y-3">
                {['Расчет за 1 рабочий день', 'Оптимизация под ваш бюджет', 'Учет специфики производства'].map((item, i) => (
                  <li key={i} className="flex items-center text-blue-50">
                    <ShieldCheck className="h-5 w-5 text-blue-300 mr-3 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <form className="bg-white rounded-xl p-8 shadow-xl">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Запрос на подбор</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Имя / Компания</label>
                    <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="ООО ПромСнаб" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="+7 (___) ___-__-__" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="info@company.ru" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Требуемые параметры или задача</label>
                    <textarea rows={3} className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none" placeholder="Например: нужен компрессор 10 бар, 5 м3/мин..."></textarea>
                  </div>
                  <button type="button" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-4 rounded-md transition-colors shadow-md mt-2">
                    Запросить расчет
                  </button>
                  <p className="text-xs text-slate-500 text-center mt-4">
                    Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
