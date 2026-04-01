import React from 'react';
import { Link } from 'react-router-dom';
import { Filter, ChevronRight, Check } from 'lucide-react';

export default function Catalog() {
  const products = [
    { id: 1, name: 'Винтовой компрессор A-07', power: '7.5 кВт', pressure: '8-13 бар', capacity: '1.1 м³/мин', inStock: true },
    { id: 2, name: 'Винтовой компрессор A-11', power: '11 кВт', pressure: '8-13 бар', capacity: '1.6 м³/мин', inStock: true },
    { id: 3, name: 'Винтовой компрессор A-15', power: '15 кВт', pressure: '8-13 бар', capacity: '2.3 м³/мин', inStock: false },
    { id: 4, name: 'Винтовой компрессор A-18', power: '18.5 кВт', pressure: '8-13 бар', capacity: '2.9 м³/мин', inStock: true },
    { id: 5, name: 'Винтовой компрессор A-22', power: '22 кВт', pressure: '8-13 бар', capacity: '3.6 м³/мин', inStock: true },
    { id: 6, name: 'Винтовой компрессор F-30', power: '30 кВт', pressure: '8-13 бар', capacity: '4.8 м³/мин', inStock: true },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-blue-700">Главная</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="text-slate-900 font-medium">Винтовые компрессоры</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Винтовые компрессоры</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Энергоэффективные промышленные компрессоры для непрерывной работы. Обеспечивают стабильную подачу сжатого воздуха на производственных предприятиях.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-1/4">
          <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
              <Filter className="h-5 w-5 text-slate-700" />
              <h2 className="text-lg font-bold text-slate-900">Фильтры</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Мощность двигателя</h3>
                <div className="space-y-2">
                  {['До 11 кВт', '11 - 22 кВт', '30 - 45 кВт', 'От 55 кВт'].map((item, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-blue-500 transition-colors">
                        {i === 1 && <Check className="h-3.5 w-3.5 text-blue-600" />}
                      </div>
                      <span className="text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Рабочее давление</h3>
                <div className="space-y-2">
                  {['8 бар', '10 бар', '13 бар', '15 бар'].map((item, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-blue-500 transition-colors"></div>
                      <span className="text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Тип привода</h3>
                <div className="space-y-2">
                  {['Ременной', 'Прямой', 'Частотный (VFD)'].map((item, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center group-hover:border-blue-500 transition-colors"></div>
                      <span className="text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-2.5 rounded-md transition-colors mt-4">
                Сбросить фильтры
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="w-full lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:border-blue-300 flex flex-col">
                <div className="h-48 bg-gray-100 p-4 flex items-center justify-center relative">
                  <img 
                    src={
                      product.category === 'Винтовые компрессоры' ? "https://www.comprag.ru/img/11_dacsseries.png" :
                      product.category === 'Подготовка воздуха' ? "https://www.comprag.ru/img/39_airprep.png" :
                      product.category === 'Ресиверы' ? "https://www.comprag.ru/pic/ARD-18_500.jpg" :
                      "https://www.comprag.ru/img/02_airprod.png"
                    } 
                    alt={product.name}
                    className="max-h-full object-contain mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                  {product.inStock ? (
                    <span className="absolute top-3 left-3 bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded">В наличии</span>
                  ) : (
                    <span className="absolute top-3 left-3 bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded">Под заказ</span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">{product.name}</h3>
                  
                  <div className="space-y-2 mb-6 flex-grow">
                    <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                      <span className="text-slate-500">Мощность</span>
                      <span className="font-mono font-medium text-slate-900">{product.power}</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                      <span className="text-slate-500">Давление</span>
                      <span className="font-mono font-medium text-slate-900">{product.pressure}</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                      <span className="text-slate-500">Произв-ть</span>
                      <span className="font-mono font-medium text-slate-900">{product.capacity}</span>
                    </div>
                  </div>

                  <Link to={`/product/${product.id}`} className="w-full bg-white border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold py-2.5 rounded-md transition-colors text-center block">
                    Подробнее
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Help Block */}
          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Затрудняетесь с выбором?</h3>
              <p className="text-slate-600">Наши инженеры помогут подобрать компрессор под задачи вашего производства.</p>
            </div>
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-md font-medium whitespace-nowrap transition-colors">
              Помочь с подбором
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
