import { useState, useEffect, useRef } from 'react'
import { useChat } from '@kapaai/react-sdk'
import ReactMarkdown from 'react-markdown'
import { LuSend, LuThumbsUp, LuThumbsDown, LuRotateCw } from 'react-icons/lu'
import styles from './Chat.module.css'

function DjangoCmsLogo({ className }) {
  return (
    <svg width="334" height="89" viewBox="0 0 334 89" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="django CMS">
      <g clipPath="url(#clip0_2001_2)">
        <path fillRule="evenodd" clipRule="evenodd" d="M26.3809 19.8841H35.0976V59.8357C30.6327 60.6803 27.3457 61.0125 23.7895 61.0125C13.1432 61.0014 7.60132 56.2452 7.60132 47.1104C7.60132 38.3091 13.4798 32.5971 22.5891 32.5971C24.0026 32.5971 25.0796 32.7083 26.3809 33.0416V19.8841ZM26.3809 39.9871C25.3601 39.6538 24.5187 39.5426 23.4417 39.5426C19.0329 39.5426 16.4863 42.2319 16.4863 46.9449C16.4863 51.5333 18.9207 54.067 23.3856 54.067C24.3504 54.067 25.1357 54.0126 26.3809 53.8459V39.9871ZM48.9524 33.2083V53.2114C48.9524 60.1002 48.4363 63.4129 46.9218 66.2689C45.5083 69.0149 43.6461 70.7462 39.7981 72.6587L31.7097 68.8471C35.5576 67.059 37.4198 65.4788 38.609 63.0673C39.8542 60.6014 40.2469 57.7454 40.2469 50.2331V33.2083H48.9524ZM40.2469 19.9285H48.9636V28.7854H40.2469V19.9285ZM54.2127 35.1753C58.0617 33.3861 61.7413 32.5971 65.7575 32.5971C70.2337 32.5971 73.1718 33.7751 74.4742 36.0754C75.2034 37.3645 75.439 39.0425 75.439 42.632V60.168C71.5361 60.7236 66.6101 61.1226 62.9967 61.1226C55.6935 61.1226 52.4177 58.6 52.4177 53.0002C52.4177 46.9437 56.7716 44.1433 67.4616 43.2532V41.3529C67.4616 39.786 66.6651 39.2192 64.4663 39.2192C61.2466 39.2192 57.6231 40.1194 54.2239 41.853L54.2127 35.1753ZM67.8543 48.8985C62.088 49.4541 60.2145 50.3554 60.2145 52.599C60.2145 54.2793 61.2915 55.0672 63.6698 55.0672C64.9711 55.0672 66.1603 54.9561 67.8531 54.6782L67.8543 48.8985ZM79.6796 34.553C84.8288 33.2083 89.0683 32.5971 93.3649 32.5971C97.8298 32.5971 101.062 33.6084 102.979 35.5642C104.784 37.409 105.358 39.4315 105.358 43.7433V60.668H96.6407V44.0878C96.6407 40.7761 95.5076 39.5426 92.4013 39.5426C91.211 39.5426 90.1351 39.6538 88.3851 40.1649V60.6692H79.6796V34.553ZM108.746 65.3788C111.797 66.9457 114.849 67.6691 118.08 67.6691C123.79 67.6691 126.225 65.3688 126.225 59.879V59.7123C124.531 60.5458 122.824 60.8914 120.57 60.8914C112.931 60.8914 108.073 55.9018 108.073 48.0006C108.073 38.188 115.264 32.6427 127.986 32.6427C131.722 32.6427 135.177 33.0316 139.36 33.8762L136.376 40.0994C134.056 39.6549 136.186 40.0327 134.437 39.866V40.7661L134.549 44.4111L134.604 49.123C134.661 50.302 134.661 51.4778 134.718 52.6568V55.0116C134.718 62.4128 134.089 65.8811 132.227 68.7482C129.512 72.9477 124.812 75.0269 118.135 75.0269C114.737 75.0269 111.797 74.5257 108.746 73.3466V65.3788ZM126.056 39.5982H125.776H125.147C123.453 39.5426 121.468 39.9871 120.11 40.8317C118.024 42.0097 116.948 44.1433 116.948 47.166C116.948 51.4767 119.102 53.9448 122.95 53.9448C124.138 53.9448 125.104 53.7237 126.226 53.3892V52.7657V50.4109C126.226 49.3997 126.169 48.2773 126.169 47.0993L126.114 43.1209L126.056 40.265V39.5982ZM152.88 32.486C161.585 32.486 166.903 37.9202 166.903 46.7215C166.903 55.7451 161.362 61.4004 152.531 61.4004C143.814 61.4004 138.439 55.9673 138.439 47.2227C138.454 38.1424 143.995 32.486 152.88 32.486ZM152.7 54.4438C156.043 54.4438 158.018 51.7 158.018 46.9326C158.018 42.2208 156.098 39.4204 152.757 39.4204C149.302 39.4204 147.325 42.1652 147.325 46.9326C147.325 51.7 149.312 54.4438 152.7 54.4438Z" fill="currentColor"/>
        <path d="M311.206 9.16211C319.665 9.16237 326.523 16.0201 326.523 24.4795V64.3047C326.523 72.7641 319.665 79.6218 311.206 79.6221H191.729C183.27 79.6221 176.412 72.7643 176.412 64.3047V24.4795C176.412 16.0199 183.27 9.16211 191.729 9.16211H311.206ZM209.977 24.5576C206.301 24.5577 203.066 25.3849 200.272 27.0391C197.478 28.6566 195.327 30.9539 193.82 33.9316C192.313 36.9093 191.559 40.3285 191.559 44.1885C191.559 48.0851 192.313 51.5224 193.82 54.5C195.327 57.4408 197.479 59.7383 200.272 61.3926C203.066 63.0099 206.301 63.8193 209.977 63.8193C214.278 63.8193 217.844 62.6607 220.674 60.3447C223.542 58.0287 225.343 54.8673 226.078 50.8604H221.281C220.546 53.5808 219.186 55.6949 217.2 57.2021C215.215 58.6726 212.734 59.4072 209.756 59.4072C207.109 59.4072 204.775 58.7642 202.753 57.4775C200.731 56.1909 199.169 54.3892 198.066 52.0732C197 49.7574 196.467 47.1293 196.467 44.1885C196.467 41.2108 197 38.5819 198.066 36.3027C199.169 33.9868 200.731 32.1851 202.753 30.8984C204.775 29.6118 207.109 28.9688 209.756 28.9688C212.697 28.9688 215.179 29.7222 217.2 31.2295C219.259 32.7367 220.638 34.0603 221.336 37.5156H226.134C225.398 33.5087 223.579 30.3472 220.674 28.0312C217.807 25.7153 214.241 24.5576 209.977 24.5576ZM291.539 24.502C288.966 24.502 286.668 24.9608 284.646 25.8799C282.661 26.7988 281.117 28.1041 280.014 29.7949C278.911 31.4492 278.36 33.3613 278.36 35.5303C278.36 38.9124 279.499 41.357 281.779 42.8643C284.058 44.3714 287.127 45.4565 290.987 46.1182C293.414 46.5225 295.325 46.9446 296.722 47.3857C298.156 47.79 299.314 48.4341 300.196 49.3164C301.115 50.1986 301.575 51.3934 301.575 52.9004C301.575 54.959 300.748 56.5766 299.093 57.7529C297.476 58.8924 295.344 59.4619 292.697 59.4619C289.756 59.4619 287.33 58.6904 285.418 57.1465C283.506 55.5659 282.459 53.4703 282.275 50.8604H277.533C277.643 53.3967 278.305 55.6576 279.518 57.6426C280.768 59.591 282.514 61.1168 284.756 62.2197C286.999 63.2858 289.627 63.8183 292.642 63.8184C295.325 63.8184 297.697 63.3405 299.755 62.3848C301.851 61.429 303.468 60.0872 304.608 58.3594C305.784 56.6316 306.372 54.6646 306.372 52.459C306.372 49.0771 305.214 46.6322 302.898 45.125C300.582 43.581 297.494 42.4782 293.634 41.8164C291.208 41.4122 289.296 41.0079 287.899 40.6035C286.504 40.1625 285.363 39.5372 284.481 38.7285C283.599 37.8831 283.157 36.7251 283.157 35.2549C283.157 33.2329 283.911 31.6703 285.418 30.5674C286.925 29.4278 288.966 28.8584 291.539 28.8584C294.112 28.8584 296.263 29.5383 297.991 30.8984C299.718 32.2586 300.729 34.0603 301.023 36.3027H305.766C305.619 33.9867 304.939 31.9462 303.725 30.1816C302.512 28.3803 300.858 26.9827 298.763 25.9902C296.667 24.9978 294.259 24.502 291.539 24.502ZM231.986 63.4883H236.673V33.0488L249.467 63.4883H253.713L266.506 33.0488V63.4883H271.193V24.8877H265.237L251.727 56.9258L238.052 24.8877H231.986V63.4883Z" fill="currentColor"/>
      </g>
      <defs>
        <clipPath id="clip0_2001_2">
          <rect width="320" height="71" fill="currentColor" transform="translate(7 9)"/>
        </clipPath>
      </defs>
    </svg>
  )
}

