# `Promise.all` vs `Promise.allSettled`

Both take an array of promises, run them in parallel and return a single promise. The difference is what happens when one of them fails.

Reference: [141_Promise_all.js](141_Promise_all.js)

## Setup

```js
let checkAuth  = Promise.resolve("Auth OK")
let checkDB    = Promise.reject("DB not Working")
let checkCache = Promise.resolve("Cache OK")
```

Two promises succeed, one fails.

## `Promise.all` - all or nothing

- All fulfilled: `.then()` gets an array of values, in input order.
- Any one rejected: `.catch()` runs immediately with the **first** rejection reason. Other results are lost.

```js
Promise.all([checkAuth, checkDB, checkCache])
    .then(function (msg) {
        console.log(msg)
    })
    .catch(function (error) {
        console.log(error)
    })
```

Output:

```
DB not Working
```

`Auth OK` and `Cache OK` are never printed, because `checkDB` failed.

## `Promise.allSettled` - report on everything

- Waits for every promise to finish, pass or fail.
- `.then()` gets an array of result objects, in input order.
- A rejected input does **not** trigger `.catch()`.

Each result object has one of two shapes:

```js
{ status: 'fulfilled', value: 'Auth OK' }         // success -> read .value
{ status: 'rejected',  reason: 'DB not Working' } // failure -> read .reason
```

```js
Promise.allSettled([checkAuth, checkDB, checkCache])
    .then(function (results) {
        results.forEach((result, index) => {
            let val = result.status === 'fulfilled' ? result.value : result.reason
            console.log(`Testcase# ${index + 1}:${val} -> ${result.status}`)
        })
    })
```

Output:

```
Testcase# 1:Auth OK -> fulfilled
Testcase# 2:DB not Working -> rejected
Testcase# 3:Cache OK -> fulfilled
```

## Comparison

| | `Promise.all` | `Promise.allSettled` |
|---|---|---|
| Waits for all promises? | No, stops waiting at first rejection | Yes |
| One promise fails | Whole result rejects | Still fulfills |
| Success output | Array of values | Array of `{ status, value }` / `{ status, reason }` |
| Failure output | First rejection reason | Included as `{ status: 'rejected', reason }` |
| `.catch()` runs on input failure? | Yes | No |
| Added in | ES2015 | ES2020 |

> Note: `Promise.all` does not cancel the other promises on failure. They keep running; their results are just ignored.

## When to use which

- **`Promise.all`**: tasks depend on each other's success. Example: load user + permissions before showing a dashboard.
- **`Promise.allSettled`**: tasks are independent and you want the outcome of each. Example: health checks, running a batch of test cases.
