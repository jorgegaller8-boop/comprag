import React from 'react';
import { MapPin, Phone, Mail, Globe, ArrowRight } from 'lucide-react';

export default function Dealers() {
  const dealers = [
    { id: 1, name: 'ПромОборудование', city: 'Москва', status: 'Официальный дилер', address: 'ул. Промышленная, 12', phone: '+7 (495) 111-22-33', email: 'msk@prom.ru' },
    { id: 2, name: 'ТехноСнаб', city: 'Санкт-Петербург', status: 'Сервисный центр', address: 'пр. Обуховской Обороны, 86', phone: '+7 (812) 333-44-55', email: 'spb@techno.ru' },
    { id: 3, name: 'УралКомпрессор', city: 'Екатеринбург', status: 'Официальный дилер', address: 'ул. Машиностроителей, 19', phone: '+7 (343) 555-66-77', email: 'ekb@ural.ru' },
    { id: 4, name: 'СибПневмо', city: 'Новосибирск', status: 'Официальный дилер', address: 'ул. Станционная, 60', phone: '+7 (383) 777-88-99', email: 'nsk@sib.ru' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Дилерская сеть COMPRAG</h1>
        <p className="text-lg text-slate-600">
          Приобретайте оборудование и получайте оперативную сервисную поддержку в вашем регионе через сеть авторизованных партнеров.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-16">
        {/* Map Placeholder */}
        <div className="w-full lg:w-2/3 bg-slate-200 rounded-2xl border border-gray-300 h-[500px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="text-center z-10">
            <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 font-medium text-lg">Интерактивная карта дилеров</p>
            <p className="text-slate-500 text-sm">(Интеграция с Яндекс.Картами)</p>
          </div>
        </div>

        {/* Dealer List */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <div className="mb-4">
            <input 
              type="text" 
              placeholder="Поиск по городу..." 
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="flex-grow overflow-y-auto pr-2 space-y-4 max-h-[440px]">
            {dealers.map((dealer) => (
              <div key={dealer.id} className="bg-white border border-gray-200 p-5 rounded-xl hover:border-blue-400 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900">{dealer.name}</h3>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${dealer.status === 'Официальный дилер' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                    {dealer.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-700 mb-3">{dealer.city}</p>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 text-slate-400" />
                    <span>{dealer.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-slate-400" />
                    <span className="font-mono">{dealer.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-slate-400" />
                    <span>{dealer.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Become a Partner */}
      <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Стать партнером COMPRAG</h2>
          <p className="text-slate-300 text-lg mb-6 max-w-2xl">
            Мы предлагаем выгодные условия сотрудничества для торгующих и сервисных организаций. Защита проектов, маркетинговая поддержка и обучение инженеров.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
            <li className="flex items-center"><ArrowRight className="h-4 w-4 text-blue-500 mr-2" /> Специальные дилерские цены</li>
            <li className="flex items-center"><ArrowRight className="h-4 w-4 text-blue-500 mr-2" /> Доступ к B2B-порталу</li>
            <li className="flex items-center"><ArrowRight className="h-4 w-4 text-blue-500 mr-2" /> Техническая поддержка 24/7</li>
            <li className="flex items-center"><ArrowRight className="h-4 w-4 text-blue-500 mr-2" /> Складская программа</li>
          </ul>
        </div>
        <div className="md:w-1/3 w-full">
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-md transition-colors shadow-lg text-center">
            Подать заявку на дилерство
          </button>
        </div>
      </div>
    </div>
  );
}
