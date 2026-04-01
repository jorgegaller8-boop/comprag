import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Settings, Activity, GraduationCap, ShieldCheck, FileWarning, ChevronRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Settings,
      title: 'Шеф-монтаж и ПНР',
      desc: 'Гарантия правильного старта. Наши инженеры контролируют установку и проводят пусконаладочные работы, что сохраняет заводскую гарантию.',
    },
    {
      icon: Wrench,
      title: 'Плановое ТО',
      desc: 'Регламентные работы с использованием оригинальных запчастей и расходных материалов. Предотвращает внезапные остановки производства.',
    },
    {
      icon: Activity,
      title: 'Пневмоаудит',
      desc: 'Анализ пневмосети предприятия, поиск утечек, расчет энергоэффективности и рекомендации по оптимизации системы.',
    },
    {
      icon: Settings,
      title: 'Ремонт',
      desc: 'Выездные сервисные бригады для оперативного устранения неисправностей. Капитальный ремонт винтовых блоков.',
    },
    {
      icon: GraduationCap,
      title: 'Обучение персонала',
      desc: 'Инструктаж технических специалистов заказчика по правильной эксплуатации и базовому обслуживанию оборудования.',
    },
    {
      icon: ShieldCheck,
      title: 'Гарантийная поддержка',
      desc: 'Оперативное решение вопросов в рамках гарантийных обязательств завода-изготовителя.',
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Авторизованный сервис и техническая поддержка</h1>
        <p className="text-lg text-slate-600">
          Бесперебойная работа оборудования — наш приоритет. Инженеры сервисной службы COMPRAG выполняют полный комплекс работ: от первичного пневмоаудита до капитального ремонта.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white border border-gray-200 p-8 rounded-2xl hover:border-blue-500 hover:shadow-lg transition-all group flex flex-col">
            <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
              <service.icon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
            <p className="text-slate-600 mb-6 flex-grow leading-relaxed">{service.desc}</p>
            <button className="text-blue-700 font-semibold flex items-center group-hover:text-blue-800 transition-colors mt-auto">
              Узнать подробнее <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>

      {/* Service Request Form */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Вызвать сервисную бригаду</h2>
          <p className="text-slate-600 text-lg mb-8">
            Оставьте заявку, и наш сервисный инженер свяжется с вами для уточнения деталей и согласования времени выезда.
          </p>
          <div className="space-y-4">
            <div className="flex items-center text-slate-700">
              <ShieldCheck className="h-6 w-6 text-blue-600 mr-3" />
              <span className="font-medium">Оригинальные запчасти со склада</span>
            </div>
            <div className="flex items-center text-slate-700">
              <Wrench className="h-6 w-6 text-blue-600 mr-3" />
              <span className="font-medium">Сертифицированные инженеры</span>
            </div>
            <div className="flex items-center text-slate-700">
              <FileWarning className="h-6 w-6 text-blue-600 mr-3" />
              <span className="font-medium">Официальная гарантия на работы</span>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 w-full">
          <form className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Организация</label>
                <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ООО Завод" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+7 (___) ___-__-__" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Модель оборудования</label>
                  <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Например: A-1108" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Описание проблемы или задачи</label>
                <textarea rows={3} className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Необходимо провести ТО-2000..."></textarea>
              </div>
              <button type="button" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-4 rounded-md transition-colors mt-2">
                Оставить заявку на сервис
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
