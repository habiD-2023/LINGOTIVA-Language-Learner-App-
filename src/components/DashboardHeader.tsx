interface DashboardHeaderProps {
  title: string;
}

function DashboardHeader({ title }: DashboardHeaderProps) {
  return (
    <header className="dashboard-topbar">
      <div>
        <span className="section-label">YOUR LEARNING SPACE</span>
        <h2>{title}</h2>
      </div>

      <span className="guest-badge">● Guest mode</span>
    </header>
  );
}

export default DashboardHeader;
