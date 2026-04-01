import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Download, CheckCircle2, Shield, Wrench, Info } from 'lucide-react';

export default function Product() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-blue-700">Главная</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <Link to="/catalog" className="hover:text-blue-700">Винтовые компрессоры</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="text-slate-900 font-medium">Серия A-11</span>
      </nav>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-12">
        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 bg-gray-50 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
            <img 
              src="https://www.comprag.ru/img/11_dacsseries.png" 
              alt="Винтовой компрессор A-11" 
              className="max-w-full h-auto mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded">В наличии</span>
              <span className="text-slate-500 text-sm font-mono">Арт: 1120034</span>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Винтовой компрессор A-11</h1>
            
            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
              Маслозаполненный винтовой компрессор для бесперебойного производства сжатого воздуха на промышленных предприятиях. Отличается высокой энергоэффективностью и низким уровнем шума.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <div className="text-sm text-slate-500 mb-1">Мощность</div>
                <div className="text-2xl font-mono font-bold text-slate-900">11 <span className="text-base font-sans font-normal text-slate-600">кВт</span></div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Давление</div>
                <div className="text-2xl font-mono font-bold text-slate-900">8 / 10 / 13 <span className="text-base font-sans font-normal text-slate-600">бар</span></div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Производительность</div>
                <div className="text-2xl font-mono font-bold text-slate-900">1.6 / 1.4 / 1.1 <span className="text-base font-sans font-normal text-slate-600">м³/мин</span></div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Уровень шума</div>
                <div className="text-2xl font-mono font-bold text-slate-900">65 <span className="text-base font-sans font-normal text-slate-600">дБ(А)</span></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-md transition-colors shadow-md text-center">
                Запросить КП
              </button>
              <button className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-4 px-6 rounded-md transition-colors text-center">
                Задать вопрос
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Технические характеристики</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody>
                {[
                  ['Модель', 'A-1108', 'A-1110', 'A-1113'],
                  ['Рабочее давление, бар', '8', '10', '13'],
                  ['Производительность, м³/мин', '1.6', '1.4', '1.1'],
                  ['Мощность двигателя, кВт', '11', '11', '11'],
                  ['Напряжение питания, В/Ф/Гц', '380 / 3 / 50', '380 / 3 / 50', '380 / 3 / 50'],
                  ['Присоединительный размер', 'G 1/2"', 'G 1/2"', 'G 1/2"'],
                  ['Уровень шума, дБ(А)', '65', '65', '65'],
                  ['Габариты (ДхШхВ), мм', '1000 x 700 x 1050', '1000 x 700 x 1050', '1000 x 700 x 1050'],
                  ['Масса, кг', '280', '280', '280'],
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="py-3 px-4 text-sm font-medium text-slate-700 border-b border-slate-100">{row[0]}</td>
                    <td className="py-3 px-4 text-sm font-mono text-slate-900 border-b border-slate-100">{row[1]}</td>
                    <td className="py-3 px-4 text-sm font-mono text-slate-900 border-b border-slate-100">{row[2]}</td>
                    <td className="py-3 px-4 text-sm font-mono text-slate-900 border-b border-slate-100">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Особенности серии</h2>
          <ul className="space-y-4">
            {[
              'Современный энергосберегающий винтовой блок.',
              'Микропроцессорное управление для оптимальной работы.',
              'Продуманная компоновка узлов для легкого доступа при ТО.',
              'Высокоэффективная система сепарации масла (остаточное содержание < 3 мг/м³).'
            ].map((feature, i) => (
              <li key={i} className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                <span className="text-slate-700 leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Download className="h-5 w-5 mr-2 text-slate-500" />
              Документация
            </h3>
            <div className="space-y-3">
              <a href="#" className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg hover:border-blue-400 transition-colors group">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-red-500 mr-3" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">Брошюра серии A</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">1.2 MB</span>
              </a>
              <a href="#" className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg hover:border-blue-400 transition-colors group">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-red-500 mr-3" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">Руководство по эксплуатации</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">3.5 MB</span>
              </a>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-blue-600" />
              Гарантия и сервис
            </h3>
            <p className="text-sm text-slate-700 mb-4">
              Заводская гарантия 12 месяцев. При заключении договора на сервисное обслуживание гарантия на винтовой блок расширяется до 5 лет.
            </p>
            <Link to="/services" className="text-blue-700 text-sm font-semibold hover:underline flex items-center">
              Узнать о ПНР <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
