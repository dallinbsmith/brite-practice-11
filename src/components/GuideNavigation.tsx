import { Guide, GuidePage } from "../data";
import { useState, type Dispatch, type SetStateAction } from "react";

type GuideNavigationProps = {
  guide: Guide;
  currentPageId: string;
  viewedPageIds: Set<string>;
  setViewedPageIds: Dispatch<SetStateAction<Set<string>>>;
  onNavigate: (page: GuidePage) => void;
};

export const GuideNavigation = ({
  guide,
  currentPageId,
  viewedPageIds,
  setViewedPageIds,
  onNavigate,
}: GuideNavigationProps) => {
  const { logoUrl, title, companyName, sections } = guide;
  const [expandedSectionIds, setExpandedSectionIds] = useState<Set<string>>(
    () => new Set(sections.map((s) => s.id))
  );

  const isPageViewed = (pageId: string): boolean => viewedPageIds.has(pageId);
  const isPageCurrent = (pageId: string): boolean => pageId === currentPageId;
  const isSectionExpanded = (sectionId: string): boolean =>
    expandedSectionIds.has(sectionId);

  const toggleSection = (sectionId: string) => {
    setExpandedSectionIds((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  const handleNavigate = (e: React.MouseEvent, page: GuidePage) => {
    e.preventDefault();
    setViewedPageIds((prev) => new Set([...prev, page.id]));
    onNavigate(page);
  };

  return (
    <nav className="guide-navigation">
      <div className="progress-section">
          <div className="progress-indicator">
            {logoUrl && <img src={logoUrl} alt={companyName} className="company-logo" />}
            {title && <h2 className="panel-title">{title}</h2>}
            <p>{viewedPageIds.size} of {sections.flatMap(({pages}) => pages).length} pages viewed</p>
            <progress value={viewedPageIds.size} max={sections.flatMap(({pages}) => pages).length} />
          </div>
        </div>

        <div className="sections-list">
          {sections.map(({id, title: sectionTitle, icon, pages}) => (
            <div key={id} className="section-container">
              <button
                type="button"
                className="section-title flex w-full items-center gap-2 text-left"
                onClick={() => toggleSection(id)}
                aria-expanded={isSectionExpanded(id)}
                aria-controls={`section-${id}`}
              >
                <span
                  className={`chevron transition-transform ${isSectionExpanded(id) ? "rotate-90" : ""}`}
                  aria-hidden
                >
                  ▶
                </span>
                {icon && <span className="icon">{icon}</span>}
                <span>{sectionTitle}</span>
              </button>
              <div
                id={`section-${id}`}
                role="region"
                className="grid transition-[grid-template-rows] duration-200 ease-out"
                style={{
                  gridTemplateRows: isSectionExpanded(id) ? "1fr" : "0fr",
                }}
              >
                <div className="min-h-0 overflow-hidden">
                  <ul className="section-pages pt-1 pb-2">
                    {pages.map((page) => (
                      <li key={page.id}>
                        {icon && <span className="icon">{icon}</span>}
                        <a
                          className={`page-link ${isPageCurrent(page.id) ? "current-page" : ""} ${isPageViewed(page.id) ? "viewed-page" : ""}`}
                          href={page.slug}
                          onClick={(e) => handleNavigate(e, page)}
                        >
                          {page.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
      </div>
    </nav>
  );
};
