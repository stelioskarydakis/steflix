"use client"

import type { ReactNode } from "react"
import { Filter } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import styles from "./FiltersModal.module.css"

type FiltersModalProps = {
  children: ReactNode
}

const FiltersModal = ({ children }: FiltersModalProps) => {
  return (
    <div className={styles.container}>
      <Dialog>
        <DialogTrigger id="filters-modal-trigger" className={styles.triggerButton} aria-label="Open filters">
          <Filter className={styles.triggerIcon} />
          <span className={styles.triggerLabel}>Filter</span>
        </DialogTrigger>
        <DialogContent className={styles.content}>
          <DialogHeader>
            <DialogTitle>Filters</DialogTitle>
          </DialogHeader>
          <div className={styles.body}>{children}</div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default FiltersModal

