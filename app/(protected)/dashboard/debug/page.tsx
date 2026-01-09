import { auth } from "@/auth"
import { prisma } from "@/lib/db"

export default async function DebugPage() {
  const session = await auth()

  const workspaces = await prisma.workspace.findMany({
    include: {
      members: {
        include: {
          user: true,
        },
      },
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-4 text-2xl font-bold">Debug Info</h1>

        <div className="space-y-2 rounded-lg border p-4">
          <h2 className="font-semibold">Current Session:</h2>
          <pre className="overflow-auto rounded bg-muted p-2 text-xs">
            {JSON.stringify(session, null, 2)}
          </pre>
        </div>

        <div className="mt-4 space-y-2 rounded-lg border p-4">
          <h2 className="font-semibold">All Workspaces:</h2>
          <pre className="overflow-auto rounded bg-muted p-2 text-xs">
            {JSON.stringify(workspaces, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}
