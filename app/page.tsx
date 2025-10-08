import { BlogPosts } from 'app/components/posts'
import { SCMS } from './lib/scms/scms'


export default function Page() {

  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        <SCMS id="dashboard-title" type="text" />
      </h1>
      <div className="mb-4">
        <SCMS id="dashboard-description" type="text"/>
      </div>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
