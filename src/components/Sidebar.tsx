interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onExit: () => void;
  userName: string;
  userEmail: string;
}

const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "My Courses", icon: "▤" },
  { name: "Practice", icon: "✎" },
  { name: "Vocabulary", icon: "文" },
  { name: "My Progress", icon: "↗" },
];

function Sidebar({
  activeTab,
  onTabChange,
  onExit,
  userName,
  userEmail,
}: SidebarProps) {
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <aside className="dashboard-sidebar">
      <a
        className="brand"
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onTabChange("Dashboard");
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
          <div className="guest-avatar">{initials || "L"}</div>

          <div>
            <strong>{userName}</strong>
            <small>{userEmail}</small>
          </div>
        </div>

        <button className="dashboard-exit" onClick={onExit}>
          ↗ Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
