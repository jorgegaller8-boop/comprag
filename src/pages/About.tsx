import React from 'react';
import { Factory, Globe, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-slate-50 py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">COMPRAG Group: опыт, воплощенный в металле</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Более 20 лет мы специализируемся на производстве компрессорного и пескоструйного оборудования. Объединяя европейские инженерные стандарты и глубокое понимание потребностей рынка, мы создаем технику, которая становится надежным ядром производственных процессов.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2 font-mono">1999</div>
            <div className="text-slate-600 font-medium">Год основания</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2 font-mono">2</div>
            <div className="text-slate-600 font-medium">Производственные площадки</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2 font-mono">50+</div>
            <div className="text-slate-600 font-medium">Стран экспорта</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2 font-mono">300+</div>
            <div className="text-slate-600 font-medium">Дилеров в сети</div>
          </div>
        </div>
      </div>

      {/* Image Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <img 
          src="https://www.comprag.ru/pic/ARD-18_500.jpg" 
          alt="Производство COMPRAG" 
          className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Brands */}
      <div className="bg-slate-900 text-white py-20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Наши бренды</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Группа компаний развивает два сильных бренда, закрывающих потребности в сжатом воздухе и подготовке поверхностей.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700">
              <h3 className="text-3xl font-bold text-blue-400 mb-4 tracking-tight">COMPRAG</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Оборудование для производства и подготовки сжатого воздуха. Винтовые и поршневые компрессоры, рефрижераторные и адсорбционные осушители, магистральные фильтры и ресиверы.
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• Энергоэффективные винтовые блоки</li>
                <li>• Интеллектуальные системы управления</li>
                <li>• Решения для любых отраслей промышленности</li>
              </ul>
            </div>
            
            <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700">
              <h3 className="text-3xl font-bold text-orange-400 mb-4 tracking-tight">CONTRACOR</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                Профессиональное оборудование для абразивоструйной очистки и окраски поверхностей. Пескоструйные аппараты, кабины, средства защиты оператора и комплектующие.
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• Высокая производительность очистки</li>
                <li>• Износостойкие компоненты</li>
                <li>• Безопасность оператора</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
