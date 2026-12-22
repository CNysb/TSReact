/**
 * Day 2 练习：模块、Promise、async/await、fetch、错误处理。
 *
 * 先实现 loadUser，再实现 loadUsers。
 * 测试使用注入的 fetcher，不会真的访问网络。
 *
 * 运行测试：npm run practice:test
 * 检查类型：npm run practice:check
 */

export type User = {
  id: number
  name: string
  email: string
}

export type Fetcher = (url: string) => Promise<Response>

/**
 * 请求 https://jsonplaceholder.typicode.com/users/{id}。
 *
 * 要求：
 * - 2xx 时返回解析后的 User
 * - 非 2xx 时抛出 Error，消息包含 `HTTP {status}`
 * - 网络错误原样抛出
 */
export async function loadUser(
  id: number,
  fetcher: Fetcher = fetch,
): Promise<User> {
  const response = await fetcher(`https://jsonplaceholder.typicode.com/users/${id}`)

  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  return (await response.json()) as User
}

/**
 * 并发加载多个用户，使用 Promise.all。
 * 返回的用户顺序与 ids 一致。
 */
export async function loadUsers(
  ids: number[],
  fetcher: Fetcher = fetch,
): Promise<User[]> {
  return Promise.all(ids.map(id => loadUser(id, fetcher)))
}
