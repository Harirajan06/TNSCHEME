import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SchemeCard from '../components/SchemeCard';
import { Tractor, GraduationCap, Building, Stethoscope, UserCircle2, BriefcaseBusiness, Filter, Landmark } from 'lucide-react';
import { t } from '../translations';
import { fetchSchemesByFilter } from '../services/geminiService';

export default function Home({ onApply, onQuickView, language }) {
  const lang = t[language];

  // Filter states
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [selectedCommunity, setSelectedCommunity] = useState(lang.allComm);
  const [dynamicSchemes, setDynamicSchemes] = useState(null);
  const [isFetchingFilters, setIsFetchingFilters] = useState(false);

  // Mock list of schemes mapped to translations
  const schemes = [
    { id: 1, title: lang.scheme1, category: lang.cat1, icon: UserCircle2, benefit: lang.ben1, delay: 0.1 },
    { id: 2, title: lang.scheme2, category: lang.cat2, icon: Stethoscope, benefit: lang.ben2, delay: 0.2 },
    { id: 3, title: lang.scheme3, category: lang.cat3, icon: Tractor, benefit: lang.ben3, delay: 0.3 },
    { id: 4, title: lang.scheme4, category: lang.cat4, icon: GraduationCap, benefit: lang.ben1, delay: 0.4 },
    { id: 5, title: lang.scheme5, category: lang.cat5, icon: Building, benefit: lang.ben4, delay: 0.5 },
    { id: 6, title: lang.scheme6, category: lang.cat6, icon: BriefcaseBusiness, benefit: lang.ben5, delay: 0.6 },
  ];

  const getIconForCategory = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('health') || cat.includes('medical') || cat.includes('மருத்துவம்')) return Stethoscope;
    if (cat.includes('agri') || cat.includes('farmer') || cat.includes('விவசாயம்')) return Tractor;
    if (cat.includes('edu') || cat.includes('student') || cat.includes('கல்வி')) return GraduationCap;
    if (cat.includes('business') || cat.includes('msme') || cat.includes('தொழில்')) return BriefcaseBusiness;
    if (cat.includes('house') || cat.includes('build') || cat.includes('வீடு')) return Building;
    if (cat.includes('women') || cat.includes('empower') || cat.includes('பெண்கள்')) return UserCircle2;
    return Landmark;
  };

  useEffect(() => {
    const hasDepartments = selectedDepartments.length > 0;
    const hasCommunity = selectedCommunity !== lang.allComm;

    if (!hasDepartments && !hasCommunity) {
      setDynamicSchemes(null);
      return;
    }

    const fetchFilters = async () => {
      setIsFetchingFilters(true);
      try {
        const results = await fetchSchemesByFilter(selectedDepartments, selectedCommunity, language);
        const mappedResults = results.map((item, idx) => ({
          id: 'dyn-key-' + idx,
          title: item.title,
          category: item.category,
          benefit: item.benefit,
          icon: getIconForCategory(item.category),
          delay: (idx + 1) * 0.1
        }));
        setDynamicSchemes(mappedResults);
      } catch (err) {
        console.error(err);
      } finally {
        setIsFetchingFilters(false);
      }
    };

    const timer = setTimeout(() => { fetchFilters(); }, 800);
    return () => clearTimeout(timer);
  }, [selectedDepartments, selectedCommunity, language, lang.allComm]);

  const toggleDepartment = (dept) => {
    setSelectedDepartments(prev =>
      prev.includes(dept) ? prev.filter(d => d !== dept) : [...prev, dept]
    );
  };

  const handleResetFilters = () => {
    setSelectedDepartments([]);
    setSelectedCommunity(lang.allComm);
    setDynamicSchemes(null);
  };

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-12">
      {/* Hero Section */}
      <section className="relative bg-[#003366] text-white pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FFD700 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
          >
            {lang.empowering} <br className="hidden md:block" />
            <span className="text-[#FFD700]">{lang.ofTN}</span>
          </motion.h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-blue-100">
            {lang.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content Area: Sidebar + Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar / Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> {lang.filters}
                </h3>
                <span onClick={handleResetFilters} className="text-xs text-[#003366] font-semibold cursor-pointer">{lang.reset}</span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">{lang.department}</h4>
                  <div className="space-y-2">
                    {[lang.deptAgri, lang.deptEdu, lang.deptWelfare, lang.deptHealth].map(item => (
                      <label key={item} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedDepartments.includes(item)}
                          onChange={() => toggleDepartment(item)}
                          className="rounded text-[#003366] focus:ring-[#003366] bg-gray-100 border-gray-300"
                        />
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">{lang.community}</h4>
                  <select
                    value={selectedCommunity}
                    onChange={(e) => setSelectedCommunity(e.target.value)}
                    className="w-full p-2 text-sm border border-gray-200 rounded bg-gray-50 focus:border-[#003366] outline-none focus:ring-1 focus:ring-[#003366]"
                  >
                    <option value={lang.allComm}>{lang.allComm}</option>
                    <option value="BC/MBC">{lang.bc}</option>
                    <option value="SC/ST">{lang.sc}</option>
                    <option value="General">{lang.general}</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Scheme Grid */}
          <main className="flex-1">
            <div className="mb-6 flex justify-between items-end">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{dynamicSchemes ? 'Filtered Schemes' : lang.recommended}</h3>
                <p className="text-sm text-gray-500 mt-1 font-tamil">{dynamicSchemes ? 'Showing results based on your criteria' : lang.recommendedSubtitle}</p>
              </div>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{(dynamicSchemes || schemes).length} {lang.resultsFound}</span>
            </div>

            {isFetchingFilters ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="h-[210px] rounded-xl relative overflow-hidden bg-white border border-gray-100">
                    <div className="absolute inset-0 skeleton-shimmer"></div>
                    <div className="p-5 h-full flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="w-12 h-12 rounded-lg bg-gray-100"></div>
                        <div className="w-20 h-5 rounded-full bg-gray-100"></div>
                      </div>
                      <div className="space-y-3">
                        <div className="w-1/3 h-3 bg-gray-100 rounded"></div>
                        <div className="w-full h-8 bg-gray-100 rounded"></div>
                        <div className="w-full h-10 mt-2 bg-gray-100 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : dynamicSchemes && dynamicSchemes.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-100 shadow-sm">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No Schemes Found</h3>
                <p className="text-gray-500">We couldn't find any specific schemes matching your filters. Try adjusting your criteria.</p>
                <button onClick={handleResetFilters} className="mt-6 px-6 py-2 bg-blue-50 text-[#003366] font-semibold rounded-lg hover:bg-blue-100 transition-colors">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {(dynamicSchemes || schemes).map(scheme => (
                  <div key={scheme.id} onClick={() => onQuickView(scheme.title)}>
                    <SchemeCard {...scheme} quickViewText={lang.quickView} />
                  </div>
                ))}
              </div>
            )}
          </main>

        </div>
      </section>
    </div>
  );
}
