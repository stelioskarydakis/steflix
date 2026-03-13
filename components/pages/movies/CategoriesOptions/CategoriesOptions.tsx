 "use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { filterCategories } from "@/data/mock-filters"

import styles from "./CategoriesOptions.module.css"

const CategoriesOptions = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  return (
    <div className={styles.categories} aria-label="Filter by categories">
      {filterCategories.map((category) => {
        const isActive = selectedCategories.includes(category)

        return (
          <button
            key={category}
            type="button"
            onClick={() => toggleCategory(category)}
            aria-pressed={isActive}
            className={styles.categoryButton}
          >
            <Badge
              variant={isActive ? "active" : "outline"}
              className={styles.categoryBadge}
            >
              {category}
            </Badge>
          </button>
        )
      })}
    </div>
  )
}

export default CategoriesOptions

