import React from 'react';
import { Search, FileText, Download, Filter } from 'lucide-react';

export default function Documents() {
  const documents = [
    { id: 1, name: 'Руководство по эксплуатации компрессоров серии A', type: 'Руководство', category: 'Винтовые компрессоры', size: '3.2 MB', date: '12.10.2025' },
    { id: 2, name: 'Каталог оборудования COMPRAG 2026', type: 'Каталог', category: 'Общее', size: '15.8 MB', date: '15.01.2026' },
    { id: 3, name: 'Деталировка осушителей серии RDX', type: 'Деталировка', category: 'Подготовка воздуха', size: '1.5 MB', date: '05.11.2025' },
    { id: 4, name: 'Сертификат соответствия ТР ТС (Компрессоры)', type: 'Сертификат', category: 'Винтовые компрессоры', size: '0.8 MB', date: '20.08.2025' },
    { id: 5, name: 'Паспорт ресивера RV-900', type: 'Паспорт', category: 'Хранение воздуха', size: '1.1 MB', date: '30.09.2025' },
    { id: 6, name: 'Инструкция по замене фильтров', type: 'Инструкция', category: 'Сервис', size: '2.4 MB', date: '14.02.2026' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Центр технической документации</h1>
        <p className="text-lg text-slate-600">
          Скачивайте актуальные паспорта, руководства по эксплуатации, деталировки и сертификаты соответствия для всего модельного ряда оборудования.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Поиск по артикулу или названию модели..." 
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="flex gap-4">
          <select className="px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[200px]">
            <option>Все типы документов</option>
            <option>Руководства</option>
            <option>Каталоги</option>
            <option>Сертификаты</option>
            <option>Деталировки</option>
          </select>
          <select className="px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[200px]">
            <option>Все категории</option>
            <option>Винтовые компрессоры</option>
            <option>Подготовка воздуха</option>
            <option>Хранение воздуха</option>
          </select>
        </div>
      </div>

      {/* Documents List */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200">
                <th className="py-4 px-6 text-sm font-semibold text-slate-600">Название документа</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-600">Категория</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-600">Тип</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-600">Размер</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-600 text-right">Действие</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                      <span className="font-medium text-slate-900">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">{doc.category}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    <span className="bg-gray-100 px-2.5 py-1 rounded text-xs font-medium">{doc.type}</span>
                  </td>
                  <td className="py-4 px-6 text-sm font-mono text-slate-500">{doc.size}</td>
                  <td className="py-4 px-6 text-right">
                    <button className="inline-flex items-center justify-center text-blue-700 hover:text-blue-800 hover:bg-blue-50 p-2 rounded transition-colors">
                      <Download className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Missing Document CTA */}
      <div className="mt-12 bg-slate-50 border border-slate-200 rounded-xl p-8 text-center max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Не нашли нужный документ?</h3>
        <p className="text-slate-600 mb-6">Сделайте запрос в технический архив, и наши специалисты вышлют его вам на почту.</p>
        <button className="bg-white border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold py-3 px-8 rounded-md transition-colors">
          Запросить документ
        </button>
      </div>
    </div>
  );
}
