
export default async function Page() {
  const data = await fetch('http://localhost:5000/posts')
  const posts = await data.json()
  return (
    <ul>
      {posts.map((post) => (
        <li>{post.name}</li>
      ))}
    </ul>
  )
}
