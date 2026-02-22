import { useState, useEffect } from "react";
import { GuideNavigation } from "./components/GuideNavigation";
import { benefitsGuide, GuidePage, getAllPages } from "./data";

export const App = () => {
  const allPages = getAllPages(benefitsGuide);
  const [currentPage, setCurrentPage] = useState<GuidePage>(allPages[0]);
  const [viewedPageIds, setViewedPageIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setViewedPageIds((prev) => new Set([...prev, currentPage.id]));
  }, [currentPage.id]);

  const handleNavigate = (page: GuidePage) => {
    setCurrentPage(page);
  };

  return (
    <div className="app" style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: "280px", borderRight: "1px solid #e0e0e0", padding: "16px" }}>
        <GuideNavigation
          guide={benefitsGuide}
          currentPageId={currentPage.id}
          viewedPageIds={viewedPageIds}
          onNavigate={handleNavigate}
          setViewedPageIds={setViewedPageIds}
        />
      </aside>

      <main style={{ flex: 1, padding: "32px" }}>
        <h1>{currentPage.title}</h1>
        <p style={{ color: "#666" }}>Page content would be rendered here...</p>
        <p>
          <strong>Current page ID:</strong> {currentPage.id}
        </p>
        <p>
          <strong>Viewed pages:</strong> {viewedPageIds.size} of {allPages.length}
        </p>
      </main>
    </div>
  );
};
