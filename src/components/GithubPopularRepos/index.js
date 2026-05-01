import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'

import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

// Write your code here
const apiStatusConstant = {
  inProcessing: 'PROCESSING',
  success: 'SUCCESS',
  failure: 'FAIL',
}

class GithubPopularRepos extends Component {
  state = {
    activeId: languageFiltersData[0].id,
    reposList: [],
    apiStatus: apiStatusConstant.inProcessing,
    isLoading: true,
  }

  changeActiveId = id => {
    this.setState(
      {activeId: id, apiStatus: apiStatusConstant.inProcessing},
      this.getLanguageList,
    )
  }

  componentDidMount = () => {
    this.getLanguageList()
  }

  getLanguageList = async () => {
    const {activeId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeId}`

    const response = await fetch(url)

    if (response.ok === true) {
      const data = await response.json()

      const updatedList = data.popular_repos.map(each => ({
        id: each.id,
        name: each.name,
        avatarUrl: each.avatar_url,
        starsCount: each.stars_count,
        forksCount: each.forks_count,
        issuesCount: each.issues_count,
      }))

      this.setState({
        reposList: updatedList,
        apiStatus: apiStatusConstant.success,
        isLoading: false,
      })
    } else {
      this.setState({apiStatus: apiStatusConstant.failure, isLoading: false})
    }
  }

  renderLoader = () => (
    <Loader
      data-testid="loader"
      type="ThreeDots"
      color="#0284c7"
      height={80}
      width={80}
    />
  )

  renderRepoCards = () => {
    const {reposList} = this.state
    return (
      <ul className="repo-cards">
        {reposList.map(eachItem => (
          <RepositoryItem key={eachItem.id} repoDetails={eachItem} />
        ))}
      </ul>
    )
  }

  renderLoadingFail = () => (
    <div className="fail-view-container">
      <img
        className="fail-img"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1 className="fail-heading">Something Went Wrong</h1>
    </div>
  )

  render() {
    const {activeId, apiStatus, isLoading} = this.state

    const renderContent = () => {
      switch (apiStatus) {
        case apiStatusConstant.inProcessing:
          return this.renderLoader()
        case apiStatusConstant.success:
          return this.renderRepoCards()
        case apiStatusConstant.failure:
          return this.renderLoadingFail()
        default:
          return null
      }
    }

    return (
      <>
        {isLoading ? (
          <div data-testid="loader">
            <Loader
              data-testId="loader"
              type="ThreeDots"
              color="#0284c7"
              height={80}
              width={80}
            />
          </div>
        ) : (
          <div className="name1">
            <h1 className="main-heading">Popular</h1>
            <nav>
              <ul className="language-bar">
                {languageFiltersData.map(eachItem => (
                  <LanguageFilterItem
                    key={eachItem.id}
                    languageProperties={eachItem}
                    changeId={this.changeActiveId}
                    isActive={eachItem.id === activeId}
                  />
                ))}
              </ul>
            </nav>
            {renderContent()}
          </div>
        )}
      </>
    )
  }
}

export default GithubPopularRepos
