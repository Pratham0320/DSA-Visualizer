import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16 px-4">
      <div className="max-w-4xl mx-auto py-12">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            About the Project
          </Badge>
          <h1 className="text-4xl font-bold mb-4 text-balance">About DSA Visualizer</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Learn Data Structures and Algorithms through interactive visualizations that make complex concepts simple
            and engaging
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Our Mission
                <Badge variant="outline">Core</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                DSA Visualizer aims to make learning Data Structures and Algorithms more intuitive and engaging through
                step-by-step visual animations. We believe that seeing algorithms in action helps students understand
                complex concepts more effectively than traditional text-based learning.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Technologies Used
                <Badge variant="outline">Tech Stack</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Frontend Framework</span>
                  <Badge variant="secondary">React & Next.js</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Styling</span>
                  <Badge variant="secondary">TailwindCSS</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Components</span>
                  <Badge variant="secondary">shadcn/ui</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Animations</span>
                  <Badge variant="secondary">Framer Motion</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Language</span>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">How to Use DSA Visualizer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="font-semibold mb-2">Choose Algorithm</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Select from sorting algorithms like Bubble Sort, searching algorithms like Binary Search, or explore
                  data structures
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="font-semibold mb-2">Configure Input</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Customize array size, input values, or use random data. For searching algorithms, set your target
                  value
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="font-semibold mb-2">Watch & Learn</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Control the visualization speed, step through manually, or use auto-play to see the algorithm in
                  action
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Features & Benefits</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Interactive Visualizations</span>
                    <p className="text-sm text-muted-foreground">Step-by-step animations with color-coded elements</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Real-time Statistics</span>
                    <p className="text-sm text-muted-foreground">Track comparisons, swaps, and algorithm progress</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Complexity Analysis</span>
                    <p className="text-sm text-muted-foreground">Learn time and space complexity for each algorithm</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Customizable Input</span>
                    <p className="text-sm text-muted-foreground">Use your own data or generate random test cases</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Sorting Algorithms</span>
                    <Badge variant="secondary">6 algorithms</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Bubble, Selection, Insertion, Merge, Quick, and Heap Sort
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Searching Algorithms</span>
                    <Badge variant="secondary">2 algorithms</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Linear Search and Binary Search</p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Data Structures</span>
                    <Badge variant="secondary">Coming Soon</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Stack, Queue, Trees, and Graph traversals</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="text-center">
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">Ready to Start Learning?</h3>
            <p className="text-muted-foreground mb-6">
              Explore our interactive algorithm visualizations and enhance your understanding of computer science
              fundamentals.
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/visualizations">Start Visualizing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
