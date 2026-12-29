import React, { useState, useCallback } from 'react';
import { useDiagramStore, COMPONENT_LIBRARY } from '../../store';
import { getIconComponent } from '../nodes/iconMap';
import { SearchIcon, ChevronDownIcon, ChevronRightIcon, CloseIcon } from '../../icons/toolbar';

const Sidebar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(COMPONENT_LIBRARY.map((c) => c.category))
  );
  const sidebarOpen = useDiagramStore((s) => s.sidebarOpen);
  const setSidebarOpen = useDiagramStore((s) => s.setSidebarOpen);

  const toggleCategory = useCallback((category: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  }, []);

  const onDragStart = useCallback(
    (event: React.DragEvent, item: { label: string; icon: string }) => {
      event.dataTransfer.setData('application/reactflow-type', 'systemNode');
      event.dataTransfer.setData('application/reactflow-label', item.label);
      event.dataTransfer.setData('application/reactflow-icon', item.icon);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  const onDragStartGroup = useCallback(
    (event: React.DragEvent) => {
      event.dataTransfer.setData('application/reactflow-type', 'groupNode');
      event.dataTransfer.setData('application/reactflow-label', 'Group Container');
      event.dataTransfer.setData('application/reactflow-icon', 'cloudBoundary');
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  const filteredLibrary = COMPONENT_LIBRARY.map((category) => ({
    ...category,
    items: category.items.filter((item) =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.items.length > 0);

  if (!sidebarOpen) {
    return (
      <div className="sidebar-collapsed" onClick={() => setSidebarOpen(true)}>
        <div className="sidebar-collapsed-icon">
          <ChevronRightIcon size={20} />
        </div>
        <span className="sidebar-collapsed-text">Components</span>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Components</h2>
        <button className="sidebar-close" onClick={() => setSidebarOpen(false)} title="Close sidebar">
          <CloseIcon size={18} />
        </button>
      </div>

      <div className="sidebar-search">
        <SearchIcon size={16} />
        <input
          type="text"
          placeholder="Search components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="sidebar-search-input"
        />
      </div>

      <div className="sidebar-content">
        {/* Group Container special item */}
        <div className="sidebar-special-item">
          <div
            className="component-card group-card"
            draggable
            onDragStart={onDragStartGroup}
          >
            <div className="component-card-icon" style={{ color: '#6366F1' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="3" strokeDasharray="4 2" />
                <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="8" stroke="none">GRP</text>
              </svg>
            </div>
            <span className="component-card-label">Group Container</span>
          </div>
        </div>

        {filteredLibrary.map((category) => (
          <div key={category.category} className="sidebar-category">
            <button
              className="category-header"
              onClick={() => toggleCategory(category.category)}
            >
              <span className="category-chevron">
                {expandedCategories.has(category.category) ? (
                  <ChevronDownIcon size={14} />
                ) : (
                  <ChevronRightIcon size={14} />
                )}
              </span>
              <span className="category-name">{category.category}</span>
              <span className="category-count">{category.items.length}</span>
            </button>

            {expandedCategories.has(category.category) && (
              <div className="category-items">
                {category.items.map((item) => {
                  const IconComp = getIconComponent(item.icon);
                  return (
                    <div
                      key={item.id}
                      className="component-card"
                      draggable
                      onDragStart={(e) => onDragStart(e, item)}
                    >
                      <div className="component-card-icon">
                        {IconComp && <IconComp size={20} />}
                      </div>
                      <span className="component-card-label">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
