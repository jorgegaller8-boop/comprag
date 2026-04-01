import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Factory, Phone, Menu, X } from 'lucide-react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  const navLinks = [
    { name: 'Продукция', path: '/catalog' },
    { name: 'Услуги', path: '/services' },
    { name: 'Документы', path: '/documents' },
    { name: 'Дилеры', path: '/dealers' },
    { name: 'О заводе', path: '/about' },
    { name: 'Контакты', path: '/contacts' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                <Factory className="h-8 w-8 text-blue-700" />
                <span className="font-bold text-2xl tracking-tight text-slate-900">COMPRAG</span>
              </Link>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`${
                      isActive(link.path) ? 'text-blue-700 border-b-2 border-blue-700' : 'text-slate-600 hover:text-blue-700'
                    } px-1 py-7 text-sm font-medium transition-colors flex items-center`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center text-slate-700">
                <Phone className="h-5 w-5 mr-2 text-blue-700" />
                <span className="font-semibold">8 (800) 123-45-67</span>
              </div>
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-md font-medium transition-colors shadow-sm">
                Запросить КП
              </button>
            </div>
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${
                    isActive(link.path) ? 'text-blue-700 bg-blue-50' : 'text-slate-700 hover:text-blue-700 hover:bg-gray-50'
                  } block px-3 py-2 rounded-md text-base font-medium`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="pt-4 pb-4 border-t border-gray-200 px-5">
              <button className="w-full bg-blue-700 text-white px-5 py-3 rounded-md font-medium">
                Запросить КП
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Factory className="h-8 w-8 text-blue-500" />
                <span className="font-bold text-2xl tracking-tight text-white">COMPRAG</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Производство компрессорного оборудования и систем подготовки сжатого воздуха. Надежные решения для промышленности.
              </p>
              <div className="flex items-center text-white font-semibold text-lg mb-2">
                <Phone className="h-5 w-5 mr-2 text-blue-500" />
                8 (800) 123-45-67
              </div>
              <p className="text-sm text-slate-400">info@comprag.ru</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Оборудование</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Винтовые компрессоры</Link></li>
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Подготовка сжатого воздуха</Link></li>
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Хранение сжатого воздуха</Link></li>
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Пневматический инструмент</Link></li>
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Запасные части (ЗИП)</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Поддержка</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/services" className="hover:text-blue-400 transition-colors">Сервисное обслуживание</Link></li>
                <li><Link to="/documents" className="hover:text-blue-400 transition-colors">Центр загрузок (PDF)</Link></li>
                <li><Link to="/faq" className="hover:text-blue-400 transition-colors">База знаний / FAQ</Link></li>
                <li><Link to="/services" className="hover:text-blue-400 transition-colors">Гарантия</Link></li>
                <li><Link to="/dealers" className="hover:text-blue-400 transition-colors">Найти дилера</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">О компании</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/about" className="hover:text-blue-400 transition-colors">Производство</Link></li>
                <li><Link to="/about" className="hover:text-blue-400 transition-colors">Бренды</Link></li>
                <li><Link to="/dealers" className="hover:text-blue-400 transition-colors">Стать партнером</Link></li>
                <li><Link to="/contacts" className="hover:text-blue-400 transition-colors">Контакты</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} COMPRAG Group. Все права защищены.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
              <a href="#" className="hover:text-white transition-colors">Пользовательское соглашение</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