function ChatMessage({ qa, addFeedback }) {
  const [feedback, setFeedback] = useState(null)

  const handleFeedback = (type) => {
    setFeedback(type)
    addFeedback(qa.id, type)
  }

  return (
    <div className={styles.messageGroup}>
      <div className={styles.userMessage}>
        <p>{qa.question}</p>
      </div>
      <div className={styles.aiMessage}>
        {qa.answer ? (
          <>
            <div className={styles.markdown}>
              <ReactMarkdown>{qa.answer}</ReactMarkdown>
            </div>

            {qa.sources && qa.sources.length > 0 && (
              <div className={styles.sources}>
                <span className={styles.sourcesLabel}>Sources</span>
                <div className={styles.sourcesList}>
                  {qa.sources.map((source, i) => (
                    <a
                      key={i}
                      href={source.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.sourceLink}
                    >
                      {source.title}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {qa.id && (
              <div className={styles.feedback}>
                <button
                  className={`${styles.feedbackBtn} ${feedback === 'upvote' ? styles.feedbackPositive : ''}`}
                  onClick={() => handleFeedback('upvote')}
                >
                  <LuThumbsUp size={14} />
                </button>
                <button
                  className={`${styles.feedbackBtn} ${feedback === 'downvote' ? styles.feedbackNegative : ''}`}
                  onClick={() => handleFeedback('downvote')}
                >
                  <LuThumbsDown size={14} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className={styles.thinking}>
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Chat() {
  const [question, setQuestion] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const { conversation, submitQuery, resetConversation, addFeedback } = useChat()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) return
    submitQuery(trimmed)
    setQuestion('')
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <DjangoCmsLogo className={styles.logo} />
          <h1 className={styles.title}>AI Assistant</h1>
        </div>
        <button
          className={styles.resetBtn}
          onClick={resetConversation}
          disabled={conversation.length === 0}
          title="New conversation"
        >
          <LuRotateCw size={16} />
          <span>New Chat</span>
        </button>
      </header>

      <div className={styles.messages}>
        {conversation.length === 0 ? (
          <div className={styles.empty}>
            <DjangoCmsLogo className={styles.emptyLogo} />
            <p className={styles.emptyTitle}>django CMS AI Assistant</p>
            <p className={styles.emptyHint}>Ask anything about django CMS.</p>
          </div>
        ) : (
          <>
            {conversation.map((qa, i) => (
              <ChatMessage key={i} qa={qa} addFeedback={addFeedback} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className={styles.inputArea}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            ref={inputRef}
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask me anything..."
            className={styles.input}
          />
          <button
            type="submit"
            disabled={!question.trim()}
            className={styles.sendBtn}
          >
            <LuSend size={18} />
          </button>
        </form>
        <div className={styles.attribution}>
          Powered by <a href="https://kapa.ai" target="_blank" rel="noopener noreferrer">kapa.ai</a>
          {' · '}
          Protected by <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">reCAPTCHA</a>
        </div>
      </div>
    </div>
  )
}
