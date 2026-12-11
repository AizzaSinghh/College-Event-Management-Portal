import { Fragment, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { usePortal } from "../context/PortalContext.jsx";

const PROFILE_KEY = "cp_profiles";
const avatarColors = ["navy", "coral", "olive", "plum"];
const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const categories = ["Technical", "Cultural", "Creative", "Social", "Sports"];

const interests = [
  ["int-tech", "Tech & Hackathons"],
  ["int-cultural", "Cultural & Fests"],
  ["int-sports", "Sports"],
  ["int-literary", "Literary & Debate"],
  ["int-volunteer", "Volunteering"],
  ["int-music", "Music"],
];

const studentNotifications = [
  ["New Events", "Get notified when a new event matching your interests is posted."],
  ["Registration Reminders", "Remind me before a deadline for something I've registered for."],
  ["Club Updates", "Updates from clubs I'm a member of."],
];

const organizerNotifications = [
  ["New Registrations", "Get notified when a student registers for your event."],
  ["Membership Requests", "Notify me when someone requests to join the club."],
  ["Weekly Summary", "A weekly digest of registrations and club activity."],
];

function readProfiles() {
  const profiles = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "{}");

  if (!profiles || typeof profiles !== "object" || Array.isArray(profiles)) {
    throw new Error("Profile data could not be read.");
  }

  return profiles;
}

export function getDashboardIdentity(user) {
  let profile;

  try {
    profile = readProfiles()[user.email];
  } catch {
    profile = null;
  }

  const isOrganizer = user.role === "organizer";
  const savedName = isOrganizer ? profile?.clubname : profile?.fullname;
  const accountName = isOrganizer ? user.orgName?.trim() : user.name?.trim();
  const displayName =
    (typeof savedName === "string" ? savedName.trim() : "") ||
    accountName ||
    user.name?.trim() ||
    user.email;

  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  const backgrounds = {
    navy: "#4A5B6E",
    coral: "#C2604F",
    olive: "#5C6B3F",
    plum: "#7A4A5E",
  };

  const avatarStyle = avatarColors.includes(profile?.avatar)
    ? { background: backgrounds[profile.avatar], color: "#fff" }
    : undefined;

  return { displayName, initials, avatarStyle };
}

function Field({ id, label, value, onChange, options, multiline, ...inputProps }) {
  const fieldProps = {
    id,
    name: id,
    value: value ?? "",
    onChange: (event) => onChange(id, event.target.value),
  };

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...fieldProps}>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : multiline ? (
        <textarea {...fieldProps} rows={3} />
      ) : (
        <input {...fieldProps} {...inputProps} />
      )}
    </div>
  );
}

