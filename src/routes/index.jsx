import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <div>Hello from the home page</div>

    <p>go to the form page <a href='/form'>here</a></p>
  </>
}
