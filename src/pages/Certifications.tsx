import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { CertificateCard } from '../components/CertificateCard';
import { CertificateModal } from '../components/CertificateModal';
import { certificatesData } from '../data/portfolioData';
import { CertificateItem } from '../types';

export const Certifications: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificatesData.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  const filteredCertificates = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return certificatesData.filter((cert) => {
      const matchesCategory = activeCategory === 'All' || cert.category === activeCategory;
      const matchesQuery =
        !query ||
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        cert.category.toLowerCase().includes(query) ||
        cert.description.toLowerCase().includes(query) ||
        cert.topics.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <SectionHeading
          kicker="Certifications"
          title="Courses & Credentials"
          subtitle={`${certificatesData.length} verified certificates completed through Cisco Networking Academy.`}
        />

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#F0DCCE]">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#594E48] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certificates..."
              aria-label="Search certificates"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-full text-sm bg-white text-[#181615] border border-[#E6CBB9] placeholder-[#7B6D65] focus:border-[#C24D2B] focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by subject"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#181615] text-white'
                      : 'bg-[#FCEFE6] text-[#181615] border border-[#F0DCCE] hover:bg-[#FDE7DC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCertificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onView={setSelectedCertificate}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 px-6 rounded-2xl border border-[#F0DCCE] bg-white text-center space-y-3">
            <h2 className="text-xl font-bold text-[#181615]">
              No matching certificates
            </h2>
            <p className="text-sm text-[#594E48]">
              Try a different keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2 rounded-full text-sm font-semibold bg-[#181615] text-white hover:bg-[#C24D2B] transition-colors cursor-pointer"
            >
              Show all 4 certificates
            </button>
          </div>
        )}

        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      </div>
    </PageTransition>
  );
};