function ProfileForm({ user }) {
  const { theme, toggleTheme } = usePortal();
  const isOrganizer = user.role === "organizer";
  const nameKey = isOrganizer ? "clubname" : "fullname";
  const dashboardPath = `/dashboard-${user.role}`;
  const notifications = isOrganizer ? organizerNotifications : studentNotifications;

  const [draft, setDraft] = useState(() => {
    const defaults = {
      fullname: user.name || "",
      clubname: user.orgName || user.name || "",
      year: "2nd Year",
      category: "Technical",
      "contact-email": user.email,
      avatar: isOrganizer ? "coral" : "navy",
      interests: isOrganizer ? [] : ["int-tech", "int-cultural", "int-music"],
      notifs: [true, true, false],
    };

    try {
      return { ...defaults, ...readProfiles()[user.email] };
    } catch {
      return defaults;
    }
  });
  const [status, setStatus] = useState({ type: "", text: "" });

  const avatar = avatarColors.includes(draft.avatar) ? draft.avatar : "navy";
  const selectedInterests = Array.isArray(draft.interests) ? draft.interests : [];
  const initials = (draft[nameKey]?.trim() || user.email)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  function updateField(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    setStatus({ type: "", text: "" });
  }

  function toggleInterest(id) {
    const next = selectedInterests.includes(id)
      ? selectedInterests.filter((interest) => interest !== id)
      : [...selectedInterests, id];

    updateField("interests", next);
  }

  function handleSave(event) {
    event.preventDefault();

    const name = draft[nameKey].trim();
    if (name.length < 2) {
      setStatus({ type: "error", text: "Enter a name with at least two characters." });
      return;
    }

    try {
      const profiles = readProfiles();
      const profile = { ...draft, [nameKey]: name, avatar };

      localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify({ ...profiles, [user.email]: profile }),
      );
      setDraft(profile);
      setStatus({ type: "success", text: "Profile saved." });
    } catch {
      setStatus({ type: "error", text: "Could not save your profile. Please try again." });
    }
  }

  const field = (id, label, props = {}) => (
    <Field id={id} label={label} value={draft[id]} onChange={updateField} {...props} />
  );

  return (
    <main className="grid-bg">
      <header className="profile-hero">
        <span className="section-label">Account Settings</span>
        <h1>Customize Your Profile</h1>
        <p>
          {isOrganizer
            ? "Update how your club appears on CampusPulse and how the portal works for you."
            : "Update how you appear on CampusPulse and how the portal works for you."}
        </p>
      </header>

      <form className="profile-layout" onSubmit={handleSave}>
        <section className="profile-card">
          <h2>Your Avatar</h2>
          <p className="profile-card-sub">
            {isOrganizer
              ? "Pick a color for your club's initials avatar."
              : "Pick a color for your initials avatar."}
          </p>

          <div className="avatar-preview-row">
            <span className={`avatar-initials avatar-preview avatar-${avatar}`} id="avatar-preview">
              {initials}
            </span>
          </div>

          {avatarColors.map((color) => (
            <input
              key={color}
              type="radio"
              id={`avatar-${color}`}
              name="avatar-color"
              className="avatar-radio"
              checked={avatar === color}
              onChange={() => updateField("avatar", color)}
            />
          ))}

          <div className="avatar-swatches">
            {avatarColors.map((color) => (
              <label
                key={color}
                htmlFor={`avatar-${color}`}
                className={`avatar-swatch avatar-swatch-${color}`}
                aria-label={color}
              />
            ))}
          </div>
        </section>

        <section className="profile-card">
          <h2>{isOrganizer ? "Club Info" : "Personal Info"}</h2>

          <div className="profile-form">
            {field(nameKey, isOrganizer ? "Club Name" : "Full Name", { required: true })}
            <div className="form-row">
              {isOrganizer ? field("category", "Category", { options: categories }) : field("year", "Year", { options: years })}
              {isOrganizer ? field("founded", "Founded") : field("branch", "Branch")}
            </div>
            {field("bio", isOrganizer ? "Club Description" : "Short Bio", { multiline: true })}

            {isOrganizer && (
              <div className="form-row">
                {field("contact-email", "Contact Email", { type: "email" })}
                {field("location", "Meeting Location")}
              </div>
            )}
          </div>
        </section>

        {isOrganizer ? (
          <section className="profile-card">
            <h2>Social Links</h2>
            <p className="profile-card-sub">Help students find your club online.</p>
            <div className="profile-form">
              {field("instagram", "Instagram", { placeholder: "@yourclub" })}
              {field("linkedin", "LinkedIn", { placeholder: "linkedin.com/company/yourclub" })}
            </div>
          </section>
        ) : (
          <section className="profile-card">
            <h2>Your Interests</h2>
            <p className="profile-card-sub">
              Select what you'd like to see more of on your homepage.
            </p>
            <div className="interest-chips">
              {interests.map(([id, label]) => (
                <Fragment key={id}>
                  <input
                    type="checkbox"
                    id={id}
                    className="interest-checkbox"
                    checked={selectedInterests.includes(id)}
                    onChange={() => toggleInterest(id)}
                  />
                  <label htmlFor={id} className="interest-chip">{label}</label>
                </Fragment>
              ))}
            </div>
          </section>
        )}

        <section className="profile-card">
          <h2>Appearance</h2>
          <div className="settings-row">
            <div>
              <h3>Dark Mode</h3>
              <p>Switch between light and dark across CampusPulse.</p>
            </div>
            <div className="theme-toggle">
              <input
                type="checkbox"
                id="theme-switch"
                className="theme-checkbox"
                checked={theme === "dark"}
                onChange={toggleTheme}
                aria-label="Dark Mode"
              />
              <label htmlFor="theme-switch" className="theme-label">
                <svg className="icon-sun" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
                <svg className="icon-moon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              </label>
            </div>
          </div>
        </section>

        <section className="profile-card">
          <h2>Notifications</h2>
          {notifications.map(([title, description], index) => (
            <div className="settings-row settings-row-toggle" key={title}>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <input
                type="checkbox"
                className="switch-checkbox"
                aria-label={title}
                checked={Boolean(draft.notifs?.[index])}
                onChange={(event) => {
                  const checked = event.target.checked;
                  updateField(
                    "notifs",
                    notifications.map((_, position) =>
                      position === index ? checked : Boolean(draft.notifs?.[position]),
                    ),
                  );
                }}
              />
            </div>
          ))}
        </section>

        <div className="profile-actions">
          <Link to={dashboardPath} className="btn btn-ghost">Back to Dashboard</Link>
          <button type="submit" className="btn-pill profile-save">Save Changes</button>
          {status.text && (
            <p className={`form-status ${status.type}`} role="status">{status.text}</p>
          )}
        </div>
      </form>
    </main>
  );
}

export default function ProfilePage({ role }) {
  const { user } = usePortal();

  if (!user) return <Navigate to="/signin" replace />;
  if (user.role !== role) return <Navigate to={`/dashboard-${user.role}`} replace />;

  return <ProfileForm key={`${user.role}:${user.email}`} user={user} />;
}