// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {languageProperties, changeId, isActive} = props
  const {id, language} = languageProperties
  const onlanguageBtnClick = () => changeId(id)

  const changeLanguageBtnStyle = isActive ? 'active-language-btn' : ''

  return (
    <li>
      <button
        type="button"
        className={`language-bar-btn ${changeLanguageBtnStyle}`}
        onClick={onlanguageBtnClick}
      >
        {language}
      </button>
    </li>
  )
}
export default LanguageFilterItem
