
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  CheckSquare,
  ArrowUpRight,
  ArrowRight,
  FolderKanban,
  Users,
  ShieldCheck,
  ClipboardList,
  Activity,
  BarChart3,
  Clock,
  Github,
  Linkedin
} from "lucide-react";
import "./LandingPage.css";

const features = [
  {
    number: "01",
    icon: FolderKanban,
    title: "Projects, in perspective.",
    description:
      "Bring every project, milestone and moving piece into one organized workspace."
  },
  {
    number: "02",
    icon: Users,
    title: "Better work, together.",
    description:
      "Keep your team connected with clear ownership and project-based collaboration."
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Access with intention.",
    description:
      "Role-based permissions keep administrative controls and member workspaces separate."
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Every task has a place.",
    description:
      "Assign responsibilities, set priorities and give every task a clear deadline."
  },
  {
    number: "05",
    icon: Activity,
    title: "Progress you can see.",
    description:
      "Follow work from its first update to completion, without chasing status reports."
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Clarity through data.",
    description:
      "Understand project health, task distribution and team progress at a glance."
  },
  {
    number: "07",
    icon: Clock,
    title: "Deadlines stay visible.",
    description:
      "Identify overdue work early and help your team stay accountable."
  }
];

const LandingPage = () => {
  const { loginDemo } = useAuth();
  const navigate = useNavigate();

  const enterDemo = () => {
    loginDemo();
    navigate("/dashboard");
  };

  return (
    <main className="workflow">

      {/* NAVIGATION */}
      <nav className="wf-nav">
        <Link to="/" className="wf-brand">
          <span className="wf-brand-icon">
            <CheckSquare size={19} strokeWidth={2.2} />
          </span>
          <span>workflow</span>
        </Link>

        <div className="wf-nav-center">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="wf-nav-actions">
          <Link to="/login" className="wf-login">Log in</Link>
          <Link to="/signup" className="wf-nav-cta">
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="wf-hero">
        <div className="wf-hero-inner">

          <div className="wf-hero-copy">
            <div className="wf-eyebrow">
              <span className="wf-eyebrow-dot" />
              A BETTER WAY TO WORK
            </div>

            <h1>
              Good work
              <br />
              starts with
              <br />
              <span>clarity.</span>
            </h1>

            <p className="wf-hero-description">
              Projects, people and priorities.
              Everything your team needs to move forward,
              thoughtfully brought together.
            </p>

            <div className="wf-hero-buttons">
              <Link to="/signup" className="wf-primary-button">
                Get started <ArrowUpRight size={17} />
              </Link>

              <Link to="/login" className="wf-text-button">
                Already have an account? Log in
              </Link>

              <button type="button" className="wf-text-button wf-demo-button" onClick={enterDemo}>
                Explore the demo dashboard <ArrowRight size={14} />
              </button>
            </div>

            <div className="wf-hero-note">
              <ShieldCheck size={16} />
              Built for focused, secure teamwork.
            </div>
          </div>

          {/* PRODUCT PREVIEW */}
          <div className="wf-preview-wrap">
            <div className="wf-preview-label">
              <span>YOUR WORKSPACE</span>
              <span>01 / OVERVIEW</span>
            </div>

            <div className="wf-dashboard">

              <aside className="wf-sidebar">
                <div className="wf-side-brand">
                  <CheckSquare size={17} />
                  <span>workspace</span>
                </div>

                <p className="wf-side-label">WORKSPACE</p>

                <div className="wf-side-item active">
                  <BarChart3 size={15} />
                  Overview
                </div>

                <div className="wf-side-item">
                  <FolderKanban size={15} />
                  Projects
                </div>

                <div className="wf-side-item">
                  <ClipboardList size={15} />
                  My tasks
                </div>

                <div className="wf-side-item">
                  <Users size={15} />
                  Team
                </div>

                <div className="wf-sidebar-bottom">
                  <span className="wf-avatar">A</span>
                  <div>
                    <strong>Administrator</strong>
                    <small>Workspace owner</small>
                  </div>
                </div>
              </aside>

              <div className="wf-dash-main">
                <div className="wf-dash-top">
                  <div>
                    <span>MONDAY, WORKSPACE</span>
                    <h3>Overview</h3>
                  </div>
                  <div className="wf-dash-profile">A</div>
                </div>

                <div className="wf-welcome">
                  <div>
                    <h4>Good to see you.</h4>
                    <p>Here's what's happening with your work.</p>
                  </div>
                </div>

                <div className="wf-metrics">
                  <div>
                    <span>Projects</span>
                    <strong>12</strong>
                    <small>Across your workspace</small>
                  </div>
                  <div>
                    <span>Total tasks</span>
                    <strong>34</strong>
                    <small>Assigned and tracked</small>
                  </div>
                  <div>
                    <span>Completed</span>
                    <strong>78%</strong>
                    <small>Overall progress</small>
                  </div>
                </div>

                <div className="wf-project-heading">
                  <strong>Project progress</strong>
                  <span>View all <ArrowRight size={13} /></span>
                </div>

                <div className="wf-project">
                  <div className="wf-project-top">
                    <div>
                      <strong>Website redesign</strong>
                      <small>Design & Development</small>
                    </div>
                    <span>78%</span>
                  </div>
                  <div className="wf-progress">
                    <span style={{ width: "78%" }} />
                  </div>
                </div>

                <div className="wf-project">
                  <div className="wf-project-top">
                    <div>
                      <strong>Mobile application</strong>
                      <small>Product Development</small>
                    </div>
                    <span>52%</span>
                  </div>
                  <div className="wf-progress">
                    <span style={{ width: "52%" }} />
                  </div>
                </div>

                <div className="wf-task-summary">
                  <span>RECENT ACTIVITY</span>
                  <div>
                    <i className="wf-status green" />
                    <p>Design review completed</p>
                    <small>Today</small>
                  </div>
                  <div>
                    <i className="wf-status orange" />
                    <p>Development in progress</p>
                    <small>Today</small>
                  </div>
                  <div>
                    <i className="wf-status blue" />
                    <p>New task assigned</p>
                    <small>Yesterday</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="wf-preview-caption">
              <span>A clearer view of everything that matters.</span>
              <span>WORKFLOW / 2027</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="wf-statement" id="about">
        <div className="wf-section-index">01 — THE IDEA</div>
        <div className="wf-statement-content">
          <p>
            Less time figuring out what's happening.
            More time making things happen.
          </p>
          <span>
            WorkFlow gives your team a shared space to organize
            responsibilities, manage projects and keep the bigger
            picture in sight.
          </span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="wf-features" id="features">
        <div className="wf-section-top">
          <div>
            <div className="wf-section-index">02 — CAPABILITIES</div>
            <h2>
              Everything in place.
              <br />
              <span>Nothing in the way.</span>
            </h2>
          </div>
          <p>
            A thoughtful set of tools for the everyday
            work of getting things done.
          </p>
        </div>

        <div className="wf-feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="wf-feature" key={feature.number}>
                <div className="wf-feature-top">
                  <span>{feature.number}</span>
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="wf-feature-line" />
              </article>
            );
          })}
        </div>
      </section>

      {/* ROLES */}
      <section className="wf-roles">
        <div className="wf-section-index">03 — BUILT FOR TEAMS</div>

        <div className="wf-roles-layout">
          <div className="wf-roles-copy">
            <h2>
              Everyone has
              <br />
              their own role.
              <br />
              <span>One shared goal.</span>
            </h2>
            <p>
              Great collaboration starts with knowing what
              you own and having the right access to do it.
            </p>
          </div>

          <div className="wf-role-list">
            <div className="wf-role">
              <span className="wf-role-number">01</span>
              <div>
                <h3>For administrators</h3>
                <p>
                  Manage projects, invite members, assign tasks
                  and oversee the complete workspace.
                </p>
                <ul>
                  <li>Complete project management</li>
                  <li>Team and member management</li>
                  <li>Workspace-wide analytics</li>
                </ul>
              </div>
            </div>

            <div className="wf-role">
              <span className="wf-role-number">02</span>
              <div>
                <h3>For team members</h3>
                <p>
                  Focus on assigned projects, manage your
                  responsibilities and keep work moving.
                </p>
                <ul>
                  <li>Assigned project visibility</li>
                  <li>Personal task management</li>
                  <li>Task status updates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="wf-process" id="how-it-works">
        <div className="wf-section-index">04 — THE WORKFLOW</div>

        <h2>
          Simple by design.
          <br />
          <span>Effective by nature.</span>
        </h2>

        <div className="wf-process-grid">
          {[
            ["01", "Create", "Give your project a clear direction and a place to begin."],
            ["02", "Connect", "Bring the right people into the right projects."],
            ["03", "Assign", "Turn goals into tasks with ownership and deadlines."],
            ["04", "Progress", "Track updates, completion and the bigger picture."]
          ].map(([number, title, description]) => (
            <div className="wf-process-item" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wf-final">
        <div className="wf-final-inner">
          <div className="wf-section-index">05 — YOUR NEXT STEP</div>

          <h2>
            Make room
            <br />
            for <span>great work.</span>
          </h2>

          <p>
            Bring your projects and your people together.
            A better workflow starts here.
          </p>

          <Link to="/signup" className="wf-primary-button">
            Get started with WorkFlow
            <ArrowUpRight size={17} />
          </Link>
          <button type="button" className="wf-text-button wf-demo-button" onClick={enterDemo}>
            Or explore the demo dashboard <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="wf-footer">
        <div className="wf-footer-top">
          <Link to="/" className="wf-brand">
            <span className="wf-brand-icon">
              <CheckSquare size={19} />
            </span>
            <span>workflow</span>
          </Link>

          <p>Thoughtful work. Better together.</p>

          <div className="wf-socials">
            <a href="https://www.linkedin.com/in/akhilesh2022"
               target="_blank" rel="noopener noreferrer"
               aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>
            <a href="http://github.com/akhilesh-2024"
               target="_blank" rel="noopener noreferrer"
               aria-label="GitHub">
              <Github size={19} />
            </a>
          </div>
        </div>

        <div className="wf-footer-bottom">
          <span>© 2027 WorkFlow. All rights reserved.</span>
          <span>Designed for better work.</span>
        </div>
      </footer>

    </main>
  );
};

export default LandingPage;
