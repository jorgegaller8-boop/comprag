import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, BookOpen, FileText, Wrench } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      question: 'Как правильно подобрать винтовой компрессор?',
      answer: 'При выборе винтового компрессора необходимо учитывать два основных параметра: требуемое рабочее давление (обычно 8, 10 или 13 бар) и необходимую производительность (расход воздуха в м³/мин). Также важно учитывать режим работы предприятия (круглосуточный или сменный) и наличие пиковых нагрузок. Для точного подбора мы рекомендуем провести пневмоаудит или обратиться к нашим инженерам.',
      category: 'Выбор оборудования'
    },
    {
      question: 'В чем отличие рефрижераторного осушителя от адсорбционного?',
      answer: 'Рефрижераторные осушители охлаждают воздух до точки росы +3°C, удаляя влагу в виде конденсата. Они подходят для большинства общепромышленных задач. Адсорбционные осушители используют специальный материал (адсорбент) для поглощения влаги и могут обеспечить точку росы до -40°C или -70°C. Они необходимы для высокоточных производств, электроники, фармацевтики и при прокладке пневмомагистралей на улице в зимнее время.',
      category: 'Подготовка воздуха'
    },
    {
      question: 'Как часто нужно проводить техническое обслуживание (ТО)?',
      answer: 'Периодичность ТО зависит от модели компрессора и условий эксплуатации. Стандартный регламент для винтовых компрессоров COMPRAG: ТО-1 (замена масла и масляного фильтра) проводится через первые 500 часов наработки. Далее ТО-2 (замена масла, масляного, воздушного фильтров и сепаратора) проводится каждые 2000-4000 часов, но не реже одного раза в год.',
      category: 'Сервис и ТО'
    },
    {
      question: 'Какое масло использовать для винтовых компрессоров COMPRAG?',
      answer: 'Мы настоятельно рекомендуем использовать оригинальное компрессорное масло COMPRAG. Оно специально разработано для наших винтовых блоков, обладает необходимыми антипенными, антиокислительными и смазывающими свойствами. Использование неоригинального масла может привести к перегреву, образованию нагара и выходу из строя винтового блока, что влечет за собой потерю гарантии.',
      category: 'Сервис и ТО'
    },
    {
      question: 'Где можно купить запчасти и расходные материалы?',
      answer: 'Оригинальные запчасти и наборы для ТО (сервисные наборы) можно приобрести у официальных дилеров COMPRAG в вашем регионе. Вы можете найти ближайшего дилера в разделе "Дилеры" на нашем сайте. Использование оригинальных сервисных наборов гарантирует 100% совместимость и сохранение гарантии.',
      category: 'Запчасти'
    },
    {
      question: 'Какая гарантия предоставляется на оборудование?',
      answer: 'Стандартная гарантия на оборудование COMPRAG составляет 12 месяцев с момента ввода в эксплуатацию, но не более 18 месяцев с даты отгрузки с завода. При заключении договора на сервисное обслуживание с авторизованным сервисным центром возможна расширенная гарантия.',
      category: 'Гарантия'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">База знаний и FAQ</h1>
        <p className="text-lg text-slate-600">
          Ответы на часто задаваемые вопросы по выбору, эксплуатации и обслуживанию компрессорного оборудования COMPRAG.
        </p>
      </div>

      {/* Search and Categories */}
      <div className="mb-12">
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Поиск по вопросам и ответам..." 
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Полезные материалы</h3>
            <ul className="space-y-4">
              <li>
                <a href="/documents" className="flex items-start group">
                  <BookOpen className="h-5 w-5 text-blue-600 mr-3 mt-0.5 group-hover:text-blue-800 transition-colors" />
                  <div>
                    <span className="block font-medium text-slate-900 group-hover:text-blue-700 transition-colors">Руководства по эксплуатации</span>
                    <span className="text-sm text-slate-500">Инструкции к оборудованию</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="/documents" className="flex items-start group">
                  <FileText className="h-5 w-5 text-blue-600 mr-3 mt-0.5 group-hover:text-blue-800 transition-colors" />
                  <div>
                    <span className="block font-medium text-slate-900 group-hover:text-blue-700 transition-colors">Технические паспорта</span>
                    <span className="text-sm text-slate-500">Детальные характеристики</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="/services" className="flex items-start group">
                  <Wrench className="h-5 w-5 text-blue-600 mr-3 mt-0.5 group-hover:text-blue-800 transition-colors" />
                  <div>
                    <span className="block font-medium text-slate-900 group-hover:text-blue-700 transition-colors">Сервисные центры</span>
                    <span className="text-sm text-slate-500">Запись на ТО и ремонт</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
          
          <div className="bg-blue-700 rounded-xl p-6 text-white">
            <h3 className="text-lg font-bold mb-2">Не нашли ответ?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Задайте вопрос нашим техническим специалистам. Мы ответим в ближайшее время.
            </p>
            <a href="/contacts" className="block w-full text-center bg-white text-blue-700 font-semibold py-2.5 rounded-md hover:bg-blue-50 transition-colors">
              Задать вопрос
            </a>
          </div>
        </div>

        {/* FAQ List */}
        <div className="lg:col-span-2">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`border rounded-xl transition-all ${openIndex === index ? 'border-blue-500 bg-blue-50/30' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                >
                  <button 
                    className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  >
                    <span className="font-semibold text-lg text-slate-900 pr-8">{faq.question}</span>
                    {openIndex === index ? (
                      <ChevronUp className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-5 pt-2">
                      <div className="w-full h-px bg-gray-200 mb-4"></div>
                      <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                      <div className="mt-4 inline-block bg-gray-100 text-slate-500 text-xs px-2.5 py-1 rounded-full font-medium">
                        {faq.category}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
              <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">Ничего не найдено</h3>
              <p className="text-slate-500">Попробуйте изменить поисковый запрос.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
