// Componente que recibe y muestra props.
function ProfileCard({ name, role, avatar, bio }) {
  return (
    <section className="profile-card">
      <div className="profile-card__avatar" aria-hidden="true">
        {avatar}
      </div>
      <div className="profile-card__info">
        <h2 className="profile-card__name">{name}</h2>
        <p className="profile-card__role">{role}</p>
        <p className="profile-card__bio">{bio}</p>
      </div>
    </section>
  )
}

export default ProfileCard
