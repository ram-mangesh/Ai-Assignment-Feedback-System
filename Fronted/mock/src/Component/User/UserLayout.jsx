import UserNavbar from "./Component/UserNavbar";
import UserSidebar from "./Component/UserSidebar";

const UserLayout = ({ children }) => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Playfair+Display:wght@700;900&display=swap');
        .ep-layout {
          min-height: 100vh;
          background: #080e1a;
          color: #e8edf5;
          font-family: 'DM Sans', sans-serif;
        }
        .ep-layout::before {
          content: '';
          position: fixed; inset: 0; z-index: 0;
          opacity: 0.018; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px;
        }
        .ep-layout-body { display: flex; position: relative; z-index: 1; }
        .ep-main { flex: 1; padding: 28px 32px; min-height: calc(100vh - 64px); overflow-x: hidden; }
        @media (max-width: 768px) { .ep-main { padding: 20px 16px; } }
      `}</style>
      <div className="ep-layout">
        <UserNavbar />
        <div className="ep-layout-body">
          <UserSidebar />
          <main className="ep-main">{children}</main>
        </div>
      </div>
    </>
  );
};

export default UserLayout;
