import { useEffect, useState } from 'react'
import {
  SPRINT_END_DATE,
  SPRINT_START_DATE,
  sprintDays,
} from './data/sprint'
import {
  daysBetween,
  formatDotDate,
  formatShortDate,
  toLocalDateKey,
} from './lib/date'
import './App.css'

type Filter = 'all' | 'todo' | 'done'
type Progress = number[]

const STORAGE_KEY = 'tsreact-sprint-progress-v1'

const FILTERS: ReadonlyArray<{ value: Filter; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'todo', label: '未完成' },
  { value: 'done', label: '已完成' },
]

const validDayIds = new Set(sprintDays.map((day) => day.day))

/**
 * 从 localStorage 读取进度。
 * JSON.parse 的结果是 unknown：外部数据不能直接相信，先检查再使用。
 */
function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (value): value is number =>
        typeof value === 'number' && validDayIds.has(value),
    )
  } catch {
    return []
  }
}

function App() {
  const [doneDays, setDoneDays] = useState<number[]>(loadProgress)
  const [filter, setFilter] = useState<Filter>('all')

  const today = toLocalDateKey()
  const todayPlan = sprintDays.find((day) => day.date === today)
  const doneCount = doneDays.length
  const totalCount = sprintDays.length
  const progressPercent = Math.round((doneCount / totalCount) * 100)
  const daysLeft = Math.max(0, daysBetween(today, SPRINT_END_DATE))

  const visibleDays = sprintDays.filter((day) => {
    const isDone = doneDays.includes(day.day)
    if (filter === 'done') return isDone
    if (filter === 'todo') return !isDone
    return true
  })

  // 每次勾选后把进度写回浏览器。useEffect 在渲染之后执行。
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doneDays))
  }, [doneDays])

  function toggleDay(day: number) {
    // 函数式更新：基于上一次 state 计算，避免快速点击时丢数据。
    setDoneDays((current) =>
      current.includes(day)
        ? current.filter((doneDay) => doneDay !== day)
        : [...current, day],
    )
  }

  function resetProgress() {
    if (!window.confirm('确定清空全部打卡进度吗？')) return
    setDoneDays([])
  }

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">
          {formatDotDate(SPRINT_START_DATE)} — {formatDotDate(SPRINT_END_DATE)}
        </p>
        <h1>
          TS + React
          <span>13 天入职冲刺</span>
        </h1>
        <p className="lede">
          从“会别的语言”到“能读、能改、能排错、能提交”。每天 3–4
          小时，重点是动手写。
        </p>
        <div className="hero-meta" aria-label="当前技术栈">
          <span>Vite 8</span>
          <span>React 19</span>
          <span>TypeScript 7</span>
          <span>Node 26</span>
        </div>
      </header>

      <main>
        <section className="summary" aria-label="冲刺进度">
          <div className="progress-card">
            <div className="progress-head">
              <div>
                <p className="label">总进度</p>
                <p className="progress-number">
                  {doneCount}
                  <span> / {totalCount}</span>
                </p>
              </div>
              <p className="deadline">
                截止 {formatShortDate(SPRINT_END_DATE)} · 剩余 {daysLeft} 天
              </p>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
              aria-label={`总进度 ${progressPercent}%`}
            >
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="today-card">
            <p className="label">今天</p>
            {todayPlan ? (
              <>
                <p className="today-day">
                  Day {todayPlan.day} · {todayPlan.title}
                </p>
                <p className="today-focus">{todayPlan.focus}</p>
                <p className="today-deliverable">
                  产出：{todayPlan.deliverable}
                </p>
              </>
            ) : (
              <p className="today-focus">
                今天不在冲刺日期内。先打开 docs/learning-plan.md 看从哪里开始。
              </p>
            )}
          </div>
        </section>

        <section className="plan" aria-label="每日计划">
          <div className="plan-head">
            <div>
              <p className="label">每日清单</p>
              <h2>完成一项，勾一项</h2>
            </div>
            <div
              className="filters"
              role="group"
              aria-label="筛选每日任务"
            >
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={
                    filter === item.value ? 'filter active' : 'filter'
                  }
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {visibleDays.length === 0 ? (
            <p className="empty">这个筛选条件下没有任务。</p>
          ) : (
            <ol className="day-list">
              {visibleDays.map((day) => {
                const isDone = doneDays.includes(day.day)
                const isToday = day.date === today

                return (
                  <li
                    key={day.day}
                    className={`day-card${isDone ? ' done' : ''}${
                      isToday ? ' today' : ''
                    }`}
                  >
                    <div className="day-index">
                      <span className="day-label">DAY</span>
                      <span className="day-number">{day.day}</span>
                    </div>

                    <div className="day-body">
                      <div className="day-topline">
                        <span className="phase">{day.phase}</span>
                        <span className="day-date">
                          {formatShortDate(day.date)}
                        </span>
                        {isToday && (
                          <span className="today-badge">今天</span>
                        )}
                      </div>
                      <h3>{day.title}</h3>
                      <p className="day-focus">{day.focus}</p>
                      <p className="deliverable">
                        <span>产出</span>
                        {day.deliverable}
                      </p>
                    </div>

                    <label className="check">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleDay(day.day)}
                        aria-label={`Day ${day.day} 完成`}
                      />
                      <span className="checkmark" aria-hidden="true" />
                    </label>
                  </li>
                )
              })}
            </ol>
          )}

          <div className="plan-footer">
            <p>
              完整安排、参考资料和验收标准都在 docs/learning-plan.md。每日记录写到
              NOTES.md。
            </p>
            <button type="button" className="reset" onClick={resetProgress}>
              清空进度
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
