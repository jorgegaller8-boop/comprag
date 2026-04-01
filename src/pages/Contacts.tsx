import React from 'react';
import { MapPin, Phone, Mail, Clock, Factory, FileText } from 'lucide-react';

export default function Contacts() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Контакты</h1>
        <p className="text-lg text-slate-600">
          Свяжитесь с нами для консультации, заказа оборудования или по вопросам сервисного обслуживания.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Contact Info Cards */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Phone className="h-6 w-6 text-blue-700" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Телефоны</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-slate-500 mb-1">Бесплатно по РФ</p>
              <p className="text-lg font-semibold text-slate-900">8 (800) 123-45-67</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Центральный офис</p>
              <p className="text-lg font-semibold text-slate-900">+7 (495) 123-45-67</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Mail className="h-6 w-6 text-blue-700" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Email</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-slate-500 mb-1">Отдел продаж</p>
              <a href="mailto:sales@comprag.ru" className="text-lg font-semibold text-blue-700 hover:underline">sales@comprag.ru</a>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Сервисная служба</p>
              <a href="mailto:service@comprag.ru" className="text-lg font-semibold text-blue-700 hover:underline">service@comprag.ru</a>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Clock className="h-6 w-6 text-blue-700" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Режим работы</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-slate-600">Пн - Пт</span>
              <span className="font-semibold text-slate-900">09:00 - 18:00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Сб - Вс</span>
              <span className="font-semibold text-slate-500">Выходной</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Map and Address */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Офис и производство</h2>
          <div className="bg-slate-100 rounded-2xl h-80 mb-6 flex items-center justify-center border border-slate-200 relative overflow-hidden">
            <img 
              src="https://www.comprag.ru/img/contbgbot.jpg" 
              alt="Map location" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-blue-900/10"></div>
            <div className="relative bg-white p-4 rounded-xl shadow-lg flex items-center gap-3">
              <MapPin className="h-6 w-6 text-blue-700" />
              <span className="font-semibold text-slate-900">Московская область, г. Подольск</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Factory className="h-6 w-6 text-slate-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900">Завод COMPRAG</h4>
                <p className="text-slate-600 mt-1">142100, Московская область, г. Подольск, ул. Комсомольская, д. 1</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FileText className="h-6 w-6 text-slate-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900">Реквизиты</h4>
                <p className="text-slate-600 mt-1 text-sm">
                  ООО "КОМПРАГ"<br/>
                  ИНН: 5036123456<br/>
                  КПП: 503601001<br/>
                  ОГРН: 1125036000000
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Написать нам</h2>
          <p className="text-slate-600 mb-8">Заполните форму, и наш менеджер свяжется с вами в ближайшее время.</p>
          
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ваше имя</label>
              <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Иван Иванов" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                <input type="tel" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+7 (___) ___-__-__" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="info@company.ru" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Тема обращения</label>
              <select className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option>Покупка оборудования</option>
                <option>Сервисное обслуживание</option>
                <option>Запасные части</option>
                <option>Сотрудничество (Дилерство)</option>
                <option>Другое</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Сообщение</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Текст вашего сообщения..."></textarea>
            </div>
            <button type="button" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-4 rounded-md transition-colors mt-2">
              Отправить сообщение
            </button>
            <p className="text-xs text-slate-500 text-center mt-4">
              Нажимая кнопку, вы соглашаетесь с <a href="#" className="underline hover:text-slate-700">политикой обработки персональных данных</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
