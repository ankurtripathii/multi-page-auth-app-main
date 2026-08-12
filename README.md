# React Auth Router

A multi-page React application demonstrating modern client-side routing, authentication with Context API, protected navigation, dynamic routes, and component testing.

Built with **Vite + React 19 + React Router v6**.

---

## Features

- Client-side routing with React Router
- Public & Protected routes
- Dynamic routes (`/profile/:userId`, `/order/:orderId`)
- Authentication system using Context API
- Login / Signup forms with validation
- Persistent login (localStorage)
- Active navigation link styling
- 404 – Page Not Found fallback
- Component testing with Vitest + React Testing Library

---

## Tech Stack

- React 19
- Vite
- React Router DOM v6
- Context API (for global auth state)
- Vitest + React Testing Library
- CSS (basic styling)

---

## Pages & Routes

| Route                  | Access       | Description                     |
|------------------------|--------------|---------------------------------|
| `/`                    | Public       | Home page                       |
| `/about`               | Public       | About page                      |
| `/login`               | Public       | Login form                      |
| `/signup`              | Public       | Signup form                     |
| `/dashboard`           | Protected    | User dashboard                  |
| `/profile/:userId`     | Protected    | Dynamic user profile            |
| `/order/:orderId`      | Protected    | Dynamic order details           |
| `*`                    | Public       | 404 Not Found                   |

---

## Getting Started


vercel:- https://multi-page-auth-app-main.vercel.app/
