import { useState } from "react";
import { Heading } from "./UI";
import { useApp } from "../store";
export default function ProfileChooser({ mode, onMode }) {
  const { data, profiles, addProfile, selectProfile, notify } = useApp();
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [error, setError] = useState("");
  const creating = mode === "new" || profiles.length === 0;
  function enter(profile) {
    selectProfile(profile.email);
    onMode("");
    notify("Welcome back, " + profile.name + ".");
  }
  function submit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Enter your name to continue.");
      return;
    }
    if (!addProfile(name, email)) {
      setError(
        "A profile already uses this email. Choose it from Saved profiles.",
      );
      return;
    }
    onMode("");
    notify("Your student profile is ready.");
  }
  return (
    <div className="wrap section narrow">
      <Heading
        tag="Student profiles"
        title={
          creating ? "Create a student profile." : "Choose your study space."
        }
      >
        Demo profiles are saved in this browser. Anyone using this browser can
        open a saved profile.
      </Heading>
      {creating ? (
        <form className="panel formGrid" onSubmit={submit}>
          <label>
            Your name
            <input
              autoComplete="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              autoComplete="email"
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {!data.profile && (
            <small>
              Any practice completed as a guest will move into your new profile.
            </small>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="actions">
            <button className="button">Create profile</button>
            {!!profiles.length && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setError("");
                  onMode("switch");
                }}
              >
                Saved profiles
              </button>
            )}
          </div>
        </form>
      ) : (
        <section className="panel">
          <h2>Saved profiles</h2>
          <ul className="profileList">
            {profiles.map((profile) => (
              <li key={profile.email}>
                <button className="rowLink" onClick={() => enter(profile)}>
                  <span>
                    <b>{profile.name}</b>
                    <small>{profile.email}</small>
                  </span>
                  <span>
                    {profile.email === data.profile?.email
                      ? "Current profile"
                      : "Open profile"}{" "}
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button className="button" onClick={() => onMode("new")}>
            New profile
          </button>
        </section>
      )}
      {data.profile && (
        <button className="secondary loadMore" onClick={() => onMode("")}>
          Back to my dashboard
        </button>
      )}
    </div>
  );
}
