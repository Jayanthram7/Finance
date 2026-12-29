import React from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import type { ChapterItem, ModuleItem, ProgressMap } from '../types/cms';

interface ChapterSidebarProps {
  moduleItem: ModuleItem;
  chapters: ChapterItem[];
  activeSlug: string;
  progress: ProgressMap;
  passedCount: number;
  percentage: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  moduleItem,
  chapters,
  activeSlug,
  progress,
  passedCount,
  percentage,
  isMobileOpen,
  onCloseMobile,
}) => {
  const sidebarBody = (
    <div className="sidebar-inner">
      <div className="sidebar-head">
        <div>
          <Link
            to={moduleItem.route ?? '/module-1'}
            className="sidebar-module-link"
            onClick={onCloseMobile}
          >
            ← Module {moduleItem.number} Overview
          </Link>
          <p className="sidebar-title">{moduleItem.title}</p>
        </div>
        <button
          type="button"
          className="sidebar-close-btn"
          aria-label="Close chapters drawer"
          onClick={onCloseMobile}
        >
          <X size={19} />
        </button>
      </div>

      <div className="sidebar-progress">
        <div className="sidebar-progress-meta">
          <span className="mono-micro">
            {passedCount} of {chapters.length} quizzes passed
          </span>
          <span className="mono-micro sidebar-pct">{percentage}%</span>
        </div>
        <div className="mini-progress-track">
          <div className="mini-progress-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <nav aria-label={`Module ${moduleItem.number} Chapters`} className="sidebar-list" data-lenis-prevent>
        {chapters.map((ch) => {
          const isActive = ch.slug === activeSlug;
          const status = progress[ch.slug];
          const passed = Boolean(status?.passed);

          return (
            <Link
              key={ch.id}
              to={`/chapters/${ch.slug}`}
              onClick={onCloseMobile}
              aria-current={isActive ? 'page' : undefined}
              className={`sidebar-item ${isActive ? 'is-active' : ''} ${
                passed ? 'is-passed' : ''
              }`}
            >
              <span className="sidebar-num mono-micro">
                {passed ? (
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                ) : (
                  String(ch.number).padStart(2, '0')
                )}
              </span>
              <span className="sidebar-item-title">{ch.title}</span>
              {passed && (
                <span className="sr-only">(Quiz passed)</span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="chapter-sidebar-desktop">{sidebarBody}</aside>

      {isMobileOpen && (
        <div className="sidebar-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Chapter navigation">
          <div className="sidebar-drawer-overlay" onClick={onCloseMobile} />
          <aside className="chapter-sidebar-mobile">{sidebarBody}</aside>
        </div>
      )}
    </>
  );
};
