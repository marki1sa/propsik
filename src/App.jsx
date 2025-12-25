import "./App.css";

function UserProfile({ avatar, username, email, isVerified }) {
  return (
    <div className="profile">
      <img src={avatar} alt={username} />
      <div>
        <h3 className="name">
          {username}
          {isVerified ? (
            " 11"
          ) : (
            <span style={{ color: "red" }}> (Не подтвержден)</span>
          )}
        </h3>
      </div>
      <p className="email">{email}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserProfile
        avatar="/dims.jpg"
        username="Димусик"
        email="dims@mail.com"
        isVerified={true}
      />
      <UserProfile
        avatar="/ilya.jpg"
        username="Илюхахахахахахахаха"
        email="ilya@mail.com"
        isVerified={true}
      />
      <UserProfile
        avatar="/minion.jpg"
        username="я и ленка"
        email="we@mail.com"
        isVerified={true}
      />
    </div>
  );
}

export default App;
