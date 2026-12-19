interface DashboardHeaderProps {
  title: string;
  userName: string;
}

function DashboardHeader({ title, userName }: DashboardHeaderProps) {
  return (
    <header className="dashboard-topbar">
      <div>
        <span className="section-label">YOUR LEARNING SPACE</span>
        <h2>{title}</h2>
      </div>

      <span className="guest-badge">● {userName}</span>
    </header>
  );
}

export default DashboardHeader;
