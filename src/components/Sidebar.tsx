interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onExit: () => void;
}

const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "My Courses", icon: "▤" },
  { name: "Practice", icon: "✎" },
  { name: "Vocabulary", icon: "文" },
  { name: "My Progress", icon: "↗" },
];

function Sidebar({ activeTab, onTabChange, onExit }: SidebarProps) {
  return (
    <aside className="dashboard-sidebar">
      <a
        className="brand"
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onExit();
        }}
      >
        <span className="brand-mark">L</span>
        <span>
          LINGOTIVA<span className="brand-dot">.</span>
        </span>
      </a>

      <div className="dashboard-nav-label">LEARNING SPACE</div>

      <nav className="dashboard-navigation">
        {navigation.map((item) => (
          <button
            key={item.name}
            className={`dashboard-nav-item ${
              activeTab === item.name ? "active" : ""
            }`}
            onClick={() => onTabChange(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="guest-profile">
          <div className="guest-avatar">G</div>
          <div>
            <strong>Guest learner</strong>
            <small>Free account</small>
          </div>
        </div>

        <button className="dashboard-exit" onClick={onExit}>
          ← Back to homepage
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
