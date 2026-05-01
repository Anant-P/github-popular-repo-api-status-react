// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {repoDetails} = props
  const {name, avatarUrl, starsCount, forksCount, issuesCount} = repoDetails
  return (
    <li className="list-item">
      <div className="avatar-img-box">
        <img className="avatar-img" src={avatarUrl} alt={name} />
      </div>

      <h1 className="name-heading">{name}</h1>
      <div className="count-box">
        <img
          className="icon-img"
          alt="stars"
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
        />
        <p>{starsCount} stars</p>
      </div>
      <div className="count-box">
        <img
          className="icon-img"
          alt="forks"
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
        />
        <p>{forksCount} forks</p>
      </div>
      <div className="count-box">
        <img
          className="icon-img"
          alt="open issues"
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
        />
        <p>{issuesCount} issues</p>
      </div>
    </li>
  )
}

export default RepositoryItem
