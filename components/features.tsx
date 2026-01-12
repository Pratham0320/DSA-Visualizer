"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "Interactive Animations",
    description:
      "Watch algorithms come to life with smooth, step-by-step animations that highlight each operation and data movement.",
    icon: "🎬",
  },
  {
    title: "Step-by-Step Explanations",
    description:
      "Understand the logic behind each algorithm with detailed explanations, complexity analysis, and real-time feedback.",
    icon: "📚",
  },
  {
    title: "Beginner-Friendly UI",
    description:
      "Clean, intuitive interface designed to make learning DSA accessible to students and professionals alike.",
    icon: "🎯",
  },
  {
    title: "Open Source Project",
    description:
      "Built with modern web technologies like React, Next.js, and TailwindCSS. Available for community contributions.",
    icon: "🌟",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function Features() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose DSA Visualizer?</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Everything you need to master Data Structures and Algorithms through visual learning
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="text-center hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <motion.div
                    className="text-4xl mb-4 mx-auto w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Explore Algorithm Categories</h3>
            <p className="text-lg text-muted-foreground">
              Comprehensive coverage of essential computer science concepts
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              {
                title: "Sorting Algorithms",
                description: "Bubble, Selection, Insertion, Merge, Quick, and Heap Sort",
                count: "6",
              },
              {
                title: "Searching Algorithms",
                description: "Linear and Binary Search implementations",
                count: "2",
              },
              {
                title: "Data Structures",
                description: "Stack, Queue, Linked List, Trees, and Graph traversals",
                count: "6",
              },
            ].map((category, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <CardTitle className="text-lg text-primary group-hover:text-primary/80 transition-colors">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                    <motion.div
                      className="text-2xl font-bold text-primary"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {category.count}
                    </motion.div>
                    <div className="text-xs text-muted-foreground">{index === 2 ? "Structures" : "Algorithms"}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
