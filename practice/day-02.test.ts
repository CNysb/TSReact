import assert from 'node:assert/strict'
import test from 'node:test'
import { loadUser, loadUsers } from './day-02.ts'
import type { Fetcher, User } from './day-02.ts'

const ada: User = {
  id: 1,
  name: 'Ada',
  email: 'ada@example.com',
}

test('loadUser: 请求正确的 URL，并返回解析后的 User', async () => {
  let requestedUrl = ''

  const fetcher: Fetcher = async (url) => {
    requestedUrl = url
    return new Response(JSON.stringify(ada), { status: 200 })
  }

  const user = await loadUser(1, fetcher)

  assert.equal(
    requestedUrl,
    'https://jsonplaceholder.typicode.com/users/1',
  )
  assert.deepEqual(user, ada)
})

test('loadUser: HTTP 错误时抛出包含状态码的错误', async () => {
  const fetcher: Fetcher = async () =>
    new Response('not found', { status: 404 })

  await assert.rejects(
    () => loadUser(1, fetcher),
    /HTTP 404/,
  )
})

test('loadUser: 网络错误原样抛出', async () => {
  const fetcher: Fetcher = async () => {
    throw new Error('network down')
  }

  await assert.rejects(
    () => loadUser(1, fetcher),
    /network down/,
  )
})

test('loadUsers: 并发加载多个用户，返回顺序与 ids 一致', async () => {
  const fetcher: Fetcher = async (url) => {
    const id = Number(url.split('/').pop())
    const user: User = {
      id,
      name: `User ${id}`,
      email: `user${id}@example.com`,
    }
    return new Response(JSON.stringify(user), { status: 200 })
  }

  const users = await loadUsers([3, 1, 2], fetcher)

  assert.deepEqual(
    users.map((user) => user.id),
    [3, 1, 2],
  )
})

test('loadUsers: 空数组返回空数组', async () => {
  const fetcher: Fetcher = async () => {
    throw new Error('should not be called')
  }

  assert.deepEqual(await loadUsers([], fetcher), [])
})
