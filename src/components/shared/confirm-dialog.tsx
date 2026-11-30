"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: React.ReactNode
  confirmText?: string
  cancelText?: string
  variant?: "destructive" | "warning" | "default"
  isLoading?: boolean
  onConfirm: () => void | Promise<void>
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "destructive",
  isLoading = false,
  onConfirm,
}: ConfirmDialogProps) {
  const accentDot =
    variant === "destructive"
      ? "bg-destructive"
      : variant === "warning"
        ? "bg-joy-marigold"
        : "bg-joy-coral"

  const confirmClass =
    variant === "destructive"
      ? "bg-destructive hover:bg-destructive/90 text-white"
      : variant === "warning"
        ? "bg-joy-marigold hover:opacity-95 text-joy-ink"
        : "bg-joy-coral hover:bg-joy-coral-hover text-joy-white"

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => !isLoading && onOpenChange(val)}
    >
      <DialogContent className="sm:max-w-md rounded-3xl p-6 border-border bg-card shadow-2xl">
        <div className="space-y-5">
          <DialogHeader className="space-y-2 text-left">
            <div className="flex items-center gap-2.5">
              <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${accentDot}`} />
              <DialogTitle className="font-heading text-2xl font-bold tracking-tight text-foreground">
                {title}
                <span className="text-joy-coral">.</span>
              </DialogTitle>
            </div>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="flex flex-row items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => onOpenChange(false)}
              className="rounded-full text-sm font-semibold h-10 px-5 cursor-pointer"
            >
              {cancelText}
            </Button>
            <Button
              type="button"
              disabled={isLoading}
              onClick={onConfirm}
              className={`rounded-full text-sm font-semibold h-10 px-5 gap-2 cursor-pointer transition-all ${confirmClass}`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>{confirmText}</span>
              )}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
