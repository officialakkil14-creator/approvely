import React from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  FolderOpen,
  CheckCircle,
  Clock,
  MessageSquare,
  Plus,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  FileText,
  MoreHorizontal,
} from "lucide-react";
import "./style.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">A</span>
          APPROVELY
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          <a className="active"><LayoutDashboard size={19} /> Dashboard</a>
          <a><FolderOpen size={19} /> Projects</a>
          <a><CheckCircle size={19} /> Approvals</a>
          <a><MessageSquare size={19} /> Feedback</a>
        </nav>

        <div className="sidebar-bottom">
          <a><Settings size={19} /> Settings</a>
          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Sam Wilson</strong>
              <small>Free Plan</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Good evening, Sam</h1>
            <p>Here's what's happening with your projects today.</p>
          </div>

          <div className="header-actions">
            <button className="icon-button"><Search size={19} /></button>
            <button className="icon-button"><Bell size={19} /></button>
            <button className="primary-button">
              <Plus size={18} /> New Project
            </button>
          </div>
        </header>

        <section className="stats">
          <Stat title="Awaiting Review" value="2" icon={<Clock />} color="blue" />
          <Stat title="Changes Requested" value="1" icon={<MessageSquare />} color="purple" />
          <Stat title="Approved" value="2" icon={<CheckCircle />} color="green" />
          <Stat title="Drafts" value="1" icon={<FileText />} color="orange" />
        </section>

        <section className="projects-section">
          <div className="section-heading">
            <div>
              <h2>Recent Projects</h2>
              <p>Manage your client work and approvals.</p>
            </div>
            <button className="text-button">View all <ArrowUpRight size={16} /></button>
          </div>

          <div className="project-list">
            <Project
              name="Aurora Coffee Rebrand"
              type="Brand Identity"
              status="Awaiting Review"
              color="blue"
            />
            <Project
              name="Nimbus Launch Film"
              type="Video Production"
              status="Changes Requested"
              color="purple"
            />
            <Project
              name="Bloom Festival Poster"
              type="Graphic Design"
              status="Approved"
              color="green"
            />
          </div>
        </section>

        <section className="bottom-grid">
          <div className="panel">
            <h2>Recent Activity</h2>
            <div className="activity">
              <div className="activity-dot green-dot" />
              <div>
                <strong>Project approved</strong>
                <p>Bloom Festival Poster · 2 hours ago</p>
              </div>
            </div>
            <div className="activity">
              <div className="activity-dot purple-dot" />
              <div>
                <strong>New feedback received</strong>
                <p>Nimbus Launch Film · 4 hours ago</p>
              </div>
            </div>
          </div>

          <div className="panel upgrade">
            <div className="upgrade-icon">✦</div>
            <h2>Upgrade your workflow</h2>
            <p>Unlock more projects and keep your clients moving.</p>
            <button className="primary-button">Explore Pro</button>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ title, value, icon, color }: any) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function Project({ name, type, status, color }: any) {
  return (
    <div className="project-row">
      <div className="project-file"><FileText size={21} /></div>
      <div className="project-info">
        <strong>{name}</strong>
        <small>{type}</small>
      </div>
      <span className={`status ${color}`}>{status}</span>
      <button className="icon-button"><MoreHorizontal size={19} /></button>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
