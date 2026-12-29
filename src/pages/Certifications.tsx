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
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <SectionHeading
          kicker="Certifications"
          title="Courses & Credentials"
          subtitle={`${certificatesData.length} verified certificates completed through Cisco Networking Academy.`}
        />

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFD9CE]">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4B525A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certificates..."
              aria-label="Search certificates"
              className="w-full pl-9 pr-3 py-2 rounded-md text-sm bg-white text-[#1A1D21] border border-[#DFD9CE] placeholder-[#6B7280] focus:border-[#134E4A] focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by subject"
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#134E4A] text-white'
                      : 'bg-[#F2EFE9] text-[#1A1D21] hover:bg-[#E7E1D6]'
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
          <div className="py-12 px-6 rounded-lg border border-[#DFD9CE] bg-white text-center space-y-3">
            <h2 className="font-serif-display text-xl font-medium text-[#1A1D21]">
              No matching certificates
            </h2>
            <p className="text-sm text-[#4B525A]">
              Try a different keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-md text-sm font-medium bg-[#134E4A] text-white hover:bg-[#0D3B38] transition-colors cursor-pointer"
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
